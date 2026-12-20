import test from "node:test";
import assert from "node:assert/strict";
import plugin from "../src/index.js";
import { agents, commands } from "../src/generated.js";

const EXPECTED = [
  "behavioral-scientist",
  "critic",
  "data-analyst",
  "domain-expert",
  "economist",
  "ethicist",
  "futurist",
  "innovator",
  "negotiator",
  "problem-framer",
  "prototyper",
  "research-lead",
  "research-scout",
  "research-writer",
  "systems-thinker",
];

test("generated catalog has 15 agents and 1 command", () => {
  assert.deepEqual(Object.keys(agents).sort(), EXPECTED);
  assert.deepEqual(Object.keys(commands), ["research"]);
});

test("research-lead is the only primary agent; the rest are subagents", () => {
  for (const name of EXPECTED) {
    const expectedMode = name === "research-lead" ? "primary" : "subagent";
    assert.equal(agents[name].mode, expectedMode, name + " mode");
  }
});

test("every agent has a description, permission block, and substantial prompt", () => {
  for (const name of EXPECTED) {
    const def = agents[name];
    assert.ok(def.description && def.description.length > 10, name + " description");
    assert.ok(def.prompt && def.prompt.length > 200, name + " prompt");
    assert.ok(def.permission && typeof def.permission === "object", name + " permission");
    assert.ok(def.permission.edit, name + " edit permission");
  }
});

test("permission nested bash rules survive frontmatter parsing", () => {
  assert.equal(agents["data-analyst"].permission.bash["*"], "allow");
  assert.equal(agents["data-analyst"].permission.bash["rm *"], "deny");
  assert.equal(agents["prototyper"].permission.bash["Remove-Item *"], "deny");
  assert.equal(agents["critic"].permission.edit, "deny");
  assert.equal(agents["research-lead"].permission.task, "allow");
});

test("research command targets research-lead and passes $ARGUMENTS", () => {
  const cmd = commands.research;
  assert.equal(cmd.agent, "research-lead");
  assert.ok(cmd.description.length > 10);
  assert.ok(cmd.template.includes("$ARGUMENTS"));
});

test("plugin config hook registers all agents and the command", async () => {
  const hooks = await plugin({});
  assert.equal(typeof hooks.config, "function");
  const cfg = {};
  hooks.config(cfg);
  assert.deepEqual(Object.keys(cfg.agent).sort(), EXPECTED);
  assert.deepEqual(Object.keys(cfg.command), ["research"]);
  assert.equal(cfg.agent["research-lead"].mode, "primary");
  assert.ok(cfg.agent["negotiator"].prompt.includes("Council Decision Record"));
  assert.equal(cfg.command.research.agent, "research-lead");
});

test("plugin does not overwrite user-defined agents or commands", async () => {
  const hooks = await plugin({});
  const cfg = {
    agent: { "research-lead": { prompt: "my custom lead" } },
    command: { research: { template: "my custom command" } },
  };
  hooks.config(cfg);
  assert.equal(cfg.agent["research-lead"].prompt, "my custom lead");
  assert.equal(cfg.command.research.template, "my custom command");
  assert.equal(Object.keys(cfg.agent).length, 15);
});

test("all prompts use the council protocol vocabulary", () => {
  assert.ok(agents["research-lead"].prompt.includes("Council card"));
  assert.ok(agents["innovator"].prompt.includes("Uniqueness pass"));
  assert.ok(agents["critic"].prompt.includes("Per-candidate verdict"));
  assert.ok(agents["ethicist"].prompt.includes("veto"));
  assert.ok(agents["negotiator"].prompt.includes("weighted score"));
  assert.ok(agents["research-writer"].prompt.includes("Council decision record"));
});
