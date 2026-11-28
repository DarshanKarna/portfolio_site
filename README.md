# Darshan Karna · Portfolio

Single-page portfolio built as a street of hand-painted Kathmandu signboards.
Vite + vanilla JS, GSAP ScrollTrigger, Lenis smooth scroll, self-hosted fonts
(Big Shoulders Display, Rozha One, Hind).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview    # serve the build
```

## Turn on the contact form (Web3Forms)

1. Go to https://web3forms.com, enter the email address that should receive messages, and copy the access key they send you.
2. Copy `.env.example` to `.env` and paste the key:
   ```
   VITE_WEB3FORMS_KEY=your-access-key
   ```
3. On Vercel, add the same variable under Project → Settings → Environment Variables, then redeploy.

Until a key is set, the form validates normally and then tells visitors to use the email link instead.
The key is safe to ship in the browser: it can only send mail to the address it was created for.

## Add your photo and CV

- Photo: put a portrait at `public/photo.jpg` (4:5, at least 640×800). It replaces the painted "द" in the hanging frame automatically.
- CV: put `public/cv.pdf`. A red "CV" plate then appears in the top bar.

## Edit content

Everything is in `index.html`: project signs live in the "Work" section, and each project's case study is a `<dialog>` near the bottom of the file.

## Deploy (Vercel)

Import the folder or repo in Vercel. Framework preset: Vite, build command `npm run build`, output directory `dist`.

## Structure

```
index.html              page + case-study dialogs
src/main.js             boot: fonts, Lenis, ScrollTrigger, section plates
src/motion/hero.js      the sign paints itself on load
src/motion/signs.js     hanging signs on damped springs (scroll + pointer)
src/motion/street.js    pinned sideways street on desktop
src/motion/scroll-ux.js shop shutters, hero hand-off, progress strip, street counter
src/motion/walker.js    the pixel walker: sprite rows, lines and facts are editable at the top
src/motion/depth.js     street parallax (rooftops behind, prayer flags in front), hero float
src/ui/case-dialog.js   case-study dialogs
src/ui/contact-form.js  validation + Web3Forms send
src/ui/fit.js           keeps each section to one screen on short desktop screens
src/styles/             tokens, base, sections
archive/v1/             the previous version of the site
```

Reduced motion is respected: no smooth scroll, no sway, no pinning, no paint-in, no shutters; the walker stands still.
Visitors can hide the walker from the footer; the choice is remembered.
To change what the walker says, edit `LINES`, `FACTS` and `SHOP_LINES` in `src/motion/walker.js`.
