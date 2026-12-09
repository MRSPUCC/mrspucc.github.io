# MRSP-UCC Website

<div align="center">
  <img src="assets/images/brand/mark.png" alt="MRSP-UCC organization mark" width="180">

  **The official web presence of the Mechatronics and Robotics Society of the Philippines at the University of Caloocan City.**

  [![Website](https://img.shields.io/badge/Website-Live-f1c232?style=for-the-badge)](https://mrspucc.org/)
  [![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-111111?style=for-the-badge&logo=github)](https://pages.github.com/)
  [![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=ffffff)](https://developer.mozilla.org/docs/Web/HTML)
  [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=ffffff)](https://developer.mozilla.org/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)](https://developer.mozilla.org/docs/Web/JavaScript)

  [View the Website](https://mrspucc.org/) · [Report an Issue](https://github.com/MRSPUCC/MRSPUCC/issues) · [Request a Feature](https://github.com/MRSPUCC/MRSPUCC/issues/new)
</div>

---

## About the Project

The MRSP-UCC website is a responsive organization portal for the University of Caloocan City College of Engineering. It presents the society's vision, mission, skills, membership process, projects, officers, events, store, and official contact channels.

The project uses only HTML, CSS, and vanilla JavaScript, making it lightweight, portable, and straightforward to maintain. No package installation or build process is required.

## Live Website

Visit the deployed website at:

**https://mrspucc.org/**

## Features

- Responsive navigation for desktop and mobile devices
- Clean page URLs for dedicated organization sections
- Membership eligibility, application steps, commitments, and FAQ content
- Accessible FAQ controls built with native HTML elements
- Automatic Christmas theme from December through early January
- Optional seasonal theme controls through URL parameters
- Reduced-motion support for users who prefer minimal animation
- Mobile-safe layouts and sticky navigation
- Self-paced robotics courses with searchable, level-filtered course cards
- Course outlines, lesson readers, previous/next navigation, and persistent completion tracking
- Lecture lessons complete when viewed; quizzes require correct answers, and activities are manually self-attested
- Lesson progress saved locally in the visitor's browser
- Monthly calendar for upcoming workshops, build days, meetings, and competitions
- Recurring robotics lab open hours with daily availability and on-duty hosts
- Store catalog for club gear, with an upcoming electronics components category
- External membership application support
- Facebook, Instagram, and email contact links

## Website Sections

| Section | Route | Purpose |
| --- | --- | --- |
| Home | `/` | Organization overview, vision, mission, and areas of expertise |
| Projects | `/projects` | Showcase of member and organization projects |
| Team | `/team` | Officer and organization leadership profiles |
| Calendar | `/calendar` | Monthly events calendar and recurring robotics lab open hours |
| Store | `/store` | Official organization apparel and gear, with electronics components planned |
| Roadmap | `/roadmap` | Robotics courses, modules, lesson guides, and learning progress |
| Join | `/join` | Eligibility, application process, commitments, and FAQs |

## Technology Stack

| Technology | Role |
| --- | --- |
| HTML5 | Semantic page structure and content |
| CSS3 | Responsive layouts, components, themes, and animations |
| Vanilla JavaScript | Path-based section routing, mobile navigation, FAQ interactions, and configuration |
| Google Fonts | Archivo and Hanken Grotesk typography |
| GitHub Pages | Static website hosting |

## Getting Started

### Prerequisites

No build tools or third-party packages are required. You only need a modern web browser.

For local development with live reload, you may optionally use [Visual Studio Code Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).

### Run Locally

Clone the repository:

```bash
git clone https://github.com/MRSPUCC/MRSPUCC.git
cd MRSPUCC
```

Start a local server:

```bash
# Python 3
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

The basic Python server supports the homepage, but it does not serve the GitHub Pages fallback for clean-route refreshes. Direct route visits and refreshes work on GitHub Pages through `404.html`; local testing of that behavior requires a server configured to use the same fallback.

Alternatively, open `index.html` directly in a browser.

## Project Structure

```text
MRSPUCC/
├── assets/
│   ├── css/
│   │   └── styles.css           # Global styles, responsive layouts, and themes
│   ├── images/
│   │   ├── brand/
│   │   │   └── mark.png         # Organization mark
│   │   ├── icons/
│   │   │   ├── favicon-32.png   # 32px favicon
│   │   │   ├── favicon-48.png   # 48px favicon
│   │   │   └── favicon-64.png   # 64px favicon
│   │   └── theme/
│   │       └── santa_sleigh.svg # Seasonal illustration
│   └── js/
│       ├── courses/             # Course-specific roadmap data and lessons
│       │   ├── get-started.js
│       │   ├── cpp-beginners.js
│       │   ├── python-beginners.js
│       │   ├── spike-prime.js   # Retained, not currently loaded
│       │   ├── autocad-beginners.js # Retained, not currently loaded
│       │   └── felta-aisteam.js # Retained, not currently loaded
│       └── script.js            # Routing, rendering, and interactive behavior
├── 404.html                     # GitHub Pages fallback for direct section URLs
├── index.html                   # Page markup, content, navigation, and footer
└── README.md                    # Project documentation
```

## Configuration

### Membership Application

Add the approved application form URL in `script.js`:

```js
var LINKS = { apply: "https://example.com/application" };
```

When the value is empty, the application control remains disabled and the Home and Join pages show that applications are closed. Add the approved form URL when applications are open; the status messages and application button update automatically.

### Organization Content

Update the placeholder content in `index.html` for:

- Project names and descriptions
- Officer names and roles
- Weekly robotics lab hours, location, and on-duty hosts
- Merchandise listings
- Course and lesson content in the matching file under `assets/js/courses/`

Publish member photos and names only with their consent.

Each course is loaded from its own file under `assets/js/courses/`. Keep shared roadmap rendering and progress behavior in `assets/js/script.js`.
Only Get Started, C++ for Beginners, and Python for Beginners are currently loaded in the public roadmap. Other course files remain in the folder for future completion, but are not shown on the site.

### Calendar Events

Upcoming dated events are configured in the `EVENTS` array near the top of `assets/js/script.js`. Add one object per event using a `YYYY-MM-DD` date:

```js
var EVENTS = [
  {
    date: "YYYY-MM-DD",
    title: "Event title",
    time: "Start–end time",
    location: "Event location",
    description: "Short event details."
  }
];
```

The calendar displays organization events and Philippine public holidays for the selected year. Holidays are fetched from the [Nager.Date API](https://date.nager.at/); official national holidays that the API omits or lists incorrectly are maintained in `assets/data/holiday-overrides.json`. Each year maps dates to replacement holiday lists; an empty list removes an API entry for that date. Current overrides follow [Proclamation No. 1006](https://lawphil.net/executive/proc/proc2025/proc_1006_2025.html), [Proclamation No. 1427](https://lawphil.net/executive/proc/proc2026/proc_1427_2026.html), and the later [Eid'l Fitr](https://lawphil.net/executive/proc/proc2026/proc_1189_2026.html) and [Eid'l Adha](https://lawphil.net/executive/proc/proc2026/proc_1264_2026.html) proclamations. The page reports when holiday data cannot be loaded, while organization events remain available. Review the override file when a new national holiday proclamation is published, especially for Eid dates and additional special non-working days.

### Social Links

Official social profiles are configured in the footer of `index.html`:

- Facebook: `https://www.facebook.com/mrspucc`
- Instagram: `https://www.instagram.com/mrspucc`
- Email: `mrspucc@gmail.com`

Update these values if the official organization accounts change.

### Seasonal Theme

The Christmas theme is enabled automatically during December and until January 6.

It can also be controlled manually using the `season` URL parameter:

| Parameter | Result |
| --- | --- |
| `?season=christmas` | Enables the seasonal theme |
| `?season=off` | Disables the seasonal theme |

```text
https://mrspucc.org/?season=christmas
```

## Deployment

The website is designed for static hosting and is currently deployed through GitHub Pages.

The root page is the canonical URL (`https://mrspucc.org/`). Section views use hash routes, so the sitemap lists only the root URL. The sitemap and crawler rules are available at `/sitemap.xml` and `/robots.txt`.

To deploy a new version:

1. Commit the changes to the repository.
2. Push to the `main` branch.
3. GitHub Pages will publish the update according to the repository's Pages configuration.

The same files can also be hosted on Netlify, Vercel, Cloudflare Pages, or an existing web server.

## Accessibility

- Uses semantic navigation, main, section, article, and footer elements
- Includes keyboard-visible focus states
- Uses native `<details>` and `<summary>` elements for FAQ content
- Provides descriptive alternative text and icon labels
- Respects `prefers-reduced-motion`
- Uses a responsive, touch-friendly mobile navigation menu

## Browser Support

The website is intended for current releases of:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Apple Safari

## Contributing

Contributions that improve accessibility, responsiveness, content accuracy, or maintenance are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-change
   ```

3. Commit the changes:

   ```bash
   git commit -m "Add your change"
   ```

4. Push the branch:

   ```bash
   git push origin feature/your-change
   ```

5. Open a pull request with a clear description of the update.

Please test visual and navigation changes at common desktop and mobile viewport sizes before submitting.

## Project Status

The public website is available. The calendar and recurring lab hours are implemented; upcoming event entries are maintained in `assets/js/script.js`. Other content areas may need updates as the organization provides final:

- Officer and member information
- Project records and photographs
- Merchandise listings and additional resource links for roadmap courses
- Active application form URL

## Contact

- **Organization:** Mechatronics and Robotics Society of the Philippines – University of Caloocan City
- **Campus:** College of Engineering, Bagong Silang Campus
- **Email:** [mrspucc@gmail.com](mailto:mrspucc@gmail.com)
- **Facebook:** [facebook.com/mrspucc](https://www.facebook.com/mrspucc)
- **Instagram:** [instagram.com/mrspucc](https://www.instagram.com/mrspucc)
- **Repository:** [github.com/MRSPUCC/MRSPUCC](https://github.com/MRSPUCC/MRSPUCC)

## License

A software license has not yet been specified. The repository owner should add an appropriate `LICENSE` file before granting permission for reuse or redistribution.
