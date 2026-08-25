# Minn Khant Thu — Signal City

An immersive portfolio presented as a guided, explorable systems city. The 3D world is a visual navigation layer; the same professional content is available as semantic HTML at `/resume`.

## Stack

- TanStack Start and React
- Tailwind CSS and shadcn/ui primitives
- Three.js through React Three Fiber and Drei
- GSAP for client-only interface choreography
- Cloudflare Workers via Sites

## Local development

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run build
npm run preview
```

The portfolio supports guided arrow/swipe navigation, an optional desktop walk or touch-orbit mode, reduced motion, WebGL fallback, and a screen-reader-friendly resume route.
