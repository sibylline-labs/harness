# Reviewing the harness template

Check a change against these. `rules/` and each skill's `SKILL.md` hold the reasoning.

## Public repository

- No private names, internal hosts, tracker keys or links, home paths, personal emails or tokens in any file, path, commit message or pull request (`bun run scrub` covers files, paths and commits).
- No CI job reads a secret. A pull request from a fork runs on a GitHub-hosted runner.
- Actions are pinned to a full commit SHA.

## Skills, rules, agents and hooks

- A skill passes `eris skills lint` against its kind contract.
- A skill names only commands and tools that a reader outside the maintainers can get.
- A change to an agent in `agents/` is made in `opencode/agents/` too.
- Hooks stay opt-in, and `hooks/README.md` says what each one does.
- A rule states when it fires; its depth goes in `rules/playbooks/`.

## Scripts

- Logic in `scripts/` or a skill's scripts has a test for what it rejects, not only what it accepts.
- Scripts in `scripts/` make no raw outbound calls (`bun run lint:pragma`).
- A change to a scrub rule or the denylist does not let a previously refused string through.
