# PixelBloom Studio

A little digital flower studio built with pixel art, creativity, and a love for flowers.

PixelBloom Studio is a bouquet-making web application featuring original pixel-art flower sprites. It lets you build bouquets from scratch, arrange flowers, experiment with wrapping paper and ribbons, and add little details to make every creation your own.

Whether it's a bouquet for someone special, a particular moment, or simply one you want to make for yourself, PixelBloom gives you a space to create something beautiful.

## Features

- **Flower Market:** Browse flowers organized into categories with search functionality.
- **Bouquet Builder:** Freely arrange flowers on an interactive canvas.
- **Flower Customization:** Select, drag, duplicate, remove, rotate, and scale individual flowers.
- **Wrapping & Ribbon Customization:** Experiment with wrapping paper, ribbon colours, and bow styles.
- **Decorations:** Add sparkles, hearts, stars, foliage, and other decorative elements.
- **Surprise Me:** Generate bouquets based on different moods.
- **Saved Bouquets:** Save and revisit your creations using local storage.
- **PNG Export:** Export finished bouquets as image files.
- **Undo & Redo:** Easily revert or restore changes while designing.
- **Responsive Interface:** Designed to adapt to different screen sizes.

## Tech Stack

- React
- Vite
- CSS
- JavaScript / TypeScript
- HTML Canvas
- Local Storage

## Run Locally

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## Project Structure

```text
PixelBloom/
├── pixelbloom/
│   └── flowers.py
│
└── frontend/
    ├── public/
    │   └── sprites/
    │       └── Flower sprite assets
    │
    ├── src/
    │   └── Application source code
    │
    ├── package.json
    └── ...
```

## Flower Engine

The original Python flower engine is retained in `pixelbloom/flowers.py`.

Generated sprite assets used by the web application are located in `frontend/public/sprites/`.

## How It Works

1. Explore the Flower Market and choose your flowers.
2. Arrange them on the bouquet canvas.
3. Customize the wrapping, ribbons, and bows.
4. Add decorations and refine your arrangement.
5. Save your creation or export it as a PNG.

## About

PixelBloom Studio is a personal creative project by **Anushka Rakesh**, inspired by flowers, pixel art, and the joy of bringing little ideas to life.

What started as an idea to make something cute and creative turned into a tiny virtual flower studio, where bouquets can be endlessly rearranged, colours can be mixed, and flowers never wilt.

Made by Anushka Rakesh.
