# GTA 6 Leonida Collectibles

A fan-made, installable map and checklist with 1,691 entries and 12 regional maps. It includes search, category and region filters, a full-screen map viewer with zoom and pan, and saved checkboxes.

During the first visit, the service worker saves the app and all maps on the device. Once that download finishes, the app works without an internet connection. External links to source guides still need a connection.

## Publish on GitHub Pages

1. Create a GitHub repository, for example leonida-map.
2. Upload the **contents** of this folder to the root of the repository, including index.html, manifest.webmanifest, sw.js, maps/, icons/, and the optional hidden .nojekyll file.
3. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the main branch and **/(root)**, and save.
4. GitHub will publish the site at https://YOUR-USERNAME.github.io/leonida-map/.

No build step is required. All app paths are relative, so the folder also works at a domain root, in another subfolder, or on a different static host. Public hosting must use HTTPS. Service workers also work on localhost for testing.

## Test locally

Put this folder inside another folder and name it leonida-map, or create a link to it. From the parent folder, run:

    python3 -m http.server 8000

Then open http://localhost:8000/leonida-map/.

## Install

- **iPhone or iPad:** Open the site in Safari, tap Share, then **Add to Home Screen**.
- **Android:** Open the site in Chrome and choose **Install app** or **Add to Home screen**.
- **Desktop:** In Chrome or Edge, use the install icon in the address bar or the browser menu.

## Progress

Ticks are saved only in the current browser or installed app on that device. They are not sent to a server or synchronized between people. Use **Export progress** and **Import progress** to move ticks between devices, browsers, or from the standalone HTML file.

## Updating files

Replace the changed files on the host and set VERSION in sw.js to a new unique value so visitors receive the new files. Add any new local assets to the ASSETS list in sw.js. Keep the checklist's localStorage key unchanged to preserve existing ticks.

## Credits

Maps and much of the collectible data come from [GTA 6 Neon Map](https://gta6neonmap.com/); additional guides are credited inside the app.

Fan-made guide, not affiliated with Rockstar Games.
