/**
 * The presets, in the order they are offered.
 *
 * Each PNG is a stegassette carrying its own `modulo.json`, so the image is
 * the preset. Nothing here restates a preset's tempo, key or steps: the file
 * is the only copy of those, and the machine reads them when you tap it.
 *
 * They come from the `modulo` job in another-machine/stegassette-jobs, which
 * encodes a patch into a screenshot of modulo running it. To change one, load
 * it, edit it, export the image, and put it back through that job. To add one,
 * drop the PNG in `presets/` and give it a line here — the editor builds its
 * list from this array.
 *
 * Parcel rewrites each `new URL(...)` to the emitted asset's URL at build
 * time, which is why every path is spelled out rather than built from a name.
 */
export interface Preset {
  name: string;
  url: string;
}

export const PRESETS: Preset[] = [
  {
    name: "nocturne-ivory",
    url: new URL("./presets/01-nocturne-ivory.png", import.meta.url).href,
  },
  {
    name: "cinnabar-seven",
    url: new URL("./presets/02-cinnabar-seven.png", import.meta.url).href,
  },
  {
    name: "cyan-drift",
    url: new URL("./presets/03-cyan-drift.png", import.meta.url).href,
  },
  {
    name: "magenta-mesa",
    url: new URL("./presets/04-magenta-mesa.png", import.meta.url).href,
  },
  {
    name: "moss-and-rust",
    url: new URL("./presets/05-moss-and-rust.png", import.meta.url).href,
  },
  {
    name: "glacier-daylight",
    url: new URL("./presets/06-glacier-daylight.png", import.meta.url).href,
  },
  {
    name: "solar-arc",
    url: new URL("./presets/07-solar-arc.png", import.meta.url).href,
  },
  {
    name: "indigo-tape",
    url: new URL("./presets/08-indigo-tape.png", import.meta.url).href,
  },
  {
    name: "neon-quarter",
    url: new URL("./presets/09-neon-quarter.png", import.meta.url).href,
  },
  {
    name: "ember-longform",
    url: new URL("./presets/10-ember-longform.png", import.meta.url).href,
  },
];
