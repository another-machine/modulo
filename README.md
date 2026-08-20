# Modulo

A skinnable step sequencer with a command prompt.

Still very much WIP. Lives at [modulo.amplib.app](https://modulo.amplib.app).
An earlier prototype is at [inst.jake.fun](https://inst.jake.fun), and this is
the next version of [arp.jake.fun](https://arp.jake.fun).

```bash
npm install
npm start        # parcel dev server
npm run build    # static build into dist/
npm run typecheck
```

## Layout

```
src/index.ts          entry point
src/Machine.ts        the machine — owns the clock, mixer, sequencers and keys
src/Sequencer.ts      step sequencing
src/Synths.ts         Tone.js voices
src/Drums.ts          drum voices
src/Renderer.ts       canvas rendering and theming
src/destinations/     the command prompt's addressable tree
src/prompt/           the prompt itself — parsing, interface, ledger
src/presets.ts        the preset list the editor builds its pills from
src/presets/          one stegassette per preset, each holding its own patch
src/style/            css
```

## Packages

This used to live in
[another-machine/public-library](https://github.com/another-machine/public-library)
as `machines/modulo`, importing its siblings by relative source path. It now
consumes them from npm:

| Package                                                                  | Used for                                    |
| ------------------------------------------------------------------------ | ------------------------------------------- |
| [`@amplib/music-theory`](https://www.npmjs.com/package/@amplib/music-theory)     | scales, modes and notes                     |
| [`@amplib/devices`](https://www.npmjs.com/package/@amplib/devices)               | MIDI in and out                             |
| [`@amplib/steganography`](https://www.npmjs.com/package/@amplib/steganography)   | encoding a patch into a shareable image     |

Older, unrelated work that used to sit at this path is at
[ja-k-e/modulo](https://github.com/ja-k-e/modulo).

## Presets

`machine → load → presets` lists what is in `src/presets/`. Tap one and it
loads. Each file is a stegassette: the picture is a screenshot of modulo
running that patch, and hidden in it is the `modulo.json` the machine reads —
the same file an export writes, so a preset and a patch you made are the same
kind of thing. Nothing in this repo restates a preset's tempo, key or steps.

They are built by the `modulo` job in
[another-machine/stegassette-jobs](https://github.com/another-machine/stegassette-jobs).
To change one: load it, edit it, export the image, and put it back through
that job. To add one: drop the PNG in `src/presets/` and give it a line in
`src/presets.ts`.

Those images must carry a Display P3 tag, which that job adds. Without it the
browser converts the pixels on the way into a canvas and the patch decodes to
noise, because `@amplib/steganography` reads every carrier through a
display-p3 context. The tag makes that conversion a no-op. A preset that
arrives here any other way needs the same treatment.

## Deploy

GitHub Pages, from `.github/workflows/main.yml` on every push to `main`. Parcel
inlines the script and styles into `dist/index.html` and emits the preset
images beside it. The whole of `dist` goes up as the artifact and the site
builds at the root, so there is no base path to configure — the `CNAME`
written during the build points the artifact at `modulo.amplib.app`.

Parcel recompresses those PNGs. That is lossless and it keeps the colour
profile chunk, both of which the payload depends on: a preset whose pixels
moved would decode to noise, and one that lost its Display P3 tag would decode
to noise in the browser. See **Presets** above.

`npm run typecheck` is not part of the build, though it is clean — the six
errors this note used to warn about went away in `98f01e7`.
