## Game module layout

`Brawl-Fighter.html` contains the game UI and loads the JavaScript entry point in
`Modular-file/main.js`. The game uses ES modules, so open it through a local web
server or a hosted page rather than directly as a `file://` URL.

```text
Modular-file/
  main.js                 Application entry point
  config.js               Shared balance, physics, world, and base animation data
  game-logic.js           Shared simulation, input, rendering, and game loop
  characters/
    index.js              Character and animation registry
    kai.js                KAI/VEX character definition
    ignis.js              IGNIS/TESLA character definition
    brass.js              BRASS character definition and animation overrides
    kite.js               KITE character definition and animation overrides
    gojo.js                GOJO character definition and signature move animations
    sukuna.js              SUKUNA character definition and signature move animations
```

To add a fighter, copy a file from `Modular-file/characters/`, provide its move
data and visual palette, implement its `drawEquipment` and
`drawExtraAnimationFrames` hooks, add any character-specific animation
overrides, then register it in `characters/index.js`. The shared engine consumes
move properties such as `specialTech` and animation IDs from the character
definition.