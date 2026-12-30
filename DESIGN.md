# Portfolio rebuild: "Developer Simulator"

## Goal
Rebuild this portfolio in Next.js. The home page is an interactive low-poly developer room, like a small simulation game, with dedicated project pages. Recruiters must understand who I am within 5 seconds, even without 3D.

## Owner
Rhesa Davinanto, full-stack software engineer, Indonesia.
Skills: TypeScript, React, Next.js, Node.js, Express, PostgreSQL.
Projects: UnduhAset, Dgtechpremium, OshiStream.

## Stack
Next.js App Router, TypeScript strict, Tailwind, three, @react-three/fiber. Use compatible versions (R3F 9 needs React 19). Ask before adding libraries. Deploy on Vercel with Bun for dependency management.

## Routes
- / : the simulator
- /projects : all projects as large cards with screenshots. No 3D
- /projects/[slug] : case study (problem, my role, stack, screenshots, challenges, result, links). No 3D, statically generated
- Redirect /projects/4, /5, /6 to the new slugs
- Redirect /about to /?panel=about and /contact to /?panel=contact
- Header on project pages: Home, Projects, Experience, About, Contact

## Home behavior
- No page scroll. Full-screen room with an HTML HUD on top
- Start screen: name, role, "Start", "Skip to projects", "Download CV"
- Click or tap the floor: the character (capsule body, sphere head) walks there, going around furniture using a few fixed waypoints. No physics engine
- Objects show a label on hover (always visible on touch). Click: character walks there, camera zooms in, panel opens
- PC: fake desktop, one icon per project, each opens a window linking to its case study
- Board: experience as a quest log
- Bookshelf: short about story and skills as an inventory
- Phone: email, LinkedIn, GitHub
- HUD: menu listing all four (keyboard accessible), progress "x/4 discovered", CV link
- Close panels with Esc or a close button; camera returns to the room view

## Design tokens (use only these for UI)
- Background #0B0E17, surface #151A28, border #262D40
- Text #E8EAF2, muted #9AA3B8
- Accent #FFB454. Screen light #5B8CFF (3D only)
- Fonts via next/font: Space Grotesk (headings), Inter (body), JetBrains Mono (labels)
- Spacing in multiples of 8px, radius 12px
- Panels: desktop max 640px wide; mobile bottom sheet, max 80% height, scrollable

## 3D room (meters, y is up)
- Floor 8x8 at origin. Walls only at back (z=-4) and left (x=-4), height 4
- Desk [0, 0.8, -3.2], size 2.8x0.1x1.2
- Monitor [0, 1.5, -3.5]
- Lamp [-1.1, 1.3, -3.3], warm light
- Phone [1.0, 0.87, -2.9]
- Chair [0, 0.6, -2.1]
- Board on left wall [-3.9, 2.2, -1]
- Bookshelf [-3.6, 1.2, 1.8]
- Character starts at [1, 0, 1]
- Flat shading, matte materials, max 12 colors. No post-processing

## Camera
Orthographic, position = target + [10, 8, 10]. Never rotates; only target and zoom change. Overview target [0,1,0], whole room visible at any screen size. Object zoom 2.2x to 3x.

## Rules
- All text is HTML, present in the server-rendered page. Never text only inside the canvas
- Load the canvas with next/dynamic ssr:false from a client component
- No React state updates every frame; use refs
- dpr [1, 1.5], minimal shadows
- Without WebGL: static image plus the same menu and panels
- prefers-reduced-motion: no walking or zoom, panels open directly
- Primitive shapes first; each object is its own component, swappable for .glb
- Project data lives in one typed file
- Never invent content, numbers, or links. Write TODO
- Avoid: purple gradients, glassmorphism, particles, custom cursor, OrbitControls

## Phases (stop after each and wait for approval)
1. Read the repo, propose a plan
2. HTML: all panels, project pages, redirects. No 3D
3. Static room with overview camera
4. PC interaction only: click, walk, zoom, panel
5. Other interactions, start screen, progress
6. Mobile, performance, accessibility

After each phase run typecheck and build, fix errors, and list what to check visually.
