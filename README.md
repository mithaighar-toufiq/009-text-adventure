# #9 Text Adventure (Beginner)

Built by MITHAIGHAR TOUFIQ

"The Sunken Bell" — a playable branching text adventure set in the village of Kalapur.

## Features
- 17 story nodes with real branching: forest path, river road, blacksmith, ferryman
- Health system (choices can injure you; reaching 0 ends the story), inventory (Iron hook, Rope, Lantern, Brass key)
- Item-gated choices are disabled with the reason shown until you carry the item
- 4 main endings (hero, cracked warning, voice in the storm, silent bell) plus a death ending; found endings are remembered in localStorage
- Journal logs pickups and injuries; restart any time

## How to run
Double-click `index.html`. Works offline via `file://`.

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript story-graph engine, localStorage for endings found.

## Honest limitations
- One short story (a few minutes per run); no save-mid-story — refreshing restarts the run (endings found are kept).
- Choices are buttons only; there is no free-text parser.
