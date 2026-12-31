# Splash GP

**[Play it in your browser](https://splash-gp.netlify.app)**

![Splash GP](screenshot.jpg)

Jet ski racing in the browser. Three laps off a packed holiday beach against three rivals. Hit the ramps, land tricks to fill your turbo, and don't hold a trick too long or you're in the water.

There's a Christmas race too, with snow, lights and a giant tree on the course: [play it here](https://splash-gp.netlify.app/christmas).

![The Christmas race](screenshot-christmas.jpg)

## Controls

| Key | Does |
|---|---|
| Arrows or WASD | Throttle, brake, steer |
| Arrows in the air | Tricks |
| Space | Turbo |
| R | Reset to the course (costs about 2.3 s) |
| P | Pause |
| F | Frame rate |

Phones get touch buttons, and the throttle is automatic.

## Run it

`site/` is the finished game, ready for any static host.

```sh
npm start          # serves site/, then open the address it prints
```

To change something, edit the source and rebuild:

```sh
npm install
npm run build
```

- `main/src` is the normal race, `christmas/src` is the Christmas one
- `sim.js` is the race itself with no graphics, so it runs in plain Node
- `site/christmas` expects to be served at `/christmas/`

## Tests

They drive the real game in headless Chrome. You need Chrome installed, or set `CHROME_PATH` to a Chromium binary.

```sh
npm install
npm test                    # 25 key press checks
npm run test:christmas      # the same for the Christmas race
npm run test:races          # whole races with bots, no browser needed
node tests/reset.mjs        # wrong way and off course resets
node tests/phone.mjs        # touch controls
```

## Sound files aren't in this repo

The music, effects and commentator were made with ElevenLabs, and their terms don't allow sound effects to be shared as loose files. The live game has the full sound. From a clone, everything plays the same but without those files.

Want sound locally? Put your own MP3s in `site/au/` (and `site/christmas/au/`) with these names: crowd, engine2, idle, music, pop, roar, splash, whoosh, vo-combo, vo-final, vo-flip, vo-lead, vo-lose, vo-lost, vo-off, vo-ready, vo-roll, vo-super, vo-win, vo-wipe.

## Credits

- Built with Claude Opus 5.6
- [Three.js](https://threejs.org) (MIT)
- Saira fonts (SIL Open Font License)
- Licence texts are in `licenses/`
