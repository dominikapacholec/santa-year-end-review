# Santa's Great Year-End Review – Christmas Survival Edition

_Annual performance review meets Christmas chaos._

**▶ Play with it: https://dominikapacholec.github.io/santa-year-end-review/**

![Demo: touring the stages, opening a gift tag and taking the sleigh ride to the finale](docs/demo.gif)

An interactive, festive workflow diagram. Santa starts with a serious year-end review,
gets dragged into Christmas preparation chaos, and ends with one final verdict:
_You've done enough. SLOW DOWN…_

It is a real, editable workflow builder, built on
[`@workflowbuilder/sdk`](https://www.npmjs.com/package/@workflowbuilder/sdk) (React Flow under the hood).

![The whole story: three stages from the year-end review to Christmas Mode](docs/overview.png)

## Things to try

- **Take the sleigh ride.** Walk the story one decision at a time and pick an answer at every fork.
  The path you took lights up in red. Keys: `1`–`9` answer, `Backspace` goes back, `Esc` leaves.
- **Jump between stages** with the _Review · Chaos · Verdict_ chips in the header.
- **Click any card** to open its gift tag: which answers lead here and where each answer goes next.
  Click a row to fly there.
- **Edit it.** Drag cards around, rename them in the Properties panel, drop new beats from the
  Nodes Library, and connect them. A new connection starts unlabelled; select it to give it an answer.
- **Undo** with `Ctrl/Cmd + Z`. **Reset layout** brings back Santa's original plan.

Your edits are saved in your browser (localStorage), so nobody else sees them.

## Run locally

Requires Node 26 (pinned in `.nvmrc`) and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

| Script           | What it does                                                            |
| ---------------- | ----------------------------------------------------------------------- |
| `pnpm dev`       | Dev server with hot reload                                              |
| `pnpm build`     | Production build into `dist/`                                           |
| `pnpm preview`   | Serve the production build                                              |
| `pnpm typecheck` | TypeScript, no emit                                                     |
| `pnpm lint`      | ESLint, including React hooks and accessibility rules                   |
| `pnpm format`    | Format everything with Prettier (`format:check` only checks)            |
| `pnpm knip`      | Report unused files, exports and dependencies                           |
| `pnpm test`      | Unit tests: diagram integrity, saved-diagram parsing, sleigh ride state |

## How it is put together

```
src/
  app/          WorkflowBuilder.Root wiring, connection rules, localStorage persistence
  diagram/      the story: layout grid, the three stages, integrity checks
  nodes/        node types (Kick-off, Big Question, Elf Task, Verdict, Grand Finale, stage backdrop)
  edges/        the answer edge with its label chip
  components/   header, stage navigation, gift-tag inspector, reset, snowfall
  sleigh-ride/  walk-the-path mode, edge highlight plugin, finale overlay
  styles/       design tokens and the SDK theme bridge
```

The diagram is described in code (`src/diagram/stage-*.ts`) on a small layout grid, and
`integrity.test.ts` guards the story: one start, no dead ends, every decision has labelled
answers and every node can reach the finale.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: dependency audit, typecheck, lint,
format and unused-code checks, tests, build, then
publish to GitHub Pages. The Vite `base` comes from `BASE_PATH`, which the workflow sets to the
repository name. One-time setup: _Settings → Pages → Source: GitHub Actions_.
