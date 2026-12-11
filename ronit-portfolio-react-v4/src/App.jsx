import { useEffect } from 'react';
import './portfolio/portfolio.css';
import bodyHtml from './portfolio/portfolio-body.html?raw';
import script1 from './portfolio/script-1.js?raw';
import script2 from './portfolio/script-2.js?raw';
import script3 from './portfolio/script-3.js?raw';
import { DRIVE, driveUrl } from './drive-media.js';

// Markup, CSS and scripts are the uploaded Ronit_Patidar.html, unchanged.
// Videos that are mapped to Drive play through Drive's embedded player, because
// Drive's direct download link does not play inside a <video> element.
// Videos that are not mapped yet keep their local <video> element.
const withVideos = bodyHtml.replace(
  /<video([^>]*?)src="(\/media\/videos\/[^"]+)"([^>]*)><\/video>/g,
  (match, before, path, after) => {
    const id = DRIVE[path];
    if (!id) return match;
    const label = (before + after).match(/aria-label="([^"]*)"/);
    const title = label ? label[1] : 'Video';
    return `<iframe class="clip" src="https://drive.google.com/file/d/${id}/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" style="border:0" title="${title}" aria-label="${title}"></iframe>`;
  }
);
const html = withVideos.replace(/\/media\/[^"'\s)]+/g, (p) => driveUrl(p));

export default function App() {
  useEffect(() => {
    [script1, script2, script3].forEach((code) => new Function(code)());
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
