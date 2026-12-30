# VIRTUAL SCIENCE LAB 3D

**Tagline:** Explore. Experiment. Discover.

An interactive, futuristic 3D virtual science laboratory web application built for school science exhibitions and classroom STEM exploration using free, open web technologies.

## Project Structure

```
virtual-science-lab-3d/
├── index.html                  # Main application shell (all 11 navigation sections)
├── pages/
│   └── report.html             # Standalone print-friendly student summary report
├── css/
│   ├── variables.css           # Dark neon & light mode theme tokens
│   ├── base.css                # Typography, glassmorphism, nav, modals, tooltips
│   ├── labs.css                # 3D viewports, periodic table, microscope eyepiece
│   └── pages.css               # Homepage, catalog, quiz, dashboard, exhibition, print
├── js/
│   ├── main.js                 # Application bootstrap
│   ├── core/
│   │   ├── state.js            # localStorage progress, quiz history, badges
│   │   ├── sound.js            # Local Web Audio API procedural sound effects
│   │   ├── model-loader.js     # Local 3D molecule JSON loader with fallback
│   │   ├── three-engine.js     # Three.js viewport manager & 2D WebGL fallback
│   │   └── ui.js               # Navigation, modals, theme, fullscreen, print reports
│   ├── data/
│   │   ├── experiments.js      # 16 structured experiments across 4 fields
│   │   ├── elements.js         # Complete 118-element Periodic Table dataset
│   │   ├── biology.js          # 9 anatomical/cellular models & microscope data
│   │   ├── space.js            # Sun, 8 planets, Moon & orbital telemetry
│   │   ├── glossary-help.js    # Glossary terms, science facts & Help Center
│   │   └── quiz.js             # 120 questions (4 subjects × 3 difficulties × 10)
│   ├── scenes/
│   │   ├── home-scene.js       # 3D futuristic lab atom & flasks showcase
│   │   ├── chemistry-scene.js  # 3D bench, test tubes, mixing, salt dissolution, molecules
│   │   ├── physics-scene.js    # 6 interactive 3D physics simulations
│   │   ├── biology-scene.js    # 9 clickable 3D anatomical/cellular/DNA/microscope models
│   │   ├── space-scene.js      # 3D Solar System, Moon, stars & spiral galaxy
│   │   └── microscope-scene.js # Optical eyepiece Plant & Animal cell canvas
│   └── pages/
│       ├── labs-ui.js          # UI controllers for all 4 labs & Virtual Microscope
│       ├── sections-ui.js      # Home, Experiments Catalog, Quiz & Student Dashboard
│       └── exhibition-ui.js    # 10-slide full-screen Exhibition Mode
└── assets/
    ├── images/                 # Local SVG logo & favicon
    ├── models/                 # Local JSON 3D glassware & molecule definitions
    └── sounds/                 # Local procedural Web Audio manifest
```

## Installation & How to Run

No build step, database, or paid hosting is required.

### Option 1: Open Directly in a Browser
1. Open the `virtual-science-lab-3d` folder.
2. Double-click `index.html` to launch it directly in Chrome, Edge, Firefox, or Safari.
3. Note: Three.js loads from jsDelivr CDN; if offline, the built-in 2D interactive simulation fallback activates automatically.

### Option 2: Run with Any Free Local Static Server
- **Python:** `python -m http.server 8080` then open `http://localhost:8080`
- **Node.js:** `npx serve .`
- **VS Code:** Right-click `index.html` → *Open with Live Server*
- **Windows PowerShell (no Python/Node required):** Use any static server or open `index.html` directly.

## Free Publishing / Hosting Options

You can publish this static folder for free (zero paid plans) using:
- **Netlify Drop:** Drag and drop the `virtual-science-lab-3d` folder onto `https://app.netlify.com/drop` for an instant live HTTPS link.
- **GitHub Pages:** Push the folder to a GitHub repository and enable *Settings → Pages → Deploy from branch*.
- **Cloudflare Pages:** Upload or connect the folder in Cloudflare Pages for free global hosting.

## How to Use Features

- **Chemistry Lab:** Switch tabs between *Chemical Mixing*, *Salt Dissolution (NaCl)*, *Interactive pH Scale*, and *3D Molecule Models*. Scroll down to search and click any of the **118 Periodic Table** elements.
- **Physics Lab:** Explore *Electric Circuit*, *Gravity Simulator*, *Newton's Laws*, *Reflection & Refraction*, *Magnetic Field*, and *Simple Machines*.
- **Biology Lab:** Choose among 9 models (*Human Body*, *Heart*, *Brain*, *Lungs*, *Skeleton*, *Plant Cell*, *Animal Cell*, *DNA Double Helix*, *3D Microscope*) and click parts in 3D or via quick-select chips.
- **Space Lab:** Click any planet, the Sun, or Moon to inspect diameter, distance, orbital period, and facts; control orbital speed, pause/resume, or reset camera.
- **Virtual Microscope:** Switch between Plant Cell and Animal Cell at 40×–1000× magnification with focus, lighting, panning, and clickable organelle labels.
- **Science Quiz & Student Dashboard:** Complete 10-question quizzes across Physics, Chemistry, Biology, and Astronomy (Easy/Medium/Hard). Progress, badges, favorites, and quiz history save automatically in `localStorage`.
- **Print Reports:** Click **Print Report** on any experiment to open a print-ready scientific lab report.

## How to Launch School Exhibition Mode

1. Click **Exhibition Mode** in the top navigation bar (or on the Homepage hero).
2. The presentation opens full-screen across **10 slides** covering introduction, objectives, all labs, benefits, technologies, and conclusion.
3. Navigate using **Next Slide**, **Previous Slide**, slide dots, or keyboard Left/Right arrow keys. Press **Escape** or **Exit Exhibition Mode** to return.

## Static Verification & Known Limitations

- **Static Verification Performed:** Verified all 118 elements in `js/data/elements.js`, all 120 quiz questions in `js/data/quiz.js`, all 16 experiments in `js/data/experiments.js`, all asset file references, and DOM ID alignment across `index.html` and `js/`.
- **Live Server Status:** Currently served locally at `http://localhost:8765/index.html` for interactive preview. (Automated browser testing was canceled by the user before completion, so manual walkthrough of every tab in the open browser is recommended.)
- **Known Limitations:**
  - 3D WebGL scenes load Three.js (`0.128.0`) from jsDelivr CDN; when offline, the built-in 2D interactive simulation fallback runs instead of full WebGL 3D.
  - Solar System sizes and orbital gaps use non-linear visual scaling so all planets remain clearly visible together.
  - Student Dashboard progress is stored per browser in `localStorage` without cloud sync.
