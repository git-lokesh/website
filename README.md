# lokesh.website

Personal portfolio site built with plain HTML, CSS, and vanilla JavaScript.

Live site: https://git-lokesh.github.io/website/

## Project Structure

```text
website/
├── index.html          Page layout and static Hero / About copy
├── data.js             Portfolio data (experience, projects, contacts)
├── favicon.svg         Browser tab icon (light and dark theme aware)
├── fonts/              Self-hosted JetBrainsMono Nerd Font Mono files
├── styles/
│   └── styles.css      Stylesheet with light/dark tokens and responsive rules
├── scripts/
│   └── main.js         Renders dynamic sections from data.js
└── README.md
```

## Updating Content

- **Experience, Projects, Contacts**: Edit the arrays inside `data.js`. When `experience` is empty (`[]`), both the Experience section and its navigation link stay hidden automatically.
- **Hero & About Text**: Edit directly in `index.html`.
- **Colors & Layout**: Edit the CSS custom properties at the top of `styles/styles.css`.
