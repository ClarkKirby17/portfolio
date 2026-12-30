# Clark Kirby Normor, portfolio

Built with Astro. Dark by default, with a light mode button at the top.

## Run it

You need Node.js 22 or newer.

    npm install
    npm run dev

Then open the address it prints.

## Change the words

- `src/data/site.ts`: your intro, experience, tools, awards and contact links.
- `src/data/projects.ts`: your projects and everything on their case study pages.

## The "To add" notes

Dashed "To add" boxes mark words or pictures that are still missing. Fill them in, then set `showMissing` to `false` at the top of `src/data/site.ts` before you share the site. Anything still missing then hides itself.

## Add a project

1. Copy one block in `src/data/projects.ts` and give it a new `slug`.
2. Make a folder with that slug in `src/assets/projects/` and put its pictures there.
3. Write the picture file names in the block.

Its card, case study page, walkthrough arrows, gallery and next/previous links are made for you. The first four projects show on the home page. All of them show on the Projects page.

`gallery` is the list of the app's pages, in order. It fills the slider at the top of the case study and the gallery at the bottom.

Wide pictures fill the frame. Tall phone screenshots are placed in a phone for you.

## Add a logo

Put the `.svg` in `src/assets/logos/` and add its name in `src/data/logos.ts`. A tool without a logo shows as text.

## Add an award photo

Put it in `src/assets/awards/` and write its file name in `awards` in `src/data/site.ts`.

## Add your resume PDF

Put it in `public/` and set `resumePdf: '/resume.pdf'` in `src/data/site.ts`. Check first that it doesn't show your phone number or home address, because anyone can download it.

## Put it online

Commit and push. Vercel builds it from GitHub.
