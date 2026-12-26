# Sarah OS

An interactive portfolio for **Sarah Abdullah Alzahrani**, Computer Science student at King Abdulaziz University — built as a desktop operating system rather than a scrolling page.

**Live: [sarahportfolio-main.vercel.app](https://sarahportfolio-main.vercel.app)**

---

## What it is

Visitors boot into a desktop: a taskbar, draggable windows, folders they browse like File Explorer. Nine apps hold the content — About, Projects, Experience, Impact, Skills, Gallery, Certificates, Resume and Contact.

Everything is bilingual (English / العربية) with full RTL, and the whole interface flips language without a reload.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | framer-motion 12 |
| State | Zustand |
| PDF rendering | pdf.js via `react-pdf` |
| Email | Resend, through a route handler |
| Hosting | Vercel |

## Running it

```bash
npm install
npm run dev
```

`postinstall` copies the pdf.js worker into `public/`, which the inline PDF viewer needs. `npm run build` does the same — don't bypass the build script.

Copy `.env.example` to `.env.local` and fill it in to enable the contact form. Without it the form degrades gracefully to a pre-filled `mailto:` draft rather than failing.

## Where the content lives

All visitor-facing copy sits in three files. No strings live in components.

- **`src/lib/content.ts`** — profile, experience, certificates, gallery, impact figures, contact
- **`src/lib/projects.ts`** — the project catalogue
- **`src/lib/skills.ts`** — skills and the toolkit grid
- **`src/lib/events.ts`** — Manufacturing Community events

Every field is `{ en, ar }`. Add an image path and the UI picks it up; leave it empty and the section hides itself rather than showing a placeholder.

## A few deliberate choices

**Apps hide when they have nothing to show.** `src/lib/apps-visible.ts` checks the data — an app with no real content never appears on the desktop, instead of rendering empty placeholders.

**No invented numbers.** Every figure in the Impact dashboard traces to a CV, a certificate, or a documented role.

**Windows are opaque.** Each app paints its own solid surface and overrides the theme tokens for its subtree, so no two windows look alike. Translucent glass over one wallpaper made every screen read the same.

## Arabic review workflow

The Arabic was written by a non-native speaker, so it round-trips through a review pass:

```bash
node scripts/arabic-extract.mjs        # every AR string -> arabic-review.csv
node scripts/arabic-merge.mjs          # dry run
node scripts/arabic-merge.mjs --write  # apply
```

The merge matches rows by their English text, not by position, so rows can be sorted or deleted in the spreadsheet without corrupting the result.
