<p align="center">
  <a href="https://rajvardhan28-ay11.github.io/">
    <img src="./lab.webp" width="225" alt="A robotic arm placing a chip on a circuit board">
  </a>
</p>

<h1 align="center">Rajvardhan Singh</h1>

<p align="center">
  <strong>Embedded Systems · VLSI · Robotics</strong><br>
  Electronics and Communication Engineering · VIT Vellore
</p>

<p align="center">
  <a href="https://rajvardhan28-ay11.github.io/"><strong>Explore the portfolio</strong></a> ·
  <a href="https://rajvardhan28-ay11.github.io/projects.html">All projects</a> ·
  <a href="https://rajvardhan28-ay11.github.io/skills.html">Skills map</a> ·
  <a href="https://rajvardhan28-ay11.github.io/resume.html">Résumés</a> ·
  <a href="https://www.linkedin.com/in/rajvardhan-singh-8b68a2306/">LinkedIn</a>
</p>

I’m the Electrical Principal Engineer and Perception Lead at [Team Ojas Racing](https://rajvardhan28-ay11.github.io/project.html?id=ojas), VIT Vellore’s Formula Student EV team. If the dashboard stops showing battery charge, I can trace that reading across three interfaces. I check the CAN frame on the STM32, the SPI transfer to the ESP32 and the UART command sent to the display.

You can follow that signal path in the dashboard demo, then explore how I test digital logic and control robots. Each case study links to the public source or a browser demo.

## Try a demo

| Project | What to try |
| --- | --- |
| [Vehicle dashboard](https://rajvardhan28-ay11.github.io/project.html?id=hmi) | Toggle the leftmost bit of `0xA5`. The byte becomes `0x25`. Watch the orange MOSI trace at the first rising clock edge. |
| [FPGA CNN accelerator](https://rajvardhan28-ay11.github.io/project.html?id=cnn) | Try sample **1**. The 8-bit model predicts **6**. Switch to sample **6** and compare the two handwritten inputs and their four pooled feature maps. |
| [High-speed line follower](https://rajvardhan28-ay11.github.io/project.html?id=line) | Move the line to one side and watch the two wheel commands diverge. Press **Centre** to bring both back to 55%. |

The demos run locally in the browser. The dashboard uses simulated data, the CNN runs the fixed-point software model, and the steering demo isolates the proportional term of the robot’s PID controller.

## Engineering notes

- **[Rear ECU firmware](https://rajvardhan28-ay11.github.io/project.html?id=ecu)** · How I used a three-state machine on the STM32H723 to sequence two motor-controller outputs with a 500 ms delay while keeping the main loop running.
- **[ML for static timing analysis](https://rajvardhan28-ay11.github.io/project.html?id=timing)** · I compared predictions against OpenSTA across 424 paths. The model missed four critical paths and raised three false alarms. The case study shows where I still rely on timing reports.
- **[Honda Mobile Power Pack](https://rajvardhan28-ay11.github.io/project.html?id=mpp)** · During my internship at Electrifuel, I wrote STM32 firmware to identify up to four battery packs on a CAN bus and report each pack’s status separately.

[Competition results](https://rajvardhan28-ay11.github.io/achievements.html) · [Embedded Systems résumé (PDF)](https://rajvardhan28-ay11.github.io/Rajvardhan_Singh_Resume.pdf) · [VLSI résumé (PDF)](https://rajvardhan28-ay11.github.io/Rajvardhan_Singh_VLSI_Resume.pdf)

## Run locally

Download and extract the repository, or clone it with Git.

```bash
git clone https://github.com/rajvardhan28-ay11/rajvardhan28-ay11.github.io.git
cd rajvardhan28-ay11.github.io
```

Open `index.html` in Chrome or Edge with JavaScript enabled. The site uses plain HTML, CSS and JavaScript. The demos, images, font and PDFs work offline without a build step or local server.

## How the site works

[portfolio.js](./portfolio.js) holds the content. [site.js](./site.js) builds the gallery and looks up each case study by the `id` in its URL. For example, `project.html?id=ojas` opens the Formula Student EV project.

| File | What it controls |
| --- | --- |
| [map.js](./map.js) | Skill search and links from each topic to a project |
| [visuals.js](./visuals.js) and [digits.js](./digits.js) | SVG diagrams, fixed-point inference, model weights and digit samples |
| [demos/](./demos/) | Interactive [SPI](./demos/hmi.js), [steering](./demos/line.js) and [gaze calibration](./demos/eog.js) examples |
| [motion.js](./motion.js) | Scene animations, the pause button and reduced-motion preferences |
| [style.css](./style.css) and [icons.js](./icons.js) | Responsive layouts, typography, colours and icons |

<details>
<summary><strong>Edit the portfolio and add a project</strong></summary>

Edit `portfolio.js`, save and refresh the browser.

- `profile` contains the introduction, contact links and résumé filenames. Replace a PDF under its existing name to keep links working.
- `fields` defines the three domains. Each skill group lists a topic, a valid project ID and the skills to display.
- `experience` lists roles in display order. Each row contains the organisation, role, dates, description and optional link.
- `achievements` uses rank `1` for first place, `2` for runner-up and `0` for participation. Set `project` to link a result to a case study.

Add an object like this to the `projects` array. Replace the sample content before publishing. The gallery and detail page share this record.

```js
{
  id: 'sensor-logger',
  field: 'embedded',
  title: 'Sensor data logger',
  tech: 'STM32 · SPI · C',
  figure: 'board',
  summary: 'A logger that timestamps sensor readings and streams them over UART.',
  notes: [
    ['Acquisition', 'Describe how the firmware schedules each reading.'],
    ['Validation', 'Explain how you checked for missed samples.']
  ]
},
```

Use a unique, stable lowercase ID without spaces. Choose `embedded`, `vlsi` or `robotics` for the field. General figures include `board`, `can`, `wave`, `hand`, `line`, `brain` and `battery`.

| Optional field | Usage |
| --- | --- |
| `repo`, `second`, `repoLabel` | Set repositories as `owner/repository`. Use a custom label for a subsystem. Omit `repo` for private code. |
| `entry`, `files` | Point to a file on `main` or list labelled paths such as `[['Read sensor', 'src/sensor.c']]` under **Inside the code**. |
| `demoSource` | Link a demo in this repository when the full source is private. A public `repo` takes precedence. |
| `media` | Supply an array of objects with local `src`, descriptive `alt` and `caption`. The first image appears on the project card. |

Before publishing, open the new case study from the gallery, check its source links and test both résumé downloads. GitHub Pages publishes from `main`. Keep `index.html` at the root and asset paths relative. Keep the academic CV excluded from the public site.

</details>

The site uses Barlow Condensed under the [SIL Open Font License](./Barlow-OFL.txt).
