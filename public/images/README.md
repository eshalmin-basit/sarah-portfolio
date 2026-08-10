# Images

Drop assets here. Nothing breaks while a file is missing — the UI falls back to a
designed placeholder — so you can add them one at a time.

| File | Used by | Suggested size |
| --- | --- | --- |
| `profile.jpg` | About app | square, ~800×800 |
| `wallpaper.jpg` | "Your photo" wallpaper in the Start menu | ~2560×1440, landscape |
| `projects/<id>-1.jpg` | Project detail screenshots | ~1600×1000 |
| `gallery/<id>.jpg` | Gallery app | ~1600px long edge |
| `certificates/<id>.pdf` | Certificates app | PDF or PNG |

Also: put the CV at `public/resume.pdf` (not in this folder).

After adding files, point to them in `src/lib/content.ts` — that's the only file
that needs editing. Paths are written from the `public` root, so
`public/images/profile.jpg` is referenced as `/images/profile.jpg`.

The wallpaper swatch stays greyed out in the Start menu until `wallpaper.jpg`
exists; it enables itself automatically once the file is there.
