/* Timecode counter for the hero */
(function(){
  const t=document.getElementById('tc'); if(!t) return;
  const start=performance.now();
  const p=n=>String(n).padStart(2,'0');
  function tick(now){
    const s=(now-start)/1000;
    t.textContent=`${p(Math.floor(s/3600))}:${p(Math.floor(s%3600/60))}:${p(Math.floor(s%60))}:${p(Math.floor((s%1)*24))}`;
    requestAnimationFrame(tick);
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(tick);
})();
