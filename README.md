# Karri Pujitha Portfolio

This portfolio project is a Vite + React application with a local gallery, resume download, and contact section. It is already built and ready for deployment.

## What has been completed

- Local gallery placeholders added in `client/public/images/`
- Gallery data configured in `client/src/data/portfolio.ts`
- Resume download support added in the hero and contact sections
- Resume placeholder file added at `client/public/resume.pdf`
- Phone number and email contact cards added
- Build output generated in `dist/public/`
- Project successfully built with `npm run build`

## Local files included

- `client/public/images/gallery-1.svg`
- `client/public/images/gallery-2.svg`
- `client/public/images/gallery-3.svg`
- `client/public/images/gallery-4.svg`
- `client/public/images/gallery-5.svg`
- `client/public/images/gallery-6.svg`
- `client/public/images/gallery-7.svg`
- `client/public/resume.pdf`

## How to run

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
2. Build the project:
   ```bash
   npm run build
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

If the app starts with port 3000 busy, it will switch to the next available port.

## How to customize

### Replace gallery photos

1. Add your actual images to `client/public/images/`.
2. Update the paths in `client/src/data/portfolio.ts` under `galleryData`.

Example:
```ts
{
  id: "gallery-8",
  imageUrl: "/images/my-photo.jpg",
  caption: "My event photo",
  category: "Project Expo",
  date: "2026",
}
```

### Replace resume

- Replace `client/public/resume.pdf` with your own resume file.
- Or update `personalInfo.resumeUrl` in `client/src/data/portfolio.ts` to point to a different file.

## Notes

- The project currently logs warnings about missing analytics environment variables in `index.html` (`%VITE_ANALYTICS_ENDPOINT%`, `%VITE_ANALYTICS_WEBSITE_ID%`), but the build succeeds.
- The portfolio is ready for deployment after replacing the placeholder gallery images and resume file.
