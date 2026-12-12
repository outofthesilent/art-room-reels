# Art Room Reels

Short art videos that play one after another, in sets, to cover the first or
last five minutes of class. Click a set, it runs, a countdown shows how long
until the bell. Built for a projector and a Windows desktop.

## Files

    index.html   the app
    sets.js      the library — this is the only file you edit
    README.md    this

## Running it

**Option A — host it (recommended).** Put the folder on GitHub Pages or any
static host. She bookmarks the URL. You can change `sets.js` any time and the
next time she opens it she has the new sets, without touching her machine.

**Option B — double-click.** Copy the folder to her desktop and double-click
`index.html`. *Not verified* — the YouTube player is loaded from the web, and
some Chrome configurations treat a `file://` page differently. Test it on her
actual machine before the first class. If the player stays black, host it
instead, or from inside the folder run `python -m http.server 8777` and open
`http://localhost:8777`.

Either way the machine needs YouTube unblocked and working sound.

## Using it

- **Group by** — Moment (when you'd play it), Medium (clay, glass, print, ink,
  drawing, mural, kinetic, illusion), or Criterion (the rubric).
- **No talking only** — hides every set that has narration. 13 of the 23 sets
  are wordless.
- **Hold for** — sets the countdown: 3, 4, 5, or 7 minutes.
- **Preview mode** — shows the note on each clip and gives you Cut buttons.
  Run a set at your desk, cut what you don't want, and it lists the ids to
  delete from `sets.js`.
- Keys while playing: `Esc` menu · `Space` pause · `→` skip · `←` back · `F` fullscreen

After the last clip the set holds on a question with the countdown behind it.

## Editing the library

Everything lives in `SETS` in `sets.js`. One entry per set:

```js
{
  name:"Value & Shadow",
  moment:"concept",            // wow | entry | concept | exit
  crit:"3D Value Rendering",   // rubric criterion, or "—"
  medium:"drawing",            // clay glass print ink drawing mural kinetic illusion mixed
  voice:"some",                // "none" = nobody talking, "some" = narrated
  prompt:"Where is the light coming from? Point at it.",
  clips:[
    { v:"BbfJhOAwNPk", t:"How artists use values", d:39, note:"Proko." }
  ]
}
```

`v` is the YouTube id — the part after `v=` in the URL, or after the last `/`
on a `youtu.be` link. `d` is the length in seconds. Aim for 3–5 minutes a set.

## Two things to know

**Not every YouTube video can be embedded.** Owners can switch it off, and
those play as a black frame. All 79 clips here were loaded in a real embedded
player on 2026-12-12 and all 79 play. Twelve candidates that are blocked are
listed at the top of `sets.js` — don't re-add them. If one of these ever goes
dark, the app skips it automatically and flags the set on the menu.

**Nobody has watched these frame by frame.** They were chosen on title,
channel, length and view count, and screened against a hard no on nudity — which
is why there is no life drawing and no classical sculpture in here. That is not
the same as having watched them. Run each set once in Preview mode before you
put it in front of students. YouTube can also serve an ad, or an owner can swap
the video behind an id.

## Kiosk mode

By default YouTube's own controls are hidden, so nothing of YouTube's is
clickable and no one can click through to an unvetted video off the end screen.
To get the scrub bar back, set `SHOW_YT_CONTROLS = true` near the top of the
script in `index.html`.
