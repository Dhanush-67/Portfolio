# Dhanush Rai | Portfolio

A static portfolio with an illustrated pendulum clock set to Toronto time. The clock, optional pointer lighting and mobile menu use vanilla JavaScript. All content and project details are rendered into the HTML at build time.

## Preview

Open [public/index.html](public/index.html) directly in a browser. No installation, environment variables or server are required.

## Edit and test

Use a recent Node.js version (22 or newer). There are no third-party dependencies.

- Edit the profile, job history, project details, stack lists and repository links in `src/content.json`.
- Edit the page layout, impact metrics and highlighted technologies in `src/render.js`.
- Edit the clock and project drawings in `src/clock.js` and `src/art.js`.
- Update styling and browser interactions in `public/style.css` and `public/site.js`.
- Replace the PDF under `public/` when updating the résumé. If its filename changes, update the resume field in the profile.

Run these commands from the repository root after editing the source.

```sh
npm run build
npm test
```

Commit the generated `public/index.html` with the source so the offline preview stays current. The build only rewrites this file. The tests check public copy, asset paths, project order, and simulated interactions.

## GitHub and Vercel

Create an empty GitHub repository. Substitute its actual URL below.

```sh
git remote add origin https://github.com/Dhanush-67/YOUR-REPOSITORY.git
git push -u origin main
```

Import that repository in Vercel and leave the root directory set to the repository root. The included `vercel.json` specifies a static project, the build command `npm run build` and the output directory `public`. Deploy from `main`.

The résumé and contact links are public assets. Check them before sharing the deployment. On the preview, check navigation at narrow widths, keyboard access to the expandable details, the clock pause button and reduced-motion settings.
