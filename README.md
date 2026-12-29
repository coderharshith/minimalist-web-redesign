# Minimalist skin care storefront

A React and Vite storefront with a pointer-driven paper reveal and a scroll-linked product routine. The source is JavaScript with JSX, CSS and one GLSL shader. The production build serves static files and needs no application server or API keys.

## Run locally

Use Node 22.12 or newer with npm. This project was tested with Node 24.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Use an HTTP server for both development and the production build. Directly opening the source HTML bypasses the tool that resolves modules and assets.

| Command | Purpose |
| --- | --- |
| `npm run check` | Run ESLint and the Node tests, then create a production build |
| `npm run format` | Format components, styles, tests and configuration |
| `npm run build` | Bundle the application in `dist/` |
| `npm run preview` | Serve the most recent build locally |

Deploy the contents of `dist/` to a static host. Asset URLs are relative. Sections use URL fragments so deep links do not require routing rules.

## Change the site

- Start with [App.jsx](src/App.jsx) for the layout and drawer state. [Components](src/components/) contain the hero, header, product steps, skin study, menu and footer.
- Edit [products.js](src/data/products.js) to reorder steps, update prices, add search terms or change a product variant. Each entry needs a unique ID, a product photo and a skin image. Put WebP files in [assets](src/assets/) and use their names without extensions. The controls and travel distance adapt to the list length.
- Edit [navigation.js](src/data/navigation.js) for category destinations. Store links, search submissions, account, order tracking and checkout use the official Minimalist site. Prices and available variants are a snapshot. Check them against the store before publishing.
- The original transparent PNG is kept in [hero.png](src/assets/hero.png). The skin images are illustrative. Keep that disclosure when replacing the images. The typefaces are bundled locally through Fontsource.

## Motion and performance

[useStory.js](src/motion/useStory.js) connects a GSAP ScrollTrigger timeline to native scrolling. CSS keeps the stage in view. GSAP interpolates the headline and routine transforms, while React updates on changes of section or interaction state. The previous and next controls use ScrollToPlugin and support the arrow keys.

[storyMath.js](src/motion/storyMath.js) holds scroll distances measured in viewport heights. The scrub setting is in seconds. The hover fade and depth are in [hero.css](src/styles/hero.css). The product canvas sits above the headline. The text returns after a short delay when the pointer enters transparent space.

[brush.js](src/motion/brush.js) samples alpha on a small copy of the PNG, collects a bounded stroke and requests animation frames while the trail fades. The Three.js [renderer](src/motion/brushRenderer.js) draws only the affected rectangle with [paper.frag](src/motion/paper.frag). The shader and core are loaded separately. Browsers without WebGL 2 use a CSS mask. The renderer does not run a permanent animation loop.

## Checks before publishing

1. Test the original brush at the center and near transparent edges. Move off a product and scroll while the title is returning.
2. Check all four chapters in both directions, including the arrows and a direct link such as `#hydrate`.
3. Brush, tap or keyboard-activate the skin illustration. The second activation restores the original.
4. Try search with “vitamin c” or “pimple”, the category menu and the footer links.
5. Check a phone, a desktop and the reduced-motion preference. Short windows and reduced motion display a normal list with no pinned timeline.
