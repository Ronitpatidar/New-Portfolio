import { useEffect } from 'react';
import './portfolio/portfolio.css';
import bodyHtml from './portfolio/portfolio-body.html?raw';
import script1 from './portfolio/script-1.js?raw';
import script2 from './portfolio/script-2.js?raw';
import script3 from './portfolio/script-3.js?raw';

// The page markup, CSS and scripts are the uploaded Ronit_Patidar.html, unchanged.
// Only the media paths were moved from the old asset links to /media/... files.
export default function App() {
  useEffect(() => {
    [script1, script2, script3].forEach((code) => new Function(code)());
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
}
