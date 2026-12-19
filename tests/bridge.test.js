import test from "node:test";
import assert from "node:assert/strict";
import {
  isBridgeRequestAllowed, bridgeAuthRejection, parseAuthority, isLoopbackAddress,
} from "../lib/core/bridge.js";

function req(overrides = {}) {
  return {
    headers: { host: "127.0.0.1:58562", ...(overrides.headers ?? {}) },
    socket: { remoteAddress: "127.0.0.1", localAddress: "127.0.0.1", ...(overrides.socket ?? {}) },
    ...overrides,
  };
}

test("bridge fence accepts same-origin loopback and rejects cross-site or spoofed hosts", () => {
  assert.equal(isBridgeRequestAllowed(req()), true);
  assert.equal(isBridgeRequestAllowed(req({ headers: { host: "127.0.0.1:58562", origin: "http://127.0.0.1:58562" } })), true);
  assert.equal(isBridgeRequestAllowed(req({ headers: { host: "127.0.0.1:58562", origin: "https://evil.example" } })), false);
  assert.equal(isBridgeRequestAllowed(req({ headers: { host: "127.0.0.1:58562", "sec-fetch-site": "cross-site" } })), false);
  assert.equal(isBridgeRequestAllowed(req({ socket: { remoteAddress: "10.0.0.9", localAddress: "127.0.0.1" } })), false);
  assert.equal(isBridgeRequestAllowed(req({ headers: { host: "evil.example" }, socket: { remoteAddress: "10.0.0.9", localAddress: "127.0.0.1" } })), false);
});

test("bridge fence trusts configured public/trusted authorities and direct bindings", () => {
  const proxied = req({ headers: { host: "search.example.com", origin: "https://search.example.com" }, socket: { remoteAddress: "10.0.0.9", localAddress: "0.0.0.0" } });
  assert.equal(isBridgeRequestAllowed(proxied, { hosts: [], publicHost: "" }), false);
  assert.equal(isBridgeRequestAllowed(proxied, { hosts: ["search.example.com"], publicHost: "" }), true);
  assert.equal(isBridgeRequestAllowed(proxied, { hosts: [], publicHost: "search.example.com:443" }), false);
  assert.equal(isBridgeRequestAllowed(proxied, { hosts: [], publicHost: "search.example.com" }), true);
  const lan = req({ headers: { host: "192.168.1.5:8080" }, socket: { remoteAddress: "192.168.1.20", localAddress: "192.168.1.5" } });
  assert.equal(isBridgeRequestAllowed(lan), true);
});

test("bridge auth asks connection.admit and fails closed without a connection", () => {
  assert.equal(bridgeAuthRejection(req(), undefined), 503);
  assert.equal(bridgeAuthRejection(req(), { admit: () => ({ peer: { id: "owner" } }) }), undefined);
  assert.equal(bridgeAuthRejection(req(), { admit: () => ({ rejection: 401 }) }), 401);
  assert.equal(bridgeAuthRejection(req(), { admit: () => { throw new Error("boom"); } }), 503);
  assert.equal(bridgeAuthRejection(req(), { requestRejection: () => 403 }), 403);
});

test("authority helpers parse IPv4/IPv6 loopback and host header ports", () => {
  assert.equal(isLoopbackAddress("127.0.0.1"), true);
  assert.equal(isLoopbackAddress("::1"), true);
  assert.equal(isLoopbackAddress("192.168.0.1"), false);
  assert.equal(parseAuthority("127.0.0.1:58562").hostname, "127.0.0.1");
  assert.equal(parseAuthority("bad host"), null);
});
