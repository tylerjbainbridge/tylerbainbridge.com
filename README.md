# tylerbainbridge.com

https://www.tylerbainbridge.com/

Built with [Astro](https://astro.build) and plain CSS. No client-side JavaScript.

```sh
npm install
npm run dev      # local server at http://localhost:4321
npm run build    # type check, then build to dist/
npm run preview  # serve the build
```

Press links and album lists live in `src/data`. The home page renders on the server and loads recs from
the public pi.fyi profile page (`src/data/recs.ts`). The other pages are static. Netlify builds the site with `netlify.toml`.
