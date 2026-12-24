
(()=>{"use strict";const menu=document.querySelector(".menu"),nav=document.querySelector(".navlinks"),reduced=matchMedia("(prefers-reduced-motion: reduce)");function close(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false")}if(menu&&nav){document.documentElement.classList.add("js-nav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));document.addEventListener("pointerdown",e=>{if(nav.classList.contains("open")&&!nav.contains(e.target)&&!menu.contains(e.target))close()});const desktop=matchMedia("(min-width:1081px)");desktop.addEventListener("change",e=>{if(e.matches)close()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){close();menu.focus()}})}
const progress=document.querySelector(".scroll-progress");let queued=false;function update(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.transform="scaleX("+Math.max(0,Math.min(1,max>0?scrollY/max:0))+")";queued=false}function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue);update();
const buttons=[...document.querySelectorAll("[data-filter]")],projects=[...document.querySelectorAll("[data-brand]")];buttons.forEach(button=>button.addEventListener("click",()=>{buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));let n=0;projects.forEach(p=>{p.hidden=button.dataset.filter!=="all"&&p.dataset.brand!==button.dataset.filter;if(!p.hidden){n++;p.classList.add("revealed")}});const s=document.querySelector("#filterstatus");if(s)s.textContent="Showing "+n+" campaigns."}));
const print=document.querySelector("#print-resume");if(print){print.addEventListener("click",()=>window.print());if(location.hash==="#print"||location.hash==="#print-resume")print.focus({preventScroll:true})}
if(!reduced.matches&&"IntersectionObserver" in window){document.documentElement.classList.add("js-motion");const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed","is-seen");reveal.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".sectionhead,.panel,.chartbar,.pie").forEach(el=>{if(!el.matches(".chartbar,.pie")&&!el.closest(".panel .sectionhead")&&el.getBoundingClientRect().top>innerHeight+40)el.classList.add("motion-pending");reveal.observe(el)});
const count=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;count.unobserve(el);const original=el.textContent.trim();if(el.closest(".primary-metric"))el.style.minInlineSize=Math.ceil(el.getBoundingClientRect().width)+"px";const m=original.match(/^([\d,]+(?:\.\d+)?)([MK]?)([%+]?)$/);if(!m)return;const value=Number(m[1].replace(/,/g,""));if(!Number.isFinite(value)||value===0)return;const decimals=(m[1].split(".")[1]||"").length;const start=performance.now();const format=new Intl.NumberFormat("en-US",{minimumFractionDigits:decimals,maximumFractionDigits:decimals});function frame(t){const p=Math.min(1,(t-start)/800);el.textContent=format.format(value*(1-(1-p)**3))+m[2]+m[3];if(p<1&&!reduced.matches)requestAnimationFrame(frame);else el.textContent=original}requestAnimationFrame(frame)}),{threshold:.3});document.querySelectorAll(".impact-item strong,.featured-case .primary-metric strong").forEach(el=>count.observe(el))}

// One uninterrupted, equal-speed tool marquee. Focus/tap enables manual browsing without a visible pause button.
const belt=document.querySelector(".single-marquee");
if(belt){
 const group=belt.querySelector(".toolgroup");
 belt.classList.add("marquee-ready");
 const resize=()=>{belt.style.setProperty("--marquee-group-min",belt.clientWidth+"px");const w=group.getBoundingClientRect().width;if(w>0)belt.style.setProperty("--marquee-duration",Math.max(22,w/48)+"s")};
 resize();if("ResizeObserver" in window){const ro=new ResizeObserver(resize);ro.observe(group);ro.observe(belt)}else addEventListener("resize",resize);
 function manual(on){belt.classList.toggle("manual",on);if(!on)belt.scrollLeft=0}
 function toggleManual(){manual(!belt.classList.contains("manual"))}
 let touchStart=null,lastTouch=0;
 belt.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleManual()}else if(e.key==="Escape"){manual(false)}else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){manual(true)}});
 belt.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"){lastTouch=Date.now();touchStart={x:e.clientX,y:e.clientY,wasManual:belt.classList.contains("manual")};manual(true)}},{passive:true});
 belt.addEventListener("pointerup",e=>{if(touchStart&&e.pointerType==="touch"){lastTouch=Date.now();if(touchStart.wasManual&&Math.abs(e.clientX-touchStart.x)<8&&Math.abs(e.clientY-touchStart.y)<8)manual(false);touchStart=null}},{passive:true});
 belt.addEventListener("pointercancel",()=>{touchStart=null;lastTouch=Date.now()},{passive:true});
 belt.addEventListener("click",e=>{if(e.detail!==0&&Date.now()-lastTouch>700)toggleManual()});
 if("IntersectionObserver" in window){const vis=new IntersectionObserver(entries=>entries.forEach(e=>belt.classList.toggle("in-view",e.isIntersecting)),{threshold:0});vis.observe(belt)}else belt.classList.add("in-view");
}
document.addEventListener("visibilitychange",()=>document.documentElement.classList.toggle("page-hidden",document.hidden));
const art=document.querySelector(".editorial-art");if(art&&"IntersectionObserver" in window){const vis=new IntersectionObserver(entries=>entries.forEach(e=>art.classList.toggle("laptop-offscreen",!e.isIntersecting)),{threshold:0});vis.observe(art)}

})();
