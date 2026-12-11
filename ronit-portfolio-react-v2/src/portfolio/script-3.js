/* Brochure: 3D tilt that follows the pointer */
(function(){
  const frame=document.querySelector('.bro-frame'), book=document.querySelector('.bro-book');
  if(!frame||!book||matchMedia('(hover:none)').matches) return;
  frame.addEventListener('pointermove',e=>{
    const r=frame.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    book.style.setProperty('--ry',(x*22)+'deg');
    book.style.setProperty('--rx',(-y*16)+'deg');
  });
  frame.addEventListener('pointerleave',()=>{
    book.style.setProperty('--ry','0deg');
    book.style.setProperty('--rx','0deg');
  });
})();
