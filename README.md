# Atelier Aurum

A luxury interior-architecture website with scroll-driven animation and in-browser machine learning. Built with plain HTML, CSS and JavaScript.

**Live demo:** https://atelier-aurum.vercel.app/ai-studio.html

## Features

| Area | What it does |
|---|---|
| Blueprint hero | An SVG floor plan draws itself line by line. Hover a room to see its size and materials. |
| Scroll-built house | Scrolling builds a house in five stages: foundation, structure, walls and roof, interiors, lighting. |
| Time-of-day lighting | A slider moves the sun across the window. Sky, light beam, shadows and lamp glow change from dawn to night. |
| Before / after | A comparison slider with swappable floor, wall and upholstery finishes. |
| Projects gallery | A sideways-scrolling portfolio. Each project opens in a modal with its own light control. |
| Measuring cursor | A crosshair cursor that shows live dimensions over rooms. |
| AI Studio | Palette extractor, furniture detector, style matcher and budget estimator. |
| Contact form | Serverless enquiries through Web3Forms. Quotes from the estimator prefill the form. |

## AI Studio

Everything runs in the browser. Uploaded photos never leave the visitor's device.

- **Palette extractor:** k-means clustering on a downsampled image.
- **Furniture detector:** COCO-SSD on TensorFlow.js, with boxes drawn over the photo.
- **Style matcher:** scores five styles from brightness, saturation, warmth and contrast. It is a colour-based estimate, not a trained image classifier.
- **Budget estimator:** a small linear regression fitted in the browser on synthetic data. Treat its output as an indicative range only.

## Tech stack

HTML5, CSS3, JavaScript (ES6), Bootstrap 5.3, GSAP with ScrollTrigger, Lenis smooth scroll, TensorFlow.js, COCO-SSD, Web3Forms.

## Project structure

```
atelier-aurum/
├── index.html
├── projects.html
├── ai-studio.html
├── contact.html
├── css/style.css
├── js/        main.js, room.js, projects.js, ai-studio.js
└── vendor/    Bootstrap, GSAP, Lenis, TensorFlow.js (local copies)
```

## Run locally

1. Clone the repo: `git clone https://github.com/DeepikaaSenthil07/atelier-aurum.git`
2. Open the folder in VS Code.
3. Start it with the Live Server extension, or any static server.

## Contact form setup

Get a free key at [web3forms.com](https://web3forms.com) and paste it into the `ACCESS_KEY` constant at the top of the script in `contact.html`.

## Deployment

The site is fully static. It deploys unchanged to Vercel (framework preset "Other"), Render (Static Site, publish directory `.`) or GitHub Pages.

## Accessibility and responsiveness

- Layout adapts from desktop to phone.
- Animations are reduced or skipped when `prefers-reduced-motion` is set.
- The custom cursor is disabled on touch devices.

## Known limitations

- Rooms are illustrated SVG scenes, not photographs.
- The ML tools run in the browser, so the detector needs a one-time model download on first use.

## Author

Built by [Deepikaa Senthil](https://github.com/DeepikaaSenthil07).
