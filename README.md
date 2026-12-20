# opencode-research-council

A **15-agent AI research council** for [opencode](https://opencode.ai). It takes a real-world problem in **any category** (health, finance, education, environment, technology, work, family, safety, civic life, consumer issues, agriculture, law, psychology, anything people face daily), frames it, investigates it with sources, debates it, negotiates compromises, votes, verifies novelty, and delivers one **most suitable and genuinely unique method** — plus a decision-ready report.

The team is global: once installed it is available in every project on that device.

## Install

Pick **one** route per device (the plugin and the copied files register the same agent names — do not enable both on the same device).

### A. npm plugin (one line)

1. Add the plugin to your global opencode config (`~/.config/opencode/opencode.json`, on Windows `C:\Users\<you>\.config\opencode\opencode.json`):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["opencode-research-council"]
}
```

2. Restart opencode. Plugin packages are fetched from npm automatically.

Existing keys in your config (models, MCP servers, etc.) are preserved; just add `"plugin"`.

### B. Clone + installer (no npm)

```bash
git clone https://github.com/satyaai1990-hub/opencode-research-council.git
cd opencode-research-council

# Windows (PowerShell)
./install.ps1            # use -Force to overwrite existing agent files

# macOS / Linux
./install.sh             # use --force to overwrite existing agent files
```

The installer copies `agents/*.md` to `~/.config/opencode/agent/` and `command/research.md` to `~/.config/opencode/command/`. Nothing else is modified.

### Manual install

Copy the same 16 files into `~/.config/opencode/agent/` and `~/.config/opencode/command/`.

### After installing (both routes)

**Restart opencode** — config and agents load once at startup. Agents inherit your default model, so no extra provider setup is needed (you can override `model` per agent later).

## Use

```text
/research how can students in low-income areas get cheap, reliable internet access for studying?
```

or switch to the lead manually with `/agent research-lead`, then describe the problem.

The lead triages the category, convenes the relevant council members, and runs the protocol below. Expect a single research run to make multiple subagent calls (that is the council doing its job).

## The team

**Lead**

| Agent | Role |
|---|---|
| `research-lead` | Triages category, convenes the council, relays every debate turn, enforces the protocol, verifies the final report |

**Core council (always convened)**

| Agent | Lens |
|---|---|
| `innovator` | Generates 8+ candidate solutions with cross-domain analogies, scores them, fuses winning elements into a unique hybrid |
| `critic` | Red-teams assumptions, feasibility, risks, cost; per-candidate verdicts; wants evidence, not optimism |
| `negotiator` | Impartial chair: scoring rubric, weighted tally, coalition merging, verdict or deadlock |
| `domain-expert` | The field's standards, regulations, norms, terminology, and failure modes — adapts to any category |

**Specialists (picked per problem)**

| Agent | Lens |
|---|---|
| `systems-thinker` | Feedback loops, leverage points, second-order effects, resilience |
| `economist` | Total cost, incentives, affordability, value per unit of impact |
| `behavioral-scientist` | Whether real people will adopt and sustain it; friction, habits, culture |
| `ethicist` | Fairness, privacy, safety, consent, equity — holds a veto over fatal ethical violations |
| `futurist` | Stress-tests against trends, emerging tech, and 5–10 year changes |
| `data-analyst` | Verifies quantitative claims; runs scripts and statistical checks |

**Support**

| Agent | Role |
|---|---|
| `problem-framer` | Turns a vague problem into a research brief: category, root causes, stakeholders, constraints, questions, success metrics |
| `research-scout` | Finds prior art and evidence with source-graded citations; verifies whether the hybrid method is genuinely novel |
| `prototyper` | Builds a minimal runnable proof of concept that tests the riskiest assumption |
| `research-writer` | Produces the final report including the Council Decision Record |

## How the council negotiates

Subagents cannot talk to each other directly, so the lead relays every turn as a Task call:

1. **Triage** — classify the problem, state stakes, pick 2–4 relevant specialists (plus the core four).
2. **Frame** — `problem-framer` writes the research brief.
3. **Investigate** — `research-scout` (evidence + sources), `innovator` (8+ candidates), `domain-expert` (field rules) in parallel.
4. **Opening positions** — every council member returns 0–10 scores per candidate plus a **Council card** (top pick, red lines, concessions).
5. **Cross-examination** — each member receives all position cards, must rebut at least 2 rivals, and revises scores where persuaded.
6. **Negotiation** — members offer trades ("I accept lower X if Y is guaranteed"); `negotiator` merges them into 1–2 coalition solutions.
7. **Uniqueness pass** — `innovator` fuses the winning coalition into one distinct hybrid method; `research-scout` checks it against prior art.
8. **Vote** — `negotiator` applies a category-weighted rubric; the `ethicist` can veto fatal ethical violations; a deadlock is presented to you with both finalists.
9. **Validate & report** — `data-analyst` checks numbers, `prototyper` builds a proof of concept if cheaply testable, `research-writer` delivers the final report.

## Notes and limits

- Model-agnostic: all agents omit `model` and inherit your opencode default. Add `model: provider/model` in an agent file to change that.
- All prompts are plain Markdown with YAML frontmatter in `agents/` and `command/`; edit freely.
- Agents are read-mostly by design: `research-lead`, `data-analyst`, `prototyper`, and `research-writer` may edit files; `prototyper`/`data-analyst` may run bash with destructive patterns (`rm`, `Remove-Item`, `format`, `git push`) denied; every other agent has edit, bash, and task denied.
- Research output is decision support, not professional medical, legal, or financial advice.

## Development

```bash
npm run gen     # rebuild src/generated.js from agents/*.md and command/research.md
npm test        # 8 unit tests for the generated catalog and plugin hook
npm pack --dry-run
```

`agents/*.md` is the canonical source of truth. After editing, run `npm run gen`, commit, bump the version, and publish:

```bash
npm version patch
npm publish
```

## Uninstall

- **Plugin:** remove `"opencode-research-council"` from `plugin` in your opencode config and restart.
- **Copied files:** delete `~/.config/opencode/agent/<the 15 files>` and `~/.config/opencode/command/research.md`, then restart.

## License

MIT
