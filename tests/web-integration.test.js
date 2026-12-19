import test from "node:test";
import assert from "node:assert/strict";
import {
  OWN_PROVIDER_ID, providerSelection, shouldTakeOverSearch, shouldTakeOverFetch,
  planAutoTakeover, planProviderChoice, describeIntegration,
} from "../lib/core/web_integration.js";

test("volatile config refs and legacy service properties are both readable", () => {
  const ref = { value: "ddg", get() { return this.value; } };
  assert.equal(providerSelection({ config: { searchProvider: ref } }, "searchProvider").current, "ddg");
  assert.equal(providerSelection({ searchProviderId: "bing" }, "searchProvider").current, "bing");
});

test("auto takeover only claims unset, factory or legacy ids", () => {
  assert.equal(shouldTakeOverSearch(undefined), true);
  assert.equal(shouldTakeOverSearch(""), true);
  assert.equal(shouldTakeOverSearch("ddg"), true);
  assert.equal(shouldTakeOverSearch("deepseek-search-api"), false);
  assert.equal(shouldTakeOverSearch("brave-search"), false);
  assert.equal(shouldTakeOverFetch(undefined), true);
  assert.equal(shouldTakeOverFetch("http"), true);
  assert.equal(shouldTakeOverFetch("fs-quality-fetch"), true);
  assert.equal(shouldTakeOverFetch("deepseek-fetch-api"), false);
  assert.equal(shouldTakeOverFetch("other-fetch"), false);
});

test("planAutoTakeover migrates legacy upstream defaults and leaves explicit providers untouched", () => {
  const legacyWeb = {
    config: {
      searchProvider: { get: () => "ddg" },
      fetchProvider: { get: () => "fs-quality-fetch" },
    },
  };
  assert.deepEqual(planAutoTakeover(legacyWeb), [
    { op: "set", path: ["searchProvider"], value: OWN_PROVIDER_ID },
    { op: "set", path: ["fetchProvider"], value: OWN_PROVIDER_ID },
  ]);
  const nativeWeb = {
    config: {
      searchProvider: { get: () => "deepseek-search-api" },
      fetchProvider: { get: () => "http" },
    },
  };
  assert.deepEqual(planAutoTakeover(nativeWeb), [
    { op: "set", path: ["fetchProvider"], value: OWN_PROVIDER_ID },
  ]);
  const explicitFetch = {
    config: {
      searchProvider: { get: () => "deepseek-search-api" },
      fetchProvider: { get: () => "third-party-fetch" },
    },
  };
  assert.deepEqual(planAutoTakeover(explicitFetch), []);
});

test("panel provider choice switches integration on and restores native defaults", () => {
  assert.deepEqual(planProviderChoice({ search: "easy-search", fetch: "easy-search" }), [
    { op: "set", path: ["searchProvider"], value: OWN_PROVIDER_ID },
    { op: "set", path: ["fetchProvider"], value: OWN_PROVIDER_ID },
  ]);
  assert.deepEqual(planProviderChoice({ search: "native", fetch: "native" }), [
    { op: "unset", path: ["searchProvider"] },
    { op: "set", path: ["fetchProvider"], value: "http" },
  ]);
  assert.deepEqual(planProviderChoice({}), []);
});

test("integration description distinguishes native, integrated and external", () => {
  assert.equal(describeIntegration({ search: "easy-search", fetch: "easy-search" }).fullyIntegrated, true);
  assert.equal(describeIntegration({ search: undefined, fetch: "http" }).searchState, "native-auto");
  assert.equal(describeIntegration({ search: "deepseek-search-api", fetch: "other" }).searchState, "native");
  assert.equal(describeIntegration({ search: "other", fetch: "other" }).fetchState, "external");
});
