# Santa's Great Year-End Review – Christmas Survival Edition

*Annual performance review meets Christmas chaos.*

**▶ Play with it: https://dominikapacholec.github.io/santa-year-end-review/**

![Demo: touring the stages, opening a gift tag and taking the sleigh ride to the finale](docs/demo.gif)

An interactive, festive workflow diagram. Santa starts with a serious year-end review,
gets dragged into Christmas preparation chaos, and ends with one final verdict:
*You've done enough. SLOW DOWN…*

It is a real, editable workflow builder, built on
[`@workflowbuilder/sdk`](https://www.npmjs.com/package/@workflowbuilder/sdk) (React Flow under the hood).

![The whole story: three stages from the year-end review to Christmas Mode](docs/overview.png)

## Things to try

- **Take the sleigh ride.** Walk the story one decision at a time and pick an answer at every fork.
  The path you took lights up in red. Keys: `1`–`9` answer, `Backspace` goes back, `Esc` leaves.
- **Jump between stages** with the *Review · Chaos · Verdict* chips in the header.
- **Click any card** to open its gift tag: which answers lead here and where each answer goes next.
  Click a row to fly there.
- **Edit it.** Drag cards around, rename them in the Properties panel, drop new beats from the
  Nodes Library, and connect them. A new connection starts unlabelled; select it to give it an answer.
- **Undo** with `Ctrl/Cmd + Z`. **Reset layout** brings back Santa's original plan.

Your edits are saved in your browser (localStorage), so nobody else sees them.

| Sleigh ride | The finale |
| --- | --- |
| ![Sleigh ride in progress](docs/sleigh-ride.png) | ![Christmas Mode Activated](docs/finale.png) |

## Run locally

Requires Node 22+ and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server with hot reload |
| `pnpm build` | Production build into `dist/` |
| `pnpm preview` | Serve the production build |
| `pnpm typecheck` | TypeScript, no emit |
| `pnpm test` | Diagram integrity tests (every path starts at START and ends at the finale) |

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

Every push to `main` runs `.github/workflows/deploy.yml`: typecheck, tests, build, then
publish to GitHub Pages. The Vite `base` comes from `BASE_PATH`, which the workflow sets to the
repository name. One-time setup: *Settings → Pages → Source: GitHub Actions*.
