import test from "node:test";
import assert from "node:assert/strict";
import { createToolbox, defineExtraSearch, toolboxModes } from "../lib/toolbox.js";

function weatherDefinition() {
  return {
    name: "weather",
    parameters: { type: "object", properties: { location: { type: "string" } }, additionalProperties: false },
    output: { schema: { type: "object", additionalProperties: false, properties: { location: { type: "string" } } }, render: () => [] },
    execute: async (args) => ({ location: args.location }),
  };
}

test("toolbox hides long-tail tools and extra_search dispatches validated args", async () => {
  const toolbox = createToolbox({ isOn: () => true });
  const direct = [];
  toolbox.register({ tools: { register: (definition) => { direct.push(definition); return () => {}; } } }, weatherDefinition());
  assert.equal(direct.length, 0);
  assert.equal(toolbox.names().includes("weather"), true);

  const modes = toolboxModes([]);
  assert.ok(modes.includes("weather"));
  const extra = defineExtraSearch({ modes, lookup: toolbox.get });
  assert.equal(extra.name, "extra_search");
  assert.deepEqual(await extra.execute({ mode: "weather", args: { location: "上海" } }, {}), { location: "上海" });
  await assert.rejects(() => extra.execute({ mode: "nope", args: {} }, {}), /unknown mode/);
  await assert.rejects(() => extra.execute({ mode: "weather", args: { location: "上海", extra: 1 } }, {}), /unknown argument/);
});

test("toolbox mode off registers directly and disabled tools leave modes", () => {
  const toolbox = createToolbox({ isOn: () => false });
  const direct = [];
  toolbox.register({ tools: { register: (definition) => { direct.push(definition.name); return () => {}; } } }, weatherDefinition());
  assert.deepEqual(direct, ["weather"]);
  assert.equal(toolboxModes(["weather"]).includes("weather"), false);
  assert.equal(toolboxModes(["weather"]).includes("research"), true);
});
