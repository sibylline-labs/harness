# harness

> **Retired template-fork workflow:** Forking and manually syncing this repository is retired. Connect any coding agent directly to **`https://mcp.sibylline.group/mcp`** for always-fresh public skills (zero sign-in, zero `npx`) and live doctrine-compiled org skills over `io.modelcontextprotocol/skills`, MCP Resources, and the server's guide tool:
>
> - **Claude Code:** `claude mcp add --transport http sibylline-labs https://mcp.sibylline.group/mcp`
> - **Claude Code on the web or mobile:** add `https://mcp.sibylline.group/org/mcp` as a custom connector in your claude.ai settings. It signs in when you add it.
> - **OpenCode:** `opencode mcp add sibylline-labs --url https://mcp.sibylline.group/mcp --global` (with `OPENCODE_FLAGS=mcp_skills`)
> - **Docs & setup:** [`https://docs.sibylline.group/platform/quickstart/`](https://docs.sibylline.group/platform/quickstart/)
>
> Local `PreToolUse` shell and file-edit guard hooks (`hooks/`) remain available as an optional thin local plugin for checks that run before local `Edit`/`Bash` tool calls.

---

Legacy layout (kept as an archive reference):

| Path | What |
|---|---|
| `skills/` | `tpm`, `work`, `close`, `linear-workflow`, `retro`, `self-retro`, `systematic-debugging`, `test-driven-development`, `customize-harness` (workflows); `premise-gate`, `plan-review`, `prd-review`, `posture-check`, `thermo-nuclear-code-quality-review`, `verification-before-completion` (gates); `plan-shape`, `user-impact`, `unit-test-admission`, `improvement`, `emerging-tech-research` (rubrics); `bro`, `pls`, `lock-in` (modes) |
| `agents/` | `tpm-auditor`, `impl-generic`, `verify-adversarial`, `explore`, `research-agent` (Claude Code) |
| `opencode/agents/` | the same agents in OpenCode's format |
| `rules/` | resident rules, with their depth in `rules/playbooks/` |
| `hooks/` | opt-in hook scripts (`hooks/README.md`) |

## Use it

```bash
eris login
eris org-skills install
```

Your org installs this repository unless an admin sets another one under
**Gates → Settings → Skills repo**. To make it your own, read
[`skills/customize-harness/SKILL.md`](skills/customize-harness/SKILL.md).

## Checks

CI runs these gates on every change (`bun run ci`):

- `scrub`: `bun scripts/scrub-check.ts --history`. It finds no private names, tracker keys,
  tracker links, home paths or tokens in any file, path or commit.
- `skills-lint`: `eris skills lint .`, which checks every skill against its kind contract.
- `pragma`: `bun run lint:pragma`, the architecture rules in `pragma.ts`, over `scripts/`.
- `typecheck` and `test`: `tsc` and `bun test ./tests`.

A second job runs `sibylline-labs/gates-action` over `.gates/repo-pack.json`, which attests the
scrub and architecture checks. [REVIEW.md](REVIEW.md) says what a reviewer looks for.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
