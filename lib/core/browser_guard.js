/**
 * Loopback HTTP proxy used exclusively by the headless browser fetch tier.
 * Chromium resolves names and follows redirects inside its own network stack,
 * so pre-validating only the initial URL is not enough. Every browser request
 * is routed through this proxy instead:
 *   - CONNECT tunnels (HTTPS): resolve once, reject non-public addresses, then
 *     connect to the validated IP literal (no second DNS lookup);
 *   - plain HTTP requests: same validation, upstream connection by IP literal.
 * Redirects become new proxy requests and are validated hop by hop.
 */
import http from "node:http";
import net from "node:net";
import dns from "node:dns";
import { isPublicAddress } from "../ssrf.js";

function bareHost(hostname) {
  return String(hostname ?? "").replace(/^\[/, "").replace(/\]$/, "");
}

function normalizeLookup(entries) {
  const list = Array.isArray(entries) ? entries : entries ? [entries] : [];
  return list
    .map((entry) => (typeof entry === "string" ? { address: entry, family: net.isIP(entry) } : entry))
    .filter((entry) => entry && net.isIP(String(entry.address)));
}

/**
 * Resolve a hostname once and return one address only when every answer is
 * public (or explicitly allowed). Mixed public/private answers are rejected to
 * avoid depending on resolver ordering.
 */
export async function resolvePublicTarget(hostname, { allowedCidrs = [], lookup = dns.promises.lookup } = {}) {
  const host = bareHost(hostname).toLowerCase();
  if (!host) throw new Error("SSRF blocked: target host is empty");
  const literalFamily = net.isIP(host);
  if (literalFamily) {
    if (!isPublicAddress(host, { allowedCidrs })) throw new Error(`SSRF blocked: ${host} is a private address`);
    return { address: host, family: literalFamily };
  }
  let entries;
  try {
    entries = await lookup(host, { all: true });
  } catch {
    throw new Error(`SSRF blocked: cannot resolve ${host}`);
  }
  const addresses = normalizeLookup(entries);
  if (addresses.length === 0) throw new Error(`SSRF blocked: ${host} has no address`);
  const blocked = addresses.find((entry) => !isPublicAddress(String(entry.address), { allowedCidrs }));
  if (blocked) throw new Error(`SSRF blocked: ${host} resolves to private address ${blocked.address}`);
  const first = addresses[0];
  return { address: String(first.address), family: net.isIP(String(first.address)) || first.family || 4 };
}

function parseAuthority(value, defaultPort) {
  let url;
  try {
    url = new URL(`http://${value}`);
  } catch {
    throw new Error("invalid proxy authority");
  }
  if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("invalid proxy authority");
  }
  const host = bareHost(url.hostname);
  const port = url.port ? Number(url.port) : defaultPort;
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535) throw new Error("invalid proxy authority");
  return { host, port };
}

function rejectConnect(socket, status, message) {
  if (socket.destroyed) return;
  try {
    socket.end(`HTTP/1.1 ${status} ${message}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`);
  } catch { /* socket already closing */ }
}

function rejectHttp(res, status, message) {
  if (res.headersSent) {
    res.destroy();
    return;
  }
  try {
    res.writeHead(status, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" });
    res.end(message);
  } catch { /* client already gone */ }
}

/**
 * Start a loopback proxy bound to an ephemeral port. Call `close()` when the
 * browser process is finished.
 */
export async function createBrowserGuardProxy({ allowedCidrs = [], lookup } = {}) {
  const savedSockets = new Set();
  const track = (socket) => {
    savedSockets.add(socket);
    socket.once("close", () => savedSockets.delete(socket));
    return socket;
  };

  const server = http.createServer(async (req, res) => {
    let target;
    try {
      if (!/^https?:\/\//i.test(String(req.url ?? ""))) throw new Error("proxy requires absolute http URL");
      target = new URL(String(req.url));
      if (target.protocol !== "http:") throw new Error("unsupported proxy protocol");
      if (target.username || target.password) throw new Error("credentials in URL are not allowed");
      const port = target.port ? Number(target.port) : 80;
      const destination = await resolvePublicTarget(bareHost(target.hostname), { allowedCidrs, lookup });
      const headers = { ...req.headers };
      delete headers["proxy-connection"];
      delete headers["proxy-authorization"];
      headers.host = target.host;
      const upstream = track(http.request({
        host: destination.address,
        port,
        family: destination.family,
        method: req.method,
        path: `${target.pathname}${target.search}`,
        headers,
        setHost: false,
        timeout: 25_000,
      }, (upstreamRes) => {
        if (res.destroyed) {
          upstreamRes.destroy();
          return;
        }
        res.writeHead(upstreamRes.statusCode ?? 502, upstreamRes.headers);
        upstreamRes.pipe(res);
      }));
      upstream.on("timeout", () => upstream.destroy(new Error("browser guard upstream timeout")));
      upstream.on("error", () => rejectHttp(res, 502, "Upstream request failed"));
      req.on("aborted", () => upstream.destroy());
      res.on("close", () => { if (!res.writableEnded) upstream.destroy(); });
      req.pipe(upstream);
    } catch (error) {
      rejectHttp(res, 403, error instanceof Error ? error.message : "blocked by browser guard");
    }
  });

  server.on("connect", async (req, clientSocket, head) => {
    track(clientSocket);
    let upstream;
    let established = false;
    try {
      const { host, port } = parseAuthority(String(req.url ?? ""), 443);
      const destination = await resolvePublicTarget(host, { allowedCidrs, lookup });
      if (clientSocket.destroyed) return;
      upstream = track(net.connect({ host: destination.address, port, family: destination.family }));
      upstream.setTimeout(25_000, () => upstream.destroy(new Error("browser guard tunnel timeout")));
      upstream.once("connect", () => {
        if (clientSocket.destroyed) {
          upstream.destroy();
          return;
        }
        established = true;
        clientSocket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
        if (head?.length) upstream.write(head);
        clientSocket.pipe(upstream);
        upstream.pipe(clientSocket);
      });
      upstream.on("error", () => {
        if (established) clientSocket.destroy();
        else rejectConnect(clientSocket, 502, "Bad Gateway");
      });
      clientSocket.on("error", () => upstream.destroy());
      clientSocket.once("close", () => upstream.destroy());
    } catch (error) {
      const message = error instanceof Error ? error.message : "blocked";
      const status = /SSRF blocked|invalid proxy authority/.test(message) ? 403 : 502;
      rejectConnect(clientSocket, status, status === 403 ? "Forbidden" : "Bad Gateway");
    }
  });

  server.on("clientError", (_error, socket) => {
    rejectConnect(socket, 400, "Bad Request");
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;
  return {
    url: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve) => {
      for (const socket of savedSockets) {
        try { socket.destroy(); } catch { /* already closed */ }
      }
      server.close(() => resolve());
    }),
  };
}
