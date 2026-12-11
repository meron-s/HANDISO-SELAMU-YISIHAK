# Technology Stack — Static Portfolio Website

## Project overview

Build a fully static personal portfolio website for **Handiso Selamu Yisihak**.

The website will present his professional biography, engineering career, research, achievements, certificates, media appearances, and professional photographs.

**Important:** This is a static website. It does not require a backend, database, authentication system, admin dashboard, or server-side application.

All website content is managed through project files and updated by editing the source code before redeployment.

## 1. Frontend stack

| Technology              | Purpose                                     |
| ----------------------- | ------------------------------------------- |
| React                   | Build reusable interface components         |
| TypeScript              | Add type safety and maintainable code       |
| Vite                    | Development server and production build     |
| Tailwind CSS            | Responsive styling and design system        |
| React Router (optional) | Use only if separate page routes are needed |
| Lucide React            | Consistent interface icons                  |

Use compatible, stable versions of these dependencies at implementation time. Keep the dependency list small and avoid unnecessary libraries.

## 2. Content management — static files

Store website content locally in the project. Do not connect a database.

Recommended structure:

```text
src/
  components/
  sections/
  pages/
  data/
    profile.ts
    experience.ts
    expertise.ts
    achievements.ts
    publications.ts
    media.ts
    gallery.ts
  types/
  styles/
  App.tsx
  main.tsx

public/
  assets/
    handiso/
      profile/
      teaching-engineering/
      conferences-events/
      media-interviews/
      awards-achievements/
      international-collaboration/
      certificates-credentials/
      research-publications/
  documents/
    approved-cv.pdf
```

Use TypeScript or JSON data files for repeatable content such as gallery entries, career roles, publications, and achievements.

## 3. Images and documents

- Use the client's real, approved photographs and original certificates.
- Keep the organized category folders under `public/assets/handiso/`.
- Optimize photographs as WebP or AVIF where practical.
- Keep original certificate documents intact and provide a readable enlarged view.
- Use descriptive filenames and meaningful alt text.
- Preserve image proportions; do not stretch or distort photographs.
- Lazy-load gallery images that are below the first screen.
- Do not generate or fabricate portraits, awards, certificates, or event photographs.
- Do not publish private identification numbers, certificate IDs, addresses, or other unnecessary personal information.

## 5. Website features supported by a static build

The static website can include:

- Responsive navigation and mobile menu.
- Hero and biography sections.
- Experience and expertise sections.
- Research and publication listings with external links.
- Achievement and certificate gallery.
- Filterable professional photo gallery.
- Accessible image and certificate lightbox.
- Media appearances with links to original sources.
- Downloadable approved CV.
- Contact links such as approved email, LinkedIn, and other verified professional profiles.

A static contact section should use a `mailto:` link or a link to an already-approved external contact service. A form that securely stores or sends messages requires a separate service; do not pretend a frontend-only form submits messages.

## 6. Security and privacy for a static website

A static website has no private application server or database, but it still needs careful handling:

- Never put passwords, API secrets, private keys, or service-account files in the project.
- Remember that everything placed in the public website bundle or `public/` folder can be downloaded by visitors.
- Do not place private originals, confidential documents, or unredacted certificates in public asset folders.
- Publish only client-approved content and photographs.
- Obtain permission before publishing identifiable people in group photographs.
- Do not include private contact details unless the client explicitly approves public display.
- Keep dependencies updated and remove packages that are not used.
- Use HTTPS through the hosting provider.
- Add appropriate security headers through the hosting configuration where supported.
- Keep a private backup of original photographs and documents.

## 7. Code quality requirements

- Use reusable React components.
- Keep content data separate from visual components.
- Use clear TypeScript types.
- Use semantic HTML and accessible controls.
- Provide keyboard navigation and visible focus states.
- Respect reduced-motion preferences.
- Ensure sufficient text and background contrast.
- Test small mobile screens, tablets, laptops, and large desktop screens.
- Optimize images and prevent layout shifts.
- Remove unused components, dependencies, and demo content.
- Run the production build and fix all warnings or errors that affect release.

## Final instruction

Build a fast, secure, accessible, responsive, fully static React portfolio. Manage all biography text, career information, achievements, publications, gallery metadata, and image references through local project files. Do not introduce a backend or database.
