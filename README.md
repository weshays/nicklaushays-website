# Nick's Plumbing website

The website for nickhays.com, built with [Astro](https://astro.build) from the
[Figma design](https://www.figma.com/design/OfrVwM3k1leqfWQUoUz40o).

## Changing things

- **Phone number, service area, hours, YouTube and Instagram links, videos:** all in `src/site.ts`.
  Anything still `null` shows a stand-in, and the call buttons go to the contact section.
- **A real video:** add its `youtubeId` or `instagramUrl` in `src/site.ts`. Remove `image` from a
  YouTube video to use its own thumbnail.
- **Pictures of Nick:** replace the file of the same name in `src/assets/nick/` or `src/assets/videos/`.
  They are resized and compressed during the build.
- **Wording and services:** in `src/components/`.
- **Colors and layout:** `src/styles/global.css`.

## Running it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Netlify

`netlify.toml` has the build settings, so connecting the repository is enough. For the contact form,
turn on **Forms > Enable form detection** in the Netlify project, then deploy again. Add an email
notification for the `contact` form there so messages reach Nick.
