/* Split the name into letters */
let idx = 0;
document.querySelectorAll('.name .row').forEach(row=>{
  [...row.dataset.text].forEach(ch=>{
    const s=document.createElement('span');
    s.className='ch'; s.textContent=ch;
    s.style.setProperty('--i', idx++);
    row.appendChild(s);
  });
});

/* Hero: letters react to the pointer */
const hero=document.querySelector('.hero');
const letters=[...document.querySelectorAll('.ch')];
let rects=[];
const measure=()=>{rects=letters.map(el=>{const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})};
window.addEventListener('resize',measure);
window.addEventListener('load',measure);
hero.addEventListener('pointermove',e=>{
  letters.forEach((el,k)=>{
    const p=rects[k]; if(!p) return;
    const d=Math.hypot(e.clientX-p.x,e.clientY-p.y);
    const f=1-Math.min(d/240,1);
    el.style.transform=`translateY(${-8*f}%) scale(${1+0.06*f})`;
  });
});
hero.addEventListener('pointerleave',()=>letters.forEach(el=>{el.style.transform='';}));

/* Scroll reveal */
const io=new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} });
},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* Work hover preview follows the cursor */
const MOCK={
  c1:t=>`<div class="m"><div class="bro"><div class="pane p1"></div><div class="pane p2"><b></b><b></b><b></b></div><div class="pane p3"></div></div><h5>${t}</h5></div>`,
  c2:t=>`<div class="m"><div class="vid"><div class="scan"></div><div class="playbtn"></div></div><div class="track"><div class="fill"></div></div><h5>${t}</h5></div>`,
  c3:t=>`<div class="m"><div class="hd"><i></i><span></span></div><div class="img"></div><div class="ln"></div><div class="ln s"></div><h5>${t}</h5></div>`,
  c4:t=>`<div class="m"><div class="orb"></div><div class="sq"></div><h5>${t}</h5></div>`
};
const pv=document.getElementById('pv'), prev=document.getElementById('preview');
document.querySelectorAll('.index a[data-art]').forEach(a=>{
  a.addEventListener('pointerenter',()=>{pv.className='p'; pv.innerHTML=MOCK[a.dataset.art](a.firstChild.textContent.trim()); prev.classList.add('on')});
  a.addEventListener('pointerleave',()=>prev.classList.remove('on'));
  a.addEventListener('click',e=>e.preventDefault());
});
window.addEventListener('pointermove',e=>{
  prev.style.transform=`translate(${e.clientX+24}px,${e.clientY-110}px)`;
});

/* (architecture section removed) */
/*
const ACC=[['Wi-Fi / Hotspot','Access portal for hotspots, campuses and public Wi-Fi, with captive portal integration.'],['Broadband (BRAS / BNG)','Authenticated and managed PPPoE and IPoE broadband subscribers, with dynamic policies.'],['Enterprise / LAN','Secure access for enterprise users, IoT devices and the remote workforce, through switch and firewall.'],['Mobile (EPC / 5GC)','Diameter-based integration with HSS/UDM, PCRF and OCS for mobile subscribers and services.'],['IoT / Devices','Scalable identity and access control for IoT and M2M use cases.']];
const ENG=[['RADIUS engine','RADIUS authentication, accounting and CoA / disconnect (RFC 5176, RFC 2866) over UDP 1812/1813.'],['Diameter engine','Diameter routing, proxy and relay, with Gy, Gx and Rx interface support (RFC 6733, TCP/SCTP 3868).'],['Policy engine','Real-time policy enforcement, with dynamic VLAN, QoS and ACL assignment.'],['Authentication','RADIUS and Diameter authentication, including multi-factor and strong authentication.'],['Authorization','Service and policy authorization, applied when a session starts.'],['Accounting','Start, interim and stop accounting, feeding usage and charging systems.'],['Session management','Real-time session tracking, concurrent session control, idle timeout and session termination.']];
const EXT=[['PCRF / Policy control','Policy control over the Gx interface, with dynamic policy decisions.'],['OCS / Charging','Credit control over Gy and Fx for online charging.'],['HSS / UDM','Subscriber identity for mobile networks.'],['CRM / BSS','Customer data and service context.'],['Billing system','Usage accounting and charging integration.'],['OSS / Provisioning','Provisioning and synchronization of subscriber services.'],['LDAP / AD','Enterprise directory for identity lookups.']];
const PLAT={n:'AAA & Subscriber Access Platform',d:'The core of the system: RADIUS and Diameter engines, policy, authentication, authorization, accounting, session management, subscriber repository and provisioning.'};

const ag=document.getElementById('ag'), an=document.getElementById('an'), ad=document.getElementById('ad');
let current=null;
function show(btn,group,item){
  if(current) current.classList.remove('on');
  current=btn; btn.classList.add('on');
  ag.textContent=group; an.textContent=item[0]; ad.textContent=item[1];
}
function chip(parent,group,item,cls=''){
  const b=document.createElement('button');
  b.type='button'; b.className='chip '+cls; b.textContent=item[0];
  b.addEventListener('click',()=>show(b,group,item));
  parent.appendChild(b); return b;
}
ACC.forEach(i=>chip(document.getElementById('col-acc'),'Access networks',i));
const platBtn=chip(document.getElementById('col-plat'),'Platform',[PLAT.n,PLAT.d],'core');
ENG.forEach(i=>chip(document.getElementById('col-plat'),'Platform engines',i));
EXT.forEach(i=>chip(document.getElementById('col-ext'),'External systems',i));
*/
