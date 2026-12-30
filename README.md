# GTA 6 Leonida Collectibles

A fan-made, installable map and checklist with 2,437 entries, 74 unlockables, and 12 regional maps. The page opens on the map: pick a region and a category, tick the matching rows, and see category-colored pins. Search and **Hide ticked** sit under the map. **Colors** offers 12 map styles plus custom terrain colors, 23 category color pickers, **Show map numbers** (off by default, so the clean maps without the numbered circles are shown), and **Show collected pins** (off by default, so a ticked item's pin disappears).

Unlockables, About, Gaps and Category notes, and Sources are collapsed at the bottom. The full 100% completion table is the last section.

During the first visit, the service worker saves the app and all maps on the device. Once that download finishes, the app works without an internet connection. External links to source guides still need a connection.

## Share

Send this link: https://nmharvey22.github.io/leonida-map/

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

## Use

1. Open the link and wait for the offline notice at the bottom on the first visit.
2. Choose a **Region / area** and a **Category** above the map.
3. Tap a pin to highlight its row, or tick the checkbox on a row. A ticked item's pin disappears unless **Show collected pins** is on.
4. Use search and **Hide ticked** under the map to narrow the list.
5. Open **Colors** to change the map style or category colors. Turn on **Show map numbers** to see the original numbered maps.

## Progress

Ticks are saved only in the current browser or installed app on that device, under the same saved-progress key as the earlier public checklist, so ticks already saved there carry over. They are not sent to a server or synchronized between people. Use **Export progress** and **Import progress** to move ticks between devices or browsers. Unlockable ticks and color choices are saved separately on the same device.

## Updating files

Replace the changed files on the host and set VERSION in sw.js to a new unique value so visitors receive the new files. Add any new local assets to the ASSETS list in sw.js. Keep the checklist's localStorage key unchanged to preserve existing ticks.

## Credits

Maps and much of the collectible data come from [GTA 6 Neon Map](https://gta6neonmap.com/). The clean base maps without the numbered circles are cut from GTA 6 Neon Map's public day tiles, drawn in its night colors and aligned to the regional images; map data by [gtadb.org](https://gtadb.org) and contributors, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), modified. Additional guides are credited inside the app.

Fan-made guide, not affiliated with Rockstar Games.
