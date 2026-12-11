// Media served from Google Drive (files shared as "Anyone with the link").
// Keys are the local paths used in portfolio-body.html. Only files that are
// mapped here use Drive. Any path not listed keeps the local /media file.
// Each Drive file name equals the asset id the original page used.
export const DRIVE = {
  '/media/posts/post-01.jpg': '1XjCv3FyqaesK6QTYpuYkWPa1lNE1C1Tc',
  '/media/posts/post-02.jpg': '1XjQUtHwrgLJhVHIbwlG4E0nmPEAsijwh',
  '/media/posts/post-06.jpg': '1xfAzXG-Dzh4WLdgcXR0fbBjXSMdnoeJp',
  '/media/posts/post-07.jpg': '1W2vv1bSDHqQeyGMKZvHfKjFgizqi99dd',
  '/media/posts/post-08.jpg': '15Pi9du1Q6Z1KRoZcVg9E9QEykXR2eHsy',
  '/media/posts/post-09.jpg': '1onji_Cwbqiag3VxUGAOd93z6-Yy0BrCG',
  '/media/posts/post-10.jpg': '1mUSl3S_gzLPYOFwiRXDbluUt1DuyS44r',
  '/media/videos/commos.mp4': '15eqjzU7Fy2mtIyRYz24g0R97m64p4X97',
  '/media/videos/care-os.mp4': '1eaRnuZhYQDexloVIss3pkA1Lc0eNqUkJ',
  '/media/videos/inventory-asset-management-v4.mp4': '1zZJUlnwaUJUkIETOnFlxQhEdg8ItQRUH',
  '/media/videos/sales-os.mp4': '1r7wwVqku7Jwvl0e09ExYiBbQev38DJhi',
  '/media/datasheets/nivtrix-aaa.pdf': '167w_jrThg5MlJ34q2zC5XO6qQF_CiBpX',
  '/media/datasheets/nivtrix-billos.pdf': '1Xs0VL7pPa2LQae2EA_OLHjsfVt79r07w',
  '/media/datasheets/nivtrix-commos.pdf': '1ZMNNlPcWEtnXcSh61Dd_hodUf04UgtYo',
  '/media/datasheets/nivtrix-pcrf.pdf': '141fIZYzjKQQqr7NM9uGUUfaG9Tz4cu8j',
  '/media/datasheets/nivtrix-wifi-os.pdf': '13kMOpDa__SmcBOzBwvUXjXZwU3xPnkyo',
  '/media/brochures/fiberpulse-page-1.jpg': '1qBIBpKFCtPiPXRCpDY4xzWbdMriVOVxN',
  '/media/brochures/fiberpulse-page-2.jpg': '1lFkdM2S6odKwW4rnzYg2S2zT-zKwYwi2',
  '/media/brochures/aiops-os-page-1.jpg': '1u4hT3nNlSrON2j70sPgIxVHJOxVT4uSs',
  '/media/brochures/platform-page-2.jpg': '1YM22E-J1oJSY9AvOGErDLuKNi-UXVVsU',
  '/media/brochures/platform-page-3.jpg': '1ZiWwiK1LEwbWCROeHyc7cr4B_ZF--Jht',
  '/media/brochures/platform-page-4.jpg': '1c0uwhF0_77M0J45WZxS3GZLx0GMkci9O',
  '/media/brochures/platform-page-5.jpg': '1s7z_aLa6nicIlX8V0k9naQPqncKmtxXN',
  '/media/brochures/platform-page-8.jpg': '1u52CBgfyHp6_h-VIMXMXbkXIPRN5r4OD',
  '/media/brochures/enterprise-last-page.jpg': '1PNn9oMC5-ZBKdkvH9cXoUMNcf9p9DAo_',
};

// Images use Drive's thumbnail endpoint, videos use the direct download endpoint,
// PDFs open in Drive's viewer.
export function driveUrl(localPath) {
  const id = DRIVE[localPath];
  if (!id) return localPath;
  if (localPath.endsWith('.jpg')) return `https://drive.google.com/thumbnail?id=${id}&sz=w2000`;
  if (localPath.endsWith('.mp4')) return `https://drive.google.com/uc?export=download&id=${id}`;
  return `https://drive.google.com/file/d/${id}/view`;
}
