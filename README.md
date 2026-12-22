# The Lamplight Study

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/grit888/the-lamplight-study/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/grit888/the-lamplight-study/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

[![make.fun](https://img.shields.io/badge/make.fun-escape%20room%20bounty-d9a441)](https://make.fun)

A one-room escape game for the make.fun bounty
**"Make the best escape room game"**
(slug `best-escape-room-game-20261221-1600`, https://make.fun).
Repository: `grit888/the-lamplight-study`.

You are locked in a lamplit study at night. The door is held by three
locks, the clock has stopped at thirteen minutes to midnight, and the
cat asleep on the rug knows the way out but is not telling.

## How to play

Open `game/index.html` in desktop Chrome — no server, no network, no
build step. Everything (art, sound, code) lives in that single file.

- Click the places that glint: the note, the painting, the safe, the
  drawer, the clock, the bookshelf, the fuse box, the door.
- Three locks chain together: a clue in plain sight opens the first,
  what you find inside leads to the second, and the room itself
  spells out the third.
- Found objects go to the item bar at the bottom. Click one to hold
  it, then click where it belongs.
- Locks answer the keyboard too: digits, Enter, Backspace, Esc.
- Stuck? The HINT button nudges you, gently at first.

## The room

- One frame, one room: arched window and moonlight, a painting with
  a picture light, a stopped wall clock, a full bookshelf with a
  ladder, a desk under a green-shaded lamp, a floor safe, a globe,
  a patterned rug, drifting dust — and the cat.
- Two keypads and a set of brass dials; wrong codes shake, flash red
  and buzz. Right ones clunk.
- Sound is synthesized live with WebAudio: clicks, dials, unlocks,
  the fuse box hum, and one satisfied purr. No audio files.
- A timer runs from your first click of the evening to the moment
  the last bolt slides home.

## Layout of this repository

- `game/index.html` — the whole game, static and self-contained.
- `screenshots/` — four real renders of the game in Chrome; the
  first by name is the cover.
- `main.ts` — the hand-in program (Node 22, standard library only).
  It copies `game/` and `screenshots/` to the output directory and
  writes `dossier.json` using `buildDossier` from the kit library.
- `vendor/makefun-game.ts` — the kit's library, unchanged.
- `LICENSE` — MIT.

Local check of the hand-in:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes `out/game/`, `out/screenshots/` and `out/dossier.json`,
exactly what the grader receives.
