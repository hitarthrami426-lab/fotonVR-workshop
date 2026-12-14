# fotonVR VR Workshop — Immersive 3D School Presentation Website

An interactive, static 3D web experience for **fotonVR** (*Kachhua Solutions Pvt. Ltd.*), built for presenting fotonVR school workshops and VR Labs to school principals, owners, coordinators, and teachers.

## Key Features
- **3D Meta Quest 3S Scroll Entrance**: Interactive Three.js + GSAP `ScrollTrigger` sequence that floats a curved Meta Quest 3S with Touch Plus controllers, zooms into its optical Fresnel lenses, and transitions into a 3D virtual learning world.
- **Real Workshop Media & Gallery**: School workshop photography and 7 real school workshop videos (lazy-loaded with custom modal player & full-screen lightbox).
- **Curriculum & Leadership Showcase**: Interactive 8-subject module explorer (`SubjectPreviewModal`), official `fotonVR` 5–20 device VR Kit options, verified school impact metrics, and partner school testimonials.
- **Presentation Mode & Clicker Support**: Dedicated projector-friendly Presentation Mode with `ArrowUp` / `ArrowDown` / `PageUp` / `PageDown` section stepping.
- **Static School Connect & Projector QR**: 1-tap WhatsApp / Call / Email handoff plus a dynamically generated scannable WhatsApp QR code.

## Local Setup
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Large Media Note
`public/assets/videos/experience/vr-workshop-highlights.mp4` (~125.7 MB) exceeds GitHub's 100 MB per-file Git limit and is excluded in `.gitignore`. Download it from this repository's **Releases (`v1.0-media`)** and place it at `public/assets/videos/experience/vr-workshop-highlights.mp4` if cloning fresh.

## Official Brand & Logo Slot
Place the official `fotonVR` logo at `public/assets/logo/fotonvr-logo.png` and set `logoUploaded: true` in `src/data/workshopData.ts`.
