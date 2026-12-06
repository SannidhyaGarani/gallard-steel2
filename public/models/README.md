# 3D Model Asset Slots

Place production `.glb` / `.gltf` (Draco-compressed) 3D models at these paths to override the procedural Three.js engineering assemblies:

- `/public/models/hero-component.glb` — Hero section primary traction/industrial engineering assembly
- `/public/models/railway-component.glb` — Railway engineering showcase assembly
- `/public/models/industrial-component.glb` — Industrial & blueprint reveal assembly
- `/public/models/product-boss.glb` — Boss component
- `/public/models/product-control-arm.glb` — Control Arm component
- `/public/models/product-gear-case.glb` — Gear Cases component

All scenes automatically render high-detail procedural brushed-titanium Three.js components when `.glb` files are not present, and support dropping in real `.glb` assets via `src/config/siteContent.ts` and `src/data/products.ts`.
