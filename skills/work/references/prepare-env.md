# Stage: prepare-env

Set up the place the work runs and record its starting state, so the final gates can tell a
failure this change caused from one it inherited. Runs in every profile, right
after `understand-scope`. It records no receipt of its own: `<git-dir>/eris/final-gates.base` and
the plan's current-state section keep the branch-point baseline.

## 1. Worktree or local stack

- Create an isolated worktree from the latest `origin/main`, on the issue's branch name, inside
  the repo: `git worktree add --no-track -b <branch> .claude/worktrees/<ISSUE> origin/main`.
  When an issue or brief stacks on an unmerged sibling PR (`<stack-base>`), fetch and branch the
  worktree from `origin/<stack-base>` instead (`git fetch origin <stack-base>` then
  `git worktree add --no-track -b <branch> .claude/worktrees/<ISSUE> origin/<stack-base>`), pass
  `--base <stack-base>` when opening the draft PR, and carry `BASE_REF="origin/<stack-base>"` into
  Step 2 and `final-gates`.
  When an issue spans multiple PRs, only the final PR that completes `<KEY>` writes `Closes <KEY>`
  in its PR body; every contributing PR writes `Part of <KEY>` in its PR body so Linear attaches it
  as `contributes` instead of auto-closing `<KEY>` from the branch name on merge.
  Never a sibling of the checkout (`../<repo>-<issue>`). Work in the main checkout only when
  asked to.
- Start the repo's local stack only when the change needs running services.
- Install the repo's dependencies (`bun install`, `uv sync`, or the stack's package manager) before
  taking any baseline so the baseline measures the real toolchain.
- **`linear-only` runs skip worktree and install:** When `understand-scope` marked
  `scope: linear-only` (no git repo diff: Linear-only writes, Socrates living-doc entries, read-only
  spikes, or operator files outside a git worktree), stay in the current checkout
  with no worktree (`worktree: none` in the hand-back), no branch, and no dependency install.

**Done when:** `pwd` and `git remote -v` name the repo the issue belongs to (or `scope: linear-only` stays in the current checkout with `worktree: none`).

## 2. Baseline

From the worktree root, before changing anything (setting `BASE_REF="origin/<stack-base>"` when
stacked on an unmerged sibling PR, or leaving `BASE_REF` unset for `origin/main`):

```bash
BASE_REF="${BASE_REF:-origin/main}" # stacked branch: BASE_REF="origin/<stack-base>"
G="$(git rev-parse --absolute-git-dir)/eris"; mkdir -p "$G"
git merge-base "$BASE_REF" HEAD > "$G/final-gates.base"
```

Run the repository's configured test, typecheck, and lint commands once on the clean branch point
(the `ci.local` commands in `eris.yaml` when present, else the commands in `AGENTS.md` /
`package.json` / `Makefile`). Record any pre-existing failing lines in the plan's current-state
section: a failure already present at `$G/final-gates.base` is pre-existing—leave it alone unless
the change makes it worse or the issue says to fix it. On a stacked branch, passing
`BASE_REF="origin/<stack-base>"` ensures `final-gates.base` records the stack divergence commit
rather than `origin/main`. The `final-gates` stage re-runs these commands and compares against this
starting state.

A **`linear-only`** run changes no repo source, so it skips the repo baseline and records
`baseline: n/a (linear-only)` in `final-gates`. When the run edits operator files outside a repo
working tree, copy each target file's
starting state into `$G/before/` (`G="$(git rev-parse --absolute-git-dir)/eris/<KEY>"`;
`mkdir -p "$G/before"`) before editing so `final-gates` can produce a deterministic `diff -u` artifact.

**Done when:** `$G/final-gates.base` is written and the plan holds any pre-existing failures, or `linear-only` skipped the repo baseline (with `$G/before/` snapshotted for operator files).

## 3. Governance sites

When the change will touch a governance site (a config key, a call to another service, a
queue, an event, a status write on a governed object, or a registered surface in `.claude/surfaces.yml`),
name each site the plan will touch and run the repo's lint/governance checks on the baseline. The
plan names them so `final-gates` can check the diff against them. A
`linear-only` or operator-file run touches no governance site (`none (linear-only)`).

**Done when:** each governance site the change touches is named, or the plan says it touches none.
