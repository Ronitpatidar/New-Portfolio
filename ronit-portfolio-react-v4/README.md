# Ronit Patidar portfolio (React, v3)

Run: npm install && npm run dev

Media now loads from Google Drive for the 25 files listed in src/drive-media.js.
Drive files must be shared as "Anyone with the link".

Still to map (13 files, currently fall back to /media/...):
- posts: post-03, post-04, post-05
- videos: inventory-asset-management-v1, trouble-ticketing, n1-product-showcase
- datasheets: crm, finos
- brochures: aiops-os-page-2, enterprise-first-page, platform-page-1, platform-page-6, platform-page-7

Mapped videos play through Drive's embedded player (Drive must be shared as "Anyone with the link").
playback, host the mp4 files on a CDN (for example Vercel Blob) instead.
