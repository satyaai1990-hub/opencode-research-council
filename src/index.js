import { agents, commands } from "./generated.js";

export default async function researchCouncilPlugin() {
  return {
    config(cfg) {
      if (!cfg.agent || typeof cfg.agent !== "object") cfg.agent = {};
      for (const [name, def] of Object.entries(agents)) {
        if (!cfg.agent[name]) cfg.agent[name] = { ...def };
      }
      if (!cfg.command || typeof cfg.command !== "object") cfg.command = {};
      for (const [name, def] of Object.entries(commands)) {
        if (!cfg.command[name]) cfg.command[name] = { ...def };
      }
    },
  };
}
