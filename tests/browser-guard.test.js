import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import { createBrowserGuardProxy, resolvePublicTarget } from "../lib/core/browser_guard.js";
import { assertPublicUrl } from "../lib/ssrf.js";

test("browser guard resolves public targets once and rejects private or mixed answers", async () => {
  const publicLookup = async () => [{ address: "93.184.216.34", family: 4 }];
  const resolved = await resolvePublicTarget("example.com", { lookup: publicLookup });
  assert.deepEqual(resolved, { address: "93.184.216.34", family: 4 });
  await assert.rejects(() => resolvePublicTarget("127.0.0.1"), /SSRF blocked/);
  await assert.rejects(() => resolvePublicTarget("[::1]"), /SSRF blocked/);
  await assert.rejects(
    () => resolvePublicTarget("rebind.example", { lookup: async () => [{ address: "93.184.216.34", family: 4 }, { address: "127.0.0.1", family: 4 }] }),
    /resolves to private address 127\.0\.0\.1/,
  );
  await assert.rejects(() => resolvePublicTarget("nowhere.example", { lookup: async () => [] }), /no address/);
});

test("SSRF validation rejects IPv4-compatible IPv6 loopback forms", async () => {
  await assert.rejects(() => assertPublicUrl("http://[::127.0.0.1]/"), /private address/);
  await assert.rejects(() => assertPublicUrl("http://[::7f00:1]/"), /private address/);
  await assert.rejects(() => assertPublicUrl("http://[0:0:0:0:0:0:7f00:1]/"), /private address/);
  await assert.rejects(() => resolvePublicTarget("[::7f00:1]"), /SSRF blocked/);
});

test("browser guard blocks loopback HTTP proxy requests and CONNECT tunnels", async () => {
  const guard = await createBrowserGuardProxy();
  const port = Number(new URL(guard.url).port);
  try {
    const status = await new Promise((resolve, reject) => {
      const request = http.request({
        host: "127.0.0.1", port, method: "GET", path: "http://127.0.0.1:9/secret", headers: { host: "127.0.0.1:9" },
      }, (response) => {
        response.resume();
        response.on("end", () => resolve(response.statusCode));
      });
      request.on("error", reject);
      request.end();
    });
    assert.equal(status, 403);

    const connectReply = await new Promise((resolve, reject) => {
      const socket = net.connect({ host: "127.0.0.1", port });
      let data = "";
      socket.setTimeout(3000, () => socket.destroy(new Error("timeout")));
      socket.on("connect", () => socket.write("CONNECT 127.0.0.1:9 HTTP/1.1\r\nHost: 127.0.0.1:9\r\n\r\n"));
      socket.on("data", (chunk) => { data += chunk.toString("utf8"); });
      socket.on("close", () => resolve(data));
      socket.on("error", reject);
    });
    assert.match(connectReply, /^HTTP\/1\.1 403 Forbidden/);
  } finally {
    await guard.close();
  }
});
