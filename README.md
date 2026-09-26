# CyNetX website

A Vue 3 and Vite static website with Tailwind CSS v4, shadcn-vue, and Lucide icons. The home, About, Solutions, Products, Projects, and Contact pages follow the supplied Figma screenshots and share a header and footer; the black margins in the first screenshot are not part of the site.

## Requirements

- Node.js 22.22.2+ or 24.15.0+
- npm 10+

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` for TypeScript validation and a production build. The static output is in `dist/`, with HTML entries for Home, About, Solutions, Products, Projects, and Contact. Use `npm run preview` to inspect them locally at `/`, `/about/`, `/solutions/`, `/products/`, `/projects/`, and `/contact/`.

The build runs validation and bundling sequentially. `scripts/build.mjs` limits native bundler workers on memory-constrained Windows machines; set `RAYON_NUM_THREADS` in your environment to override it.

## Project structure

```text
src/
  assets/main.css          Tailwind import and shadcn-vue theme tokens
  components/ui/           shadcn-vue primitives owned by this project
  components/site/         Shared header and footer
  components/sections/     Home page sections
  components/about/        About page sections
  components/solutions/    Solutions page sections
  components/products/     Products page sections
  components/projects/     Projects page sections
  components/contact/      Contact page sections
  config/site.ts           Site name, navigation, contact details and image path
  lib/utils.ts             Shared class name helper
  App.vue                  Home page composition
  AboutApp.vue             About page composition
  SolutionsApp.vue         Solutions page composition
  ProductsApp.vue          Products page composition
  ProjectsApp.vue          Projects page composition
  ContactApp.vue           Contact page composition
  main.ts, about.ts,
  solutions.ts, products.ts,
  projects.ts, contact.ts  Page entry points
about/index.html           About page HTML entry
solutions/index.html       Solutions page HTML entry
products/index.html        Products page HTML entry
projects/index.html        Projects page HTML entry
contact/index.html         Contact page HTML entry
scripts/build.mjs          Production bundler entry point
```

Confirm the phone number, general and departmental email addresses, portal URL, Yangon office address, consultation hours, and response SLA copied from the designs before publishing. The shared contact details are in `src/config/site.ts`. When the home page About photo is available, put it under `public/images/` and set `aboutImage.src` to its public path (for example, `/images/about-team.jpg`); the placeholder will automatically become an image. Add the Products page server and network switch images under `public/images/` and set `productImages.serversStorage.src` and `productImages.networking.src` in the same config file to replace their placeholders. The generated facility, security appliance, VoIP phone, and Projects field-installation and call-center photos at `public/images/` are illustrative and can be replaced through `site.facilityImage`, the corresponding `site.productImages` entries, and the corresponding `site.projectImages` entries when real photos are provided. Set `site.projectImages.campus.src` and `site.projectImages.hospital.src` after adding those project photos to `public/images/` to replace the sector placeholders. The Products and Contact inquiry forms compose messages in the visitor's email app; they do not submit to a server. The solution card footer labels and product tier labels are visual placeholders for future detail pages. The telemetry and provisioning panels are visual recreations of the references, not live monitoring or inventory data. Verify the Experience and Projects sections' project claims and metrics, the Products sections' partner names, hardware and provisioning claims, the Technology Partners section's relationships and onboarding status, the Industries section's client claims, the About page's verified specifications, telemetry metrics and journey claims, the Solutions page's telemetry metrics, standards, cybersecurity and healthcare claims, and the footer's certification and security claims before publishing. Adjust theme tokens in `src/assets/main.css` as the design system develops.

Add more shadcn-vue components with `npx shadcn-vue@latest add <component>`. Configuration is in `components.json`; components are generated into `src/components/ui/` and can be edited locally.
