# Ronit Patidar portfolio (React, same as Ronit_Patidar.html)

Install and run:

    npm install
    npm run dev

Media is not in this code folder (it is too large for GitHub). Copy the folder
`ronit-portfolio-media` into `public/` so that it becomes `public/media/`:

    public/media/posts/        post-01.jpg ... post-10.jpg
    public/media/videos/       7 mp4 files
    public/media/datasheets/   7 pdf files
    public/media/brochures/    14 jpg files (FiberPulse, NIVTRIX AIOps OS, Enterprise, Platform)

Files:
- index.html: head from the original file, plus the React mount point.
- src/portfolio/portfolio.css: original <style> block.
- src/portfolio/portfolio-body.html: original page markup (media paths updated).
- src/portfolio/script-1.js, script-2.js, script-3.js: original scripts.
- src/App.jsx: renders the markup and runs the scripts once.
