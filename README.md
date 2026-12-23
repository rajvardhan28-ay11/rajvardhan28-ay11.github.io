# Rajvardhan Singh — portfolio source

Unzip the entire folder. Open **index.html** in Chrome or Edge. Everything runs locally, including the skills map, images and PDFs. No installation, account, server or API key is needed.

## Make an update in VS Code

Open **portfolio.js**. Save your change, then refresh the browser. Keep a copy of the previous version. If a page goes blank after an edit, undo the last change and check commas and quotation marks. Use a curly apostrophe in text like “I’m” when writing inside single quotes. The fields accept trusted content. Use plain text and write &amp; for an ampersand in HTML.

- **profile** stores your name, introduction, contact links and PDF filenames. Replace a PDF with a new copy using the same filename to update it everywhere. Check phone numbers and email addresses before sharing publicly.
- **fields** controls the domain pages and searchable skill groups. Each group is a list with the topic first, a related project ID second, then one string per skill. Keep the project ID valid so the group links to its case study.
- **experience** holds the entries in display order. Add a row with organisation, role, dates, description and an optional link.
- **projects** drives the gallery and individual pages. Copy one complete object, change the values and separate neighbouring entries with a comma. A new project does not need another HTML file.

## Example project

Paste the following inside the projects array, above the first project. Replace the sample copy and URL before publishing.

```js
{
  id: 'new-project',
  field: 'embedded',
  title: 'Your project title',
  tech: 'STM32 · FreeRTOS',
  figure: 'board',
  repo: 'your-username/your-repository',
  summary: 'Explain the problem in one sentence.',
  media: [
    { src: 'assets/example/board.png', alt: 'Project board layout', caption: 'Board layout from the prototype.' }
  ],
  notes: [
    ['What I built', 'Describe your contribution.'],
    ['How I tested it', 'Explain your setup and results.']
  ]
},
```

- Use a unique lowercase ID with no spaces. Keep the same ID over time so old links work.
- Choose embedded, vlsi or robotics for the field.
- For a project without public code, remove the repo line. For a second repository, use `second` with the same owner/repository format. Set `repoLabel` if the linked repository covers one subsystem. For a specific source file inside a shared repository use `entry`, for example `Core/Src/energystate.c`. File links use the main branch.
- Add `files` as an array of pairs, for example `[["Read the sensor", "src/sensor.c"]]`. These paths appear under Inside the code. Use paths exactly as shown in GitHub, including spaces.
- For an interactive example without a public implementation use `demoSource` with the file path in this portfolio repository. Adding `repo` later will make it the primary link. The HMI, line follower and gaze comparison examples live in `demos/` and load on the project page.
- Optional **media** is an array of image objects with a local `src`, descriptive `alt` text and a `caption`. The first image appears on project cards and the detail page adds selectable thumbnails and an enlarged image viewer. Keep image paths relative to index.html.
- Figure choices include board, can, wave, hand, line, brain and battery. The timing, cnn and lights figures have project-specific data or demos.
- To share a project, use the address shown when you open it, such as project.html?id=ojas.

## Design files

- **site.js** contains navigation, the homepage workbench and domain scenes, home-page shortcuts, searchable project gallery, project pages and expanded About story.
- **map.js** powers the searchable domain-based skills lab. **visuals.js** draws the project graphics and interactive demos.
- **style.css** controls typography, colours and mobile layouts. **icons.js** holds the logo and social icons.
- **board.webp**, **chip.webp**, **rover.webp** and **car.webp** are illustrative renders. Replace with your own pictures using the same names. The project case studies also use the supplied STA plots and traffic-controller diagram under `assets`.

## Publish your edits

The personal site is hosted with GitHub Pages at **https://rajvardhan28-ay11.github.io/** from the repository’s `main` branch. Push website changes to `main`. GitHub Pages will publish them automatically. Keep `index.html` at the repository root and preserve relative asset paths.

The UTRIP academic CV is intentionally excluded from the published site and ignored by Git. The Embedded Systems and VLSI résumés are linked from the site.


## Racing theme

- Edit the profile, projects, skills and experience in `portfolio.js`. Edit `profile.intro` for Home and About, and each field’s `summary` for its introduction and skill map. The field links open separate pages. Each View projects button opens the gallery filtered by field.
- The homepage illustration in `lab.webp` shows a robot placing a chip on a circuit board. Its interactive labels are defined in `workbench()` in `site.js`. The running Formula Student car appears on the Embedded and About pages. The SPI demo is on the vehicle HMI project page. The Team Ojas project uses a CAN diagram. The animations are in `motion.js`. Motion follows the device preference and the header pause button.
- The interactive model in `visuals.js` reads the 8-bit weights and example images in `digits.js`. The browser reproduces the fixed-point reference algorithm. This is a software demonstration. The ECU, display and battery examples explain the signal sequence without connecting to the vehicle.
- The local Barlow Condensed font is distributed under the license in `Barlow-OFL.txt`.

## Updating achievements

Each entry in the achievements array at the end of portfolio.js appears on the Achievements page. Use rank 1 for first place, 2 for runner-up and 0 for participation. Event, meet, venue and story are plain text. Add an optional project ID to link to a related case study. The filters and medals update automatically.
