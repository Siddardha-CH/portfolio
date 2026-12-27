# Siddardha Chiluveru, portfolio

Achievements first, then open source, then eight projects, each on its own full-screen colour with a small working demo, and a 3D figure who talks you through them.

Built with Vite, TypeScript and Three.js. No framework.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
```

## Changing things

| To change | Edit |
|---|---|
| Any words, links, colours, achievements, numbers or certificates | `src/content.ts` |
| Your photos in the About section | put them in `public/`, then set `photo` and `photoOff` in `src/content.ts` |
| How the 3D figure looks | `LOOK` and `HOODIES` in `src/guide.ts` |
| Open source: the words and the picks | `openSource` in `src/content.ts` |
| Open source: the list and the numbers | run `npm run open-source` to fetch them from GitHub again |
| A demo window | `src/toys.ts` |
| Layout and type | `src/style.css` |

The words are written into the HTML at build time, so the page reads without JavaScript. Visitors who ask for reduced motion get a still version.
