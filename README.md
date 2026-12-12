# Lantern Keeper

[![make.fun bounty](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/PandiChang/lantern-keeper-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/PandiChang/lantern-keeper-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200)

Carry a lantern through a night maze. Your light pushes back the fog and
every tile it touches stays drawn on the map; the lighthouse beam always
shows over the dark, but the way there is yours to find — and every step
burns lamp oil. Reach the lighthouse before the flame dies.

Built for the make.fun bounty
[Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200).

![Mid-maze, map half lit](screenshots/1-lantern-maze.png)

## How to play

Open `game/index.html` in a desktop browser. That is the whole install:
one static file, no build step, no network requests, works offline from
`file://` or any static host.

- **Walk** with the arrow keys or WASD, tile by tile, or **click a lit
  tile** and the keeper paths there through tiles the lantern has already
  shown (each tile still costs a step and a drop of oil).
- **Three mazes**: 15×15, then 19×19 with a brass key and a locked gate,
  then 23×23 with two keys, two gates and scarce oil.
- **Lamp oil** is spent per step, never per second, so thinking is free
  and wandering is not. Oil flasks refill 30% of the lamp.
- **Grades**: S for finishing within 1.3× the shortest required route
  with at least 15% oil left, A within 1.8×, otherwise B.
- **R** retries the same maze (same seed, shown in the HUD), **N** rolls a
  new one, **P**/**Esc** pauses, **M** mutes. Losing focus auto-pauses.
- A seed and level can be pinned in the URL, e.g. `index.html?seed=7&level=2`,
  so any run can be replayed exactly.

## How it works

Everything is in `game/index.html`: canvas art drawn in code (brick walls
with moss, flagstone floors, a cloaked keeper with a swinging lantern,
fireflies), and sound synthesized with WebAudio (footsteps, key chime,
gate creak, wind) — no image or audio files at all.

- **Generation**: recursive-backtracker mazes (a tree, so gates can truly
  gate), then a braid pass that opens loops inside each gated region only —
  never across a gate. The exit is the farthest tile from the start and
  never closer than 1.2× the maze's side.
- **Keys and gates**: a gate tile must be a true separator — with it shut,
  the exit is unreachable, so there is no walking around it — and its key
  always lies on the near side, off the direct route where possible. Every
  layout is verified end to end (key → gate → key → gate → exit) before it
  is accepted; a layout that fails is regenerated, so soft-locks cannot ship.
- **Oil budget**: sized from the full required route (start, keys, gates,
  exit), not the bare start-to-exit line: 2.5× that route on level 1,
  2.0× on level 2, 1.6× on level 3.
- **Fog and map**: lantern light floods outward through floor tiles only,
  so it never leaks through a wall. Lit tiles and the wall faces they touch
  stay on the map for good; explored tiles outside the light sit in gloom.
  The lighthouse pillar pierces the fog from anywhere, but the tower itself
  only appears when you get close.

## Handing in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`. Rehearse locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
