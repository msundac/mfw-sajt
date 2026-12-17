(function(){
const top=document.getElementById("top");
const menuBtn=document.getElementById("menuBtn");
const panel=document.getElementById("menuPanel");
const isOpen=()=>panel?!panel.hidden:top.classList.contains("open");
const setMenu=o=>{if(panel)panel.hidden=!o;top.classList.toggle("open",o);if(menuBtn)menuBtn.setAttribute("aria-expanded",o);};
if(menuBtn)menuBtn.addEventListener("click",()=>setMenu(!isOpen()));
document.querySelectorAll("#menuPanel a,.mobile-menu a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false);});

const tabs=[...document.querySelectorAll("#tabs .tab")];
if(tabs.length){
 const panels=tabs.map(t=>document.getElementById(t.getAttribute("aria-controls")));
 const sec=document.getElementById("tabs").closest("section");
 let cur=0,timer=null,stopped=false,visible=false;
 const canAuto=matchMedia("(hover: hover) and (pointer: fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!canAuto)sec.classList.add("paused");
 const show=(i,user)=>{
  cur=i;
  tabs.forEach((t,j)=>{t.setAttribute("aria-selected",j===i);t.tabIndex=j===i?0:-1;if(j===i){const p=t.querySelector(".prog");p.style.animation="none";p.offsetWidth;p.style.animation="";}});
  panels.forEach((p,j)=>{p.hidden=j!==i;if(j===i){p.classList.remove("fade");p.offsetWidth;p.classList.add("fade");}});
  if(user)tabs[i].scrollIntoView({block:"nearest",inline:"nearest"});
 };
 const stop=()=>{stopped=true;clearInterval(timer);sec.classList.add("paused");};
 const start=()=>{clearInterval(timer);if(!canAuto||stopped||!visible)return;timer=setInterval(()=>{if(!sec.classList.contains("hover"))show((cur+1)%tabs.length)},6000);};
 tabs.forEach((t,i)=>{
  t.addEventListener("click",()=>{show(i,true);stop();});
  t.addEventListener("keydown",e=>{
   const k=e.key;let n=null;
   if(k==="ArrowRight")n=(cur+1)%tabs.length;else if(k==="ArrowLeft")n=(cur-1+tabs.length)%tabs.length;else if(k==="Home")n=0;else if(k==="End")n=tabs.length-1;
   if(n===null)return;e.preventDefault();show(n,true);tabs[n].focus();stop();
  });
 });
 panels.forEach(p=>p&&p.addEventListener("click",stop));
 sec.addEventListener("focusin",stop);
 sec.addEventListener("mouseenter",()=>sec.classList.add("hover"));
 sec.addEventListener("mouseleave",()=>sec.classList.remove("hover"));
 if("IntersectionObserver" in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;visible?start():clearInterval(timer);},{threshold:.35}).observe(sec);}else{visible=true;}
 show(0);start();
}

const range=document.getElementById("clients");
const bp=document.getElementById("bp");
const rows=[...document.querySelectorAll("#tiers div")];
const gRows=[...document.querySelectorAll("#gt div")];
const upd=()=>{if(!range)return;const n=+range.value;let i=rows.findIndex(r=>n<=+r.dataset.max);if(i<0)i=rows.length-1;document.getElementById("cVal").textContent=n;bp.textContent=rows[i].dataset.price;rows.forEach((r,j)=>r.classList.toggle("on",j===i));};
const gUpd=()=>{const on=gRows.find(x=>x.classList.contains("on"))||gRows[0];if(on)bp.textContent=on.dataset.price;};
if(range){range.addEventListener("input",upd);upd();}
gRows.forEach(d=>{const pick=()=>{gRows.forEach(x=>x.classList.remove("on"));d.classList.add("on");gUpd();};d.addEventListener("click",pick);d.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick();}});});
const segT=document.getElementById("segT"),segG=document.getElementById("segG");
if(segT&&segG){
 const mode=m=>{document.getElementById("boxT").hidden=m!=="t";document.getElementById("boxG").hidden=m!=="g";segT.setAttribute("aria-pressed",m==="t");segG.setAttribute("aria-pressed",m==="g");m==="t"?upd():gUpd();};
 segT.addEventListener("click",()=>mode("t"));segG.addEventListener("click",()=>mode("g"));
}

document.querySelectorAll("[data-jump]").forEach(b=>b.addEventListener("click",()=>document.getElementById(b.dataset.jump).scrollIntoView({behavior:"smooth"})));

document.addEventListener("click",e=>{const b=e.target.closest("[data-video]");if(!b||b.querySelector("video"))return;document.querySelectorAll(".vcard.playing video").forEach(v=>v.pause());const v=document.createElement("video");v.src=b.dataset.video;v.controls=true;v.autoplay=true;v.playsInline=true;v.poster=b.querySelector("img").src;b.appendChild(v);b.closest(".vcard").classList.add("playing");v.addEventListener("play",()=>document.querySelectorAll(".vcard video").forEach(o=>{if(o!==v)o.pause()}));});
})();
