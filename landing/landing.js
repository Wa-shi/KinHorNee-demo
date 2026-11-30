/* KinHorNee landing: lunch clock rail, real app clips, emotion faces, the AI selection network and metrics. Vanilla JS, no build. */
(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const NARROW=()=>matchMedia("(max-width:1020px)").matches;
const REDUCE=new URLSearchParams(location.search).has("calm"); if(REDUCE) document.documentElement.classList.add("calm");

// ---------- icons (same set as the app) ----------
const P={
  check:'<path d="M20 6 9 17l-5-5"/>', plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  walk:'<circle cx="13" cy="4" r="2"/><path d="m9 20 3-6 3 3v4"/><path d="m6 12 3-4 4 1 3 4"/><path d="m12 14-1-5"/>',
  moto:'<circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M8 17h7l3-6h-4l-2-3H9"/><path d="M14 8h3"/>',
  nav:'<path d="m3 11 19-9-9 19-2-8-8-2z"/>', heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  star:'<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.5 1.1l5.2.8a.5.5 0 0 1 .3.9l-3.8 3.6a2 2 0 0 0-.6 1.8l.9 5.2a.5.5 0 0 1-.8.6l-4.6-2.5a2 2 0 0 0-1.9 0l-4.6 2.5a.5.5 0 0 1-.8-.6l.9-5.2a2 2 0 0 0-.6-1.8L1.2 9.8a.5.5 0 0 1 .3-.9l5.2-.8a2 2 0 0 0 1.5-1.1z"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  nfc:'<path d="M6 8.32a7.43 7.43 0 0 1 0 7.36"/><path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58"/><path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8"/><path d="M16.37 2a20.16 20.16 0 0 1 0 20"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  phone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>', tv:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  send:'<path d="M5 12h14M13 6l6 6-6 6"/>', home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  refresh:'<path d="M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5"/>',
  layers:'<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0Z"/><path d="m22 12-9.17 4.17a2 2 0 0 1-1.66 0L2 12M22 17l-9.17 4.17a2 2 0 0 1-1.66 0L2 17"/>',
  bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  expand:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  map:'<path d="M14.1 4.5 9.9 2.4a2 2 0 0 0-1.8 0L3.6 4.7A1 1 0 0 0 3 5.6v14.8a1 1 0 0 0 1.4.9l3.7-1.8a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.3a1 1 0 0 0 .6-.9V3.6a1 1 0 0 0-1.4-.9l-3.7 1.8a2 2 0 0 1-1.8 0Z"/><path d="M15 5v16M9 2.5v16"/>'
};
const ic=(n,s=20,sw=2)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||""}</svg>`;
const LOGO=s=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><path d="M14 14 C14 5, 34 5, 34 14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="9" y="14" width="30" height="7" rx="3.5" fill="#FAAC1E"/><rect x="10" y="23" width="28" height="7" rx="3.5" fill="#fff"/><rect x="10" y="32" width="28" height="7" rx="3.5" fill="#fff" opacity=".6"/></svg>`;
const AIMARK=(s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z" fill="currentColor"/><path d="M19 15.5c.25 1.9 1.1 2.75 3 3-1.9.25-2.75 1.1-3 3-.25-1.9-1.1-2.75-3-3 1.9-.25 2.75-1.1 3-3Z" fill="currentColor" opacity=".75"/><path d="M5 1.5c.2 1.3.7 1.8 2 2-1.3.2-1.8.7-2 2-.2-1.3-.7-1.8-2-2 1.3-.2 1.8-.7 2-2Z" fill="currentColor" opacity=".6"/></svg>`;
$$("[data-ic]").forEach(e=>e.innerHTML=ic(e.dataset.ic,e.closest(".rules,.pcol")?22:18));
$$("[data-logo]").forEach(e=>e.innerHTML=LOGO(+e.dataset.logo||24));
$$("[data-ai]").forEach(e=>e.innerHTML=AIMARK(18));

// ---------- cartoon emotion faces (drawn here, no stock photos) ----------
const INK="#17172E";
const FILL={happy:"#FFD45C",yum:"#FFD45C",party:"#FFD45C",calm:"#FFE08A",neutral:"#FFE08A",tired:"#F3D98C",annoyed:"#FFC27A",angry:"#FF8F70",
  shock:"#FFE08A",sweat:"#FFD98A",cry:"#B9CCF5",confused:"#FFE08A",dizzy:"#E6D2FF",sick:"#BFE3A8",sad:"#C9D6F2"};
function face(m){
  const e=[], f=FILL[m]||"#FFE08A";
  const dotEyes='<circle cx="23" cy="31" r="3.2" fill="'+INK+'"/><circle cx="41" cy="31" r="3.2" fill="'+INK+'"/>';
  const arcEyes='<path d="M18 32q5-6 10 0M36 32q5-6 10 0" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>';
  const blush='<ellipse cx="17" cy="40" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".7"/><ellipse cx="47" cy="40" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".7"/>';
  const L=(d,w=3)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  switch(m){
    case "happy": e.push(arcEyes,blush,`<path d="M21 40h22q0 12-11 12t-11-12z" fill="${INK}"/><path d="M26 48q6-4 12 0q-6 5-12 0z" fill="#FF6B81"/>`); break;
    case "yum": e.push(arcEyes,blush,L("M22 41q10 9 20 0"),`<path d="M35 44q4 7 8 1" fill="#FF6B81" stroke="${INK}" stroke-width="2"/>`); break;
    case "party": e.push(arcEyes,blush,`<path d="M21 40h22q0 12-11 12t-11-12z" fill="${INK}"/>`,
      `<path d="M8 10l3 6M56 8l-4 6M4 26l6 1M60 24l-6 2" stroke="#FAAC1E" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="6" r="2.5" fill="#6868AC"/><circle cx="52" cy="2" r="2.5" fill="#E5484D"/>`); break;
    case "calm": e.push(dotEyes,blush,L("M24 42q8 6 16 0")); break;
    case "neutral": e.push(dotEyes,L("M25 44h14")); break;
    case "tired": e.push(L("M18 32h10M36 32h10"),L("M19 28q4 2 8 0M37 28q4 2 8 0",2.4),L("M25 45q3.5-3 7 0t7 0"),`<text x="48" y="16" font-size="12" font-weight="700" fill="${INK}" font-family="sans-serif">z</text><text x="55" y="8" font-size="9" font-weight="700" fill="${INK}" font-family="sans-serif">z</text>`); break;
    case "annoyed": e.push(L("M18 31h10M36 31h10"),L("M18 24l9 3M46 24l-9 3"),L("M25 46q7-4 14 0")); break;
    case "angry": e.push(L("M17 22l11 6M47 22l-11 6",3.4),dotEyes,L("M23 48q9-8 18 0"),
      `<path d="M6 12q3-5 6 0t6 0M46 8q3-5 6 0t6 0" fill="none" stroke="#E5484D" stroke-width="2.6" stroke-linecap="round"/>`); break;
    case "shock": e.push(`<circle cx="23" cy="30" r="6.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="41" cy="30" r="6.5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="23" cy="30" r="2.6" fill="${INK}"/><circle cx="41" cy="30" r="2.6" fill="${INK}"/>`,
      `<ellipse cx="32" cy="46" rx="5" ry="6.5" fill="${INK}"/>`,L("M16 20l8 2M48 20l-8 2",2.6)); break;
    case "sweat": e.push(dotEyes,L("M18 24l9-3M46 24l-9-3",2.6),L("M24 45q4-4 8 0t8 0"),`<path d="M52 18q5 8 0 11q-5-3 0-11z" fill="#5AB0FF" stroke="${INK}" stroke-width="1.8"/>`); break;
    case "cry": e.push(L("M18 30q5 4 10 0M36 30q5 4 10 0"),`<path d="M24 46q8-8 16 0z" fill="${INK}"/>`,
      `<path d="M21 34v18M43 34v18" stroke="#3B8BFF" stroke-width="4" stroke-linecap="round" opacity=".85"/>`); break;
    case "confused": e.push(dotEyes,L("M18 24l9-2M37 21q5-4 10 0"),L("M24 45l4-3 4 3 4-3 4 3"),`<text x="49" y="18" font-size="18" font-weight="700" fill="#6868AC" font-family="sans-serif">?</text>`); break;
    case "dizzy": e.push(L("M19 27l8 8M27 27l-8 8M37 27l8 8M45 27l-8 8"),L("M24 46q4-4 8 0t8 0"),
      `<path d="M10 8l1.5 3 3 .5-2.2 2 .6 3-2.9-1.5-2.9 1.5.6-3-2.2-2 3-.5z M52 6l1.5 3 3 .5-2.2 2 .6 3-2.9-1.5-2.9 1.5.6-3-2.2-2 3-.5z" fill="#FAAC1E" stroke="${INK}" stroke-width="1.2"/>`); break;
    case "sick": e.push(L("M18 31q5-3 10 0M36 31q5-3 10 0"),L("M23 46q4.5-4 9 0t9 0"),`<rect x="14" y="10" width="36" height="6" rx="3" fill="#E5484D" opacity=".0"/>`,
      `<path d="M8 40q4-2 4 2" fill="none" stroke="#5A9E4B" stroke-width="2.4" stroke-linecap="round"/>`); break;
    case "sad": e.push(dotEyes,L("M18 25l9 2M46 25l-9 2",2.6),L("M24 47q8-7 16 0"),`<path d="M44 36q3 6 0 8q-3-2 0-8z" fill="#3B8BFF"/>`); break;
    default: e.push(dotEyes,L("M24 43q8 5 16 0"));
  }
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="26" fill="${f}" stroke="${INK}" stroke-width="2.6"/><ellipse cx="24" cy="20" rx="7" ry="3.5" fill="#fff" opacity=".45" transform="rotate(-20 24 20)"/>${e.join("")}</svg>`;
}
$$("[data-face]").forEach(el=>{ const holder=el.classList.contains("seg")?(()=>{ const i=document.createElement("i"); i.className="face"; el.prepend(i); return i; })():el.querySelector(".face"); if(holder) holder.innerHTML=face(el.dataset.face); });

// ---------- helpers ----------
function onView(el,fn,opt={}){ if(!el) return; const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ fn(true); if(opt.once!==false) io.disconnect(); } else if(opt.once===false) fn(false); }),{threshold:opt.t??.35,rootMargin:opt.m||"0px"}); io.observe(el); }
function loopWhileVisible(el,step,ms){ let timer=null; const go=()=>{ step(); timer=setTimeout(go,typeof ms==="function"?ms():ms); };
  onView(el,v=>{ if(v&&!timer){ timer=setTimeout(go,300); } else if(!v){ clearTimeout(timer); timer=null; } },{once:false,t:.25}); }
function countUp(el,to,ms=1200,dec=0,suf=""){ const t0=performance.now(); const f=now=>{ const k=Math.min(1,(now-t0)/ms), e=1-Math.pow(1-k,3);
  el.textContent=(to*e).toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf; if(k<1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
// videos play only while on screen
const vio=new IntersectionObserver(es=>es.forEach(e=>{ const v=e.target; if(e.isIntersecting){ if(v.dataset.src&&!v.src){ v.src=v.dataset.src; } v.play().catch(()=>{}); } else v.pause(); }),{threshold:.2});

// ---------- lunch clock rail ----------
const rail=$("#rail"), rTime=$("#railTime"), rMsg=$("#railMsg"), rFill=$("#railFill"), rDot=$("#railDot");
const marks=$$("[data-t]");
const toMin=t=>{ const [h,m]=t.split(":").map(Number); return (h-12)*60+m-30; };
let lastT="";
function paintRail(){
  const y=innerHeight*.45; let cur=marks[0];
  for(const m of marks){ if(m.getBoundingClientRect().top<=y) cur=m; }
  if(!cur) return;
  const t=cur.dataset.t, pct=Math.min(100,toMin(t)/30*100);
  rFill.style.width=pct+"%"; rDot.style.left=pct+"%";
  if(t!==lastT){ rTime.textContent=t; rTime.classList.remove("tick"); void rTime.offsetWidth; rTime.classList.add("tick"); lastT=t; }
  rMsg.textContent=cur.dataset.say||"";
  rail.classList.toggle("done",!!cur.dataset.done);
}
let rq=0; addEventListener("scroll",()=>{ if(!rq) rq=requestAnimationFrame(()=>{ rq=0; paintRail(); }); },{passive:true});
addEventListener("resize",paintRail); paintRail();

// ---------- hero ----------
$$(".hero video").forEach(v=>vio.observe(v));
setTimeout(()=>$$(".hero .chip").forEach((c,i)=>{ c.style.animationDelay=(i*.8)+"s"; c.classList.add("float"); }),3200);

// ---------- problems + race ----------
const probs=$("#probs"); onView(probs,()=>probs.classList.add("play"),{t:.2});
const race=$("#race"); let raceTok=0;
async function runRace(){
  const tok=++raceTok, alive=()=>tok===raceTok, per=REDUCE?0:80; // ms per minute of lunch
  $("#verdict").classList.remove("on");
  $$(".lane",race).forEach(l=>{ l.classList.remove("fin"); $(".mins",l).textContent="0"; $$(".seg",l).forEach(s=>{ s.classList.remove("on"); s.style.animationDuration=""; }); });
  await wait(300);
  for(const lane of $$(".lane",race)){
    const mins=$(".mins",lane); let total=0;
    for(const s of $$(".seg",lane)){ if(!alive()) return;
      const m=Math.round(parseFloat(s.style.getPropertyValue("--w"))*.6), d=Math.max(260,m*per);
      s.style.animationDuration=d+"ms"; s.classList.add("on");
      const from=total; total+=m; const t0=performance.now();
      await new Promise(res=>{ const f=now=>{ if(!alive()) return res(); const k=Math.min(1,(now-t0)/d); mins.textContent=Math.round(from+(total-from)*k); k<1?requestAnimationFrame(f):res(); }; requestAnimationFrame(f); });
    }
    lane.classList.add("fin"); await wait(500);
  }
  if(alive()) $("#verdict").classList.add("on");
}
onView(race,runRace,{t:.45});
$$("[data-replay=race]").forEach(b=>b.onclick=runRace);
const stats=$(".stats");
onView(stats,()=>{ stats.classList.add("play"); $$("[data-count]",stats).forEach(el=>countUp(el,+el.dataset.count,1400)); });

// ---------- a day: the sticky iPhone plays the real clip for each step ----------
const steps=$$(".step"), sv=$("#stageVid"), sbTime=$("#sbTime"), tv=$("#stageTv"), tvVid=tv&&$("video",tv);
let curClip="login", clipTok=0, front=sv;
// two stacked videos: the next clip loads behind the current one and only shows once it can play, so there is never a blank frame
const sv2=sv&&sv.cloneNode(); if(sv2){ sv2.id="stageVid2"; sv2.removeAttribute("src"); sv2.removeAttribute("poster"); sv2.preload="auto"; sv2.classList.add("fade"); sv.after(sv2); }
// every stage clip is fetched once, in step order, as soon as the section is near, so a switch never waits on the network
const CLIPS=[...new Set(steps.map(s=>s.dataset.clip))], blob={}, clipUrl=n=>blob[n]||`vid/${n}.mp4?v=2`;
let warmed=false;
async function warmClips(){ if(warmed) return; warmed=true;
  CLIPS.forEach(n=>{ const im=new Image(); im.src=`vid/${n}.jpg?v=2`; });
  for(const n of CLIPS){ try{ const r=await fetch(`vid/${n}.mp4?v=2`); if(r.ok) blob[n]=URL.createObjectURL(await r.blob()); }catch(e){} } }
function showClip(name){ if(!sv||name===curClip) return; curClip=name; const tok=++clipTok, back=front===sv?sv2:sv, old=front;
  back.poster=`vid/${name}.jpg?v=2`; back.src=clipUrl(name);
  let done=false;
  const go=()=>{ if(done||tok!==clipTok) return; done=true; back.currentTime=0; back.play().catch(()=>{}); back.classList.remove("fade"); old.classList.add("fade"); front=back; setTimeout(()=>{ if(front!==old) old.pause(); },400); };
  if(back.readyState>=3) go(); else { back.addEventListener("canplay",go,{once:true}); setTimeout(go,350); } }
// the step nearest the middle of the screen, used after scrolling stops in case a fast scroll skipped one
function syncStage(){ if(NARROW()) return; const mid=innerHeight/2; let best=null, bd=1e9;
  steps.forEach(s=>{ const r=s.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; const d=r.top<=mid&&r.bottom>=mid?0:Math.min(Math.abs(r.top-mid),Math.abs(r.bottom-mid)); if(d<bd){ bd=d; best=s; } });
  return best; }
if(sv){
  let curStep=null;
  const activate=st=>{ if(!st||st===curStep) return; curStep=st;
    steps.forEach(s=>s.classList.toggle("on",s===st)); showClip(st.dataset.clip); sbTime.textContent=st.dataset.t;
    const tvOn=!!st.dataset.tv; tv.classList.toggle("on",tvOn); if(tvOn){ tvVid.preload="auto"; tvVid.currentTime=0; tvVid.play().catch(()=>{}); } else tvVid.pause(); };
  const sio=new IntersectionObserver(es=>{ if(NARROW()) return; const hit=es.filter(e=>e.isIntersecting); if(hit.length) activate(hit[hit.length-1].target); },{rootMargin:"-45% 0px -45% 0px"});
  let st0=null; addEventListener("scroll",()=>{ clearTimeout(st0); st0=setTimeout(()=>activate(syncStage()),120); },{passive:true});
  new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)&&!NARROW()) warmClips(); },{rootMargin:"150% 0px"}).observe($("#day"));
  steps.forEach(s=>sio.observe(s)); steps[0]&&steps[0].classList.add("on"); curStep=steps[0];
  if(NARROW()&&tvVid){ tvVid.dataset.src=tvVid.getAttribute("src"); vio.observe(tvVid); }
  onView($("#day"),v=>{ if(NARROW()) return; v?front.play().catch(()=>{}):front.pause(); },{once:false,t:.05});
  // on phones there is no sticky stage: each step gets its own little iPhone
  const addInline=()=>{ if(!NARROW()||$(".mvid")) return;
    steps.forEach(s=>{ const c=s.dataset.clip; s.insertAdjacentHTML("beforeend",`<div class="iphone mvid"><div class="scr"><div class="sb"><b>${s.dataset.t}</b><i></i></div><video class="vid" data-src="vid/${c}.mp4?v=2" poster="vid/${c}.jpg?v=2" muted loop playsinline preload="none"></video></div></div>`);
      vio.observe($("video",s)); }); };
  addInline(); addEventListener("resize",addInline);
}

// ---------- F1: two ways to find food ----------
const CANT=[
  {id:"d3",n:"โรงอาหารหอชาย 3",img:"../img/dorm3.jpg",type:"dorm",q:3,go:[9,3],ilc:[11,4],pre:1,fav:1},
  {id:"d4",n:"โรงอาหารหอ 4",img:"../img/dorm4.jpg",type:"dorm",q:26,go:[10,5],ilc:[12,4],pre:1},
  {id:"so",n:"โรงอาหารสังคมศาสตร์",img:"../img/c-so.jpg",type:"faculty",q:3,go:[6,2],ilc:[9,3],fav:1},
  {id:"ce",n:"โรงอาหารกลาง",img:"../img/c-ce.jpg",type:"faculty",q:13,go:[4,2],ilc:[8,3]},
  {id:"hu",n:"โรงอาหารมนุษยศาสตร์",img:"../img/c-hu.jpg",type:"faculty",q:6,go:[10,3],ilc:[12,4]},
  {id:"fc",n:"กินในมอ Food Center",img:"../img/c-fc.jpg",type:"faculty",q:14,go:[8,3],ilc:[10,4]},
];
const M={mode:"near",go:"moto",f:"dorm"};
const lvl=q=>q>=12?"busy":q>=6?"mid":"calm";
const fmt=m=>{ const t=12*60+30+m; return `${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`; };
function planOf(c){ const k=M.go==="walk"?0:1, go=c.go[k], cook=Math.round(c.q*.6); const waitQ=c.pre?Math.max(0,cook-go):Math.round(c.q*.8);
  const arrive=go+waitQ+12+c.ilc[k]; return {go,arrive,slack:30-arrive}; }
const cList=$("#cList");
function paintModes(){
  if(!cList) return;
  let list=CANT.map(c=>Object.assign({},c,{p:planOf(c)}));
  if(M.mode==="near") list.sort((a,b)=>a.p.arrive-b.p.arrive||a.q-b.q).splice(5);
  else list=list.filter(c=>M.f==="fav"?c.fav:c.type===M.f);
  const before=new Map($$(".crow",cList).map(el=>[el.dataset.id,el.getBoundingClientRect()]));
  cList.innerHTML=list.map(c=>`<li class="crow" data-id="${c.id}"><img src="${c.img}" alt="" loading="lazy">
    <div class="cn"><b>${c.n}${c.fav&&M.mode==="pick"?` <span class="heart">${ic("heart",13)}</span>`:""}</b><small><span class="qn ${lvl(c.q)}">${c.q}</span>คิว <span>${ic(M.go,13)} ${c.p.go} นาที</span></small></div>
    <div class="arr"><b>${fmt(c.p.arrive)}</b>${c.p.slack>=0?`<span class="tag ok">ทัน</span>`:`<span class="tag bad">สาย ${-c.p.slack}</span>`}</div></li>`).join("");
  $$(".crow",cList).forEach((el,i)=>{ const r0=before.get(el.dataset.id), r1=el.getBoundingClientRect();
    if(r0){ const dy=r0.top-r1.top; if(dy) el.animate([{transform:`translateY(${dy}px)`},{transform:"none"}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)"}); }
    else el.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:380,delay:i*50,fill:"backwards",easing:"ease-out"}); });
}
$$("[data-mode]").forEach(b=>b.onclick=()=>{ M.mode=b.dataset.mode; $$("[data-mode]").forEach(x=>x.setAttribute("aria-pressed",x===b)); $("#mSubNear").hidden=M.mode!=="near"; $("#mSubPick").hidden=M.mode!=="pick"; paintModes(); });
$$("[data-go]").forEach(b=>b.onclick=()=>{ M.go=b.dataset.go; $$("[data-go]").forEach(x=>x.setAttribute("aria-pressed",x===b)); paintModes(); });
$$("[data-f]").forEach(b=>b.onclick=()=>{ M.f=b.dataset.f; $$("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b)); paintModes(); });
paintModes();
let touched=false; $("#fModes")?.addEventListener("pointerdown",()=>touched=true);
onView($("#fModes"),async()=>{ await wait(1600); if(touched) return; $('[data-go="walk"]').click(); await wait(2200); if(touched) return; $('[data-go="moto"]').click(); },{t:.6});

// ---------- F2: sold out, live ----------
const SD=[["m1","ข้าวมันไก่"],["m5","ข้าวไก่ย่าง"],["m2","ข้าวไก่ทอด"],["m4","ข้าวหมูทอด"],["m3","ข้าวหมูแดง"],["m7","ข้าวขาหมู"]];
const sList=$("#sList");
if(sList) sList.innerHTML=SD.map(([id,n])=>`<li class="sitem" data-d="${id}"><span class="pic"><img src="../img/${id}.jpg" alt="${n}" loading="lazy"></span><b>${n}</b><span class="st">ยังมี</span></li>`).join("");
const STOCKSEQ=[["m3","low","เหลือ 3"],["m4","out","หมดแล้ว"],["m3","low","เหลือ 1"],["m3","out","หมดแล้ว"],["m2","low","เหลือ 2"],[null]];
const restart=(el,c)=>{ el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
const fx=(pic,html,ms)=>{ pic.insertAdjacentHTML("beforeend",html); setTimeout(()=>$$(".tch,.wave",pic).forEach(x=>x.remove()),ms); };
let si=0;
loopWhileVisible($("#fStock"),()=>{ const [id,cls,txt]=STOCKSEQ[si++%STOCKSEQ.length]; const tap=$("#stockTap");
  tap.classList.toggle("out",cls==="out"); restart(tap,"on");
  if(!id){ $$(".sitem",sList).forEach(el=>{ el.className="sitem"; $(".st",el).textContent="ยังมี"; }); return; }
  const el=$(`[data-d="${id}"]`,sList), pic=$(".pic",el), st=$(".st",el);
  el.className="sitem "+cls; st.textContent=txt; restart(st,"pop");
  if(cls==="out"){ restart(el,"jelly"); fx(pic,'<i class="tch"></i><i class="wave"></i><i class="wave w2"></i><i class="wave w3"></i>',1800); }
  else fx(pic,'<i class="tch"></i><i class="wave lo"></i>',1300); },2000);

// ---------- F3: dishes fly into the pinto ----------
const PD=[{id:"m1",n:"ข้าวมันไก่",p:35},{id:"m5",n:"ข้าวไก่ย่าง",p:35,note:"โปรตีนสูง"},{id:"m2",n:"ข้าวไก่ทอด",p:35,note:"มีแป้งสาลี"},{id:"m3",n:"ข้าวหมูแดง",p:35,peanut:1}];
const dList=$("#dList"), tiers=$("#pTiers"), mini=$("#miniPinto"); let pin=[];
if(dList) dList.innerHTML=PD.map((d,i)=>`<li class="dish"><img src="../img/${d.id}.jpg" alt="" loading="lazy"><div><b>${d.n}</b><small>฿${d.p}${d.peanut?` <span class="al">มีถั่วลิสง ไรอั้นแพ้</span>`:d.note?` ${d.note}`:""}</small></div><button class="plus" data-add="${i}" aria-label="ใส่ ${d.n} ลงปิ่นโต">${ic("plus",20,2.6)}</button></li>`).join("");
function paintPinto(){ $("#pCount").textContent=`${pin.length} จาน`; $("#pSum").textContent=`฿${pin.reduce((s,d)=>s+d.p,0)}`;
  $("#pReady").textContent=pin.length?`พร้อมรับ 12:${String(36+pin.length*2).padStart(2,"0")}`:"ยังว่างอยู่"; }
$$("[data-add]").forEach(b=>b.onclick=()=>{ const d=PD[+b.dataset.add];
  if(d.peanut){ const row=b.closest(".dish"); row.animate([{transform:"translateX(0)"},{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"translateX(-5px)"},{transform:"none"}],{duration:420});
    row.querySelector(".al").animate([{background:"#FBE7E8"},{background:"transparent"}],{duration:1200}); return; }
  if(pin.length>=4){ mini.animate([{transform:"rotate(0)"},{transform:"rotate(-4deg)"},{transform:"rotate(4deg)"},{transform:"none"}],{duration:380}); return; }
  const src=b.closest(".dish").querySelector("img"), r0=src.getBoundingClientRect(), r1=mini.querySelector(".lid").getBoundingClientRect();
  const f=document.createElement("img"); f.src=src.src; f.className="flyer"; f.style.cssText=`left:${r0.left}px;top:${r0.top}px;width:${r0.width}px;height:${r0.height}px`; document.body.appendChild(f);
  const dx=r1.left+r1.width/2-r0.left-r0.width/2, dy=r1.top-r0.top-r0.height/2;
  f.animate([{transform:"translate(0,0) scale(1)"},{transform:`translate(${dx*.5}px,${dy-90}px) scale(.85)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.4)`,opacity:.4}],{duration:650,easing:"cubic-bezier(.3,.6,.4,1)"}).onfinish=()=>{
    f.remove(); pin.push(d); const t=document.createElement("div"); t.className="tier"; t.innerHTML=`<img src="../img/${d.id}.jpg" alt=""><span>${d.n}</span><b>฿${d.p}</b>`; tiers.appendChild(t);
    mini.classList.remove("bump"); void mini.offsetWidth; mini.classList.add("bump"); paintPinto(); }; });
$("#pReset")&&($("#pReset").onclick=()=>{ pin=[]; tiers.innerHTML=""; paintPinto(); });

// ---------- iframes of the real app, scaled to fit ----------
function fit(box){ const f=box.querySelector("iframe"); if(!f) return; const w=+box.dataset.w, s=box.clientWidth/w; f.style.width=w+"px"; f.style.height=(box.clientHeight/s)+"px"; f.style.transform=`scale(${s})`; }
function mountFrame(box,title){ if(box.querySelector("iframe")) return box.querySelector("iframe");
  const f=document.createElement("iframe"); f.src=box.dataset.src; f.title=title; f.allow="fullscreen; autoplay"; box.appendChild(f); fit(box); new ResizeObserver(()=>fit(box)).observe(box);
  f.addEventListener("load",()=>{ const ph=box.querySelector(".ph"); ph&&ph.remove(); },{once:true}); return f; }

// ---------- the real shop screen, fed by a "simulate a customer" button ----------
const shopBox=$("#shopIfr"); let shopFrame=null;
const FAKE=[{name:"ต้นข้าว",items:[["m1","ข้าวมันไก่",35,["แยกน้ำจิ้ม"]]],travel:"walk",eta:5},{name:"ใบเตย",allergy:"กุ้ง",items:[["m5","ข้าวไก่ย่าง",35,["ข้าวน้อย"]],["m2","ข้าวไก่ทอด",35,[]]],travel:"moto",eta:3},
  {name:"กอล์ฟ",items:[["m7","ข้าวขาหมู",35,["ไม่เอาหนัง"]]],travel:"walk",eta:7},{name:"ปาย",items:[["m3","ข้าวหมูแดง",35,[]]],travel:"moto",eta:4},{name:"นนท์",items:[["m1","ข้าวมันไก่",35,[]],["m1","ข้าวมันไก่",35,["ห่อ"]]],travel:"walk",eta:6}];
let fakeI=0;
function simOrder(){ const w=shopFrame&&shopFrame.contentWindow; const msg=$("#shopMsg");
  if(!w||!w.KHN){ msg.textContent="กำลังโหลดจอร้าน ลองกดอีกครั้งในอีกสักครู่"; return; }
  const p=FAKE[fakeI%FAKE.length], n=fakeI++;
  const items=p.items.map(([id,name,unit,opts])=>({eat:opts.includes("ห่อ")?"take":"eat",id,name,note:"",opts:opts.filter(o=>o!=="ห่อ"),qty:1,size:"ธรรมดา",unit}));
  const code="A-"+(31+(n+Math.floor(Date.now()/60000))%60);
  w.KHN.addOrder({allergy:p.allergy||"",avatar:"",canteen:"d3",code,createdAt:Date.now(),eta:p.eta,items,live:true,name:p.name,paid:true,pay:"qr",shop:"s301",shopName:"ข้าวมันไก่ยินดี",status:"new",total:items.reduce((s,i)=>s+i.unit,0),travel:p.travel});
  msg.textContent=`${p.name} สั่ง ${items.map(i=>i.name).join(" กับ ")} รหัส ${code} เด้งเข้าช่องรอทำแล้ว ดูป้ายเวลาที่สั่ง`; }
if(shopBox){
  onView(shopBox,()=>{ shopFrame=mountFrame(shopBox,"จอร้านกินหอนี้ ของจริงจากแอปเดโม");
    shopFrame.addEventListener("load",()=>{ let once=false; try{ once=sessionStorage.getItem("khn-land-sim")==="1"; }catch(e){}
      if(!once){ setTimeout(()=>{ simOrder(); try{ sessionStorage.setItem("khn-land-sim","1"); }catch(e){} },2200); } },{once:true}); },{m:"300px 0px",t:0});
  $("#shopOrder").onclick=()=>{ if(!shopFrame){ shopFrame=mountFrame(shopBox,"จอร้านกินหอนี้"); setTimeout(simOrder,2500); } else simOrder(); };
}

// ---------- pickup storyboard ----------
const pk=$$(".pk>li"); let pkI=0;
loopWhileVisible($("#pickup"),()=>{ pk.forEach((li,i)=>li.classList.toggle("on",i===pkI%4)); pk[0].classList.toggle("big",pkI%4>0&&pkI%4<3); pkI++; },3000);

// ---------- AI 1: the menu database, scrolling like a console ----------
const ALG=["หมู","วัว","ถั่วลิสง","กุ้งหอย","ปลา","นม","แป้งสาลี","ถั่วเหลือง","ไข่","งา","เผ็ด","คาเฟอีน","ซัลไฟต์"];
const ALS=["หมู","วัว","ถั่ว","กุ้ง","ปลา","นม","แป้ง","ถ.ห","ไข่","งา","เผ็ด","กฟ","ซฟ"];
const DOTC=["#2A2A4A","#C9A24A","#FF7A7E"];
let dbAl=2, dbData=null;
const dbRows=$("#dbRows"), dbHead=$("#dbAlgHead");
function paintDB(){ if(!dbData) return;
  dbHead.innerHTML=ALS.map((a,i)=>`<span title="${ALG[i]}" class="${i===dbAl?"hl":""}">${a}</span>`).join("");
  const row=r=>{ const [id,sh,cat,th,price,kcal,prot,,,,fl]=r, v=+fl[dbAl];
    return `<div class="dbrow${v?" hit":""}${v===1?" tr":""}"><span class="id">${id}</span><span class="nm">${th}</span><span class="sh">${dbData.shops[sh]||sh}</span><span class="num">${price}</span><span class="num kc">${kcal}</span><span class="num pr">${prot}g</span><span class="alg">${[...fl].map((c,i)=>`<i class="${i===dbAl?"hl":""}" style="background:${DOTC[+c]}" title="${ALG[i]}"></i>`).join("")}</span></div>`; };
  const html=dbData.rows.map(row).join(""); dbRows.innerHTML=html+html; }
let dbY=0, dbPause=false, dbVisible=false, dbLast=0;
function dbTick(now){ if(!dbVisible){ dbLast=0; return; } const dt=dbLast?now-dbLast:0; dbLast=now;
  if(!dbPause&&!REDUCE){ dbY+=dt*.028; const half=dbRows.scrollHeight/2; if(half&&dbY>=half) dbY-=half; dbRows.style.transform=`translateY(${-dbY}px)`; }
  requestAnimationFrame(dbTick); }
if(dbRows){
  fetch("db.json").then(r=>r.json()).then(j=>{ dbData=j; paintDB(); }).catch(()=>{});
  const tb=$("#dbTable"); tb.addEventListener("mouseenter",()=>dbPause=true); tb.addEventListener("mouseleave",()=>dbPause=false);
  tb.addEventListener("focus",()=>dbPause=true); tb.addEventListener("blur",()=>dbPause=false);
  tb.addEventListener("wheel",e=>{ if(!dbData) return; e.preventDefault(); dbY=Math.max(0,dbY+e.deltaY*.6); },{passive:false});
  onView(tb,v=>{ dbVisible=v; tb.classList.toggle("vis",v); if(v) requestAnimationFrame(dbTick); },{once:false,t:.05});
  $$("[data-al]").forEach(b=>b.onclick=()=>{ dbAl=+b.dataset.al; $$("[data-al]").forEach(x=>x.setAttribute("aria-pressed",x===b)); paintDB(); });
}

// ---------- AI 2: the selection network (64 dishes to 5 people) ----------
const NS="http://www.w3.org/2000/svg";
const DISH={m1:"ข้าวมันไก่",m2:"ข้าวไก่ทอด",m3:"ข้าวหมูแดง",m4:"ข้าวหมูทอด",m5:"ข้าวไก่ย่าง",m6:"ข้าวคอหมูย่าง",m7:"ข้าวขาหมู",m10:"ก๋วยเตี๋ยวแห้งซีอิ๊วหมู",m11:"ก๋วยเตี๋ยวแห้งซีอิ๊วทะเล",m12:"เย็นตาโฟ",m15:"ก๋วยเตี๋ยวหมูน้ำตก",m21:"สุกี้หมูน้ำ",m22:"สุกี้ทะเล"};
const L1=["m1","m2","m3","m4","m5","m6","m7","m10","m11","m12","m15","m21","m22"];
// main dishes of dorm 3 (Rice + Noodles, minus sticky rice); the 13 kept are the non-spicy ones within budget
const MAIN=new Set(["m1","m2","m3","m4","m5","m6","m7","m8","m9","m10","m11","m12","m13","m14","m15","m16","m17","m18","m19","m20","m21","m22","m23","m24","m48"]);
const PEOPLE5=[["m5","คนที่ 1","ข้าวไก่ย่าง"],["m1","คนที่ 2","ข้าวมันไก่"],["m2","คนที่ 3","ข้าวไก่ทอด"],["m15","คนที่ 4","ก๋วยเตี๋ยวหมูน้ำตก"],["m1","คนที่ 5","ข้าวมันไก่",1]];
const CX=[84,272,452,632,812,962], TOPY=112, BOTY=520;
const COLS=[
  {t:"ฐานข้อมูลเมนู",n:"64",who:"ข้อมูล",kind:"data"},
  {t:"AI อ่านคำขอ",n:"13",who:"AI",kind:"ai"},
  {t:"AI ตรวจของแพ้",n:"12",who:"AI",kind:"ai"},
  {t:"ตรวจซ้ำกับฐานข้อมูล",n:"11",who:"แอป",kind:"app"},
  {t:"ของหมด งบ เวลา",n:"10",who:"แอป",kind:"app"},
  {t:"จัดให้ทีละคน",n:"5 คน",who:"AI + คุณ",kind:"ai"}];
const colList=[null,L1,L1,L1.filter(x=>x!=="m11"),L1.filter(x=>x!=="m11"&&x!=="m12")];
const CUT={2:{m11:["เตือนเกิน","warn"]},3:{m12:["มีถั่วลิสง","cut"]},4:{m4:["หมดแล้ว","cut"]}};
const yOf=(i,n,gap=34)=>(TOPY+BOTY)/2+(i-(n-1)/2)*gap;
const el=(tag,attrs={},parent)=>{ const e=document.createElementNS(NS,tag); for(const k in attrs) e.setAttribute(k,attrs[k]); parent&&parent.appendChild(e); return e; };
const svg=$("#netSvg"); const NET={edges:[],nodes:{},dots:[],tags:[],people:[],cols:[],heads:[]};
let provName="Gemini";
function buildNet(){ if(!svg) return; svg.innerHTML="";
  const defs=el("defs",{},svg); const cp=el("clipPath",{id:"cc",clipPathUnits:"objectBoundingBox"},defs); el("circle",{cx:.5,cy:.5,r:.5},cp);
  // stage boxes and headings
  COLS.forEach((c,k)=>{ const w=k===0?132:k===5?222:118, x=k===5?CX[k]-30:CX[k]-w/2;
    NET.cols[k]=el("rect",{x,y:80,width:w,height:516,rx:18,class:"nCol"+(c.kind==="app"?" app":"")},svg);
    const g=el("g",{class:"nHead"},svg); const hx=k===5?CX[k]+70:CX[k];
    const badge=el("g",{},g); const bw=c.who.length*7+22;
    el("rect",{x:hx-bw/2,y:6,width:bw,height:20,rx:10,fill:c.kind==="app"?"#22A06B":c.kind==="data"?"#3A3A66":"#6868AC"},badge);
    const bt=el("text",{x:hx,y:20,"text-anchor":"middle",class:"who"},badge); bt.textContent=c.who; if(c.kind==="ai"&&k<5) bt.dataset.prov="1";
    const t=el("text",{x:hx,y:46,"text-anchor":"middle","font-size":14,"font-weight":600,opacity:.85},g); t.textContent=c.t;
    const n=el("text",{x:hx,y:72,"text-anchor":"middle",class:"nCount"},g); n.textContent=c.n; NET.heads[k]=g; });
  const E=el("g",{},svg), N=el("g",{},svg), T=el("g",{},svg);
  // soft S-curves between columns, like synapses, instead of straight rulers
  const curve=(x1,y1,x2,y2)=>{ const m=(x2-x1)*.5; return el("path",{d:`M${x1} ${y1}C${x1+m} ${y1} ${x2-m} ${y2} ${x2} ${y2}`,class:"nE"},E); };
  // column 0: 64 dots
  for(let i=0;i<64;i++){ const id="m"+(i+1), cx=CX[0]-27+(i%4)*18, cy=TOPY+6+Math.floor(i/4)*22;
    NET.dots.push({id,x:cx,y:cy,el:el("circle",{cx,cy,r:5.5,class:"nDot"},N)}); }
  // edges
  const node=(k,id)=>NET.nodes[k+":"+id];
  const P0=(k,list)=>list.map((id,i)=>({id,x:CX[k],y:yOf(i,list.length)}));
  const pos={1:P0(1,colList[1]),2:P0(2,colList[2]),3:P0(3,colList[3]),4:P0(4,colList[4])};
  NET.dots.forEach((d,i)=>{ const targets=L1.includes(d.id)?[d.id]:[L1[(i*5)%13],L1[(i*7+3)%13]];
    targets.forEach(t=>{ const p=pos[1].find(q=>q.id===t); NET.edges.push({k:0,a:d.id,b:t,el:curve(d.x+6,d.y,p.x-17,p.y)}); }); });
  for(let k=1;k<4;k++) pos[k].forEach(a=>pos[k+1].forEach(b=>NET.edges.push({k,a:a.id,b:b.id,el:curve(a.x+17,a.y,b.x-17,b.y)})));
  const pp=PEOPLE5.map((p,i)=>({x:CX[5],y:yOf(i,5,74)}));
  pos[4].forEach(a=>pp.forEach((b,j)=>NET.edges.push({k:4,a:a.id,b:"p"+j,el:curve(a.x+17,a.y,b.x-20,b.y)})));
  // dish nodes
  for(let k=1;k<=4;k++) pos[k].forEach(p=>{ const g=el("g",{class:"nN"},N);
    el("circle",{cx:p.x,cy:p.y,r:16,class:"ring"},g);
    const im=el("image",{x:p.x-14,y:p.y-14,width:28,height:28,"clip-path":"url(#cc)",preserveAspectRatio:"xMidYMid slice"},g); im.setAttribute("href",`../img/d/${p.id}.jpg`);
    const t=el("title",{},g); t.textContent=DISH[p.id];
    const x=el("g",{class:"x"},g); el("circle",{cx:p.x+12,cy:p.y-12,r:7,fill:CUT[k]&&CUT[k][p.id]&&CUT[k][p.id][1]==="warn"?"#FAAC1E":"#FF7A7E"},x);
    el("path",{d:`M${p.x+9} ${p.y-15}l6 6M${p.x+15} ${p.y-15}l-6 6`,stroke:"#17172E","stroke-width":2,"stroke-linecap":"round"},x);
    NET.nodes[k+":"+p.id]={g,p}; });
  // reason tags
  const tag=(x,y,txt,col,anchor="start")=>{ const g=el("g",{class:"nTag"},T); const w=txt.replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g,"").length*7.4+18;
    const rx=anchor==="middle"?x-w/2:x; el("rect",{x:rx,y:y-11,width:w,height:22,rx:8,fill:col},g);
    const t=el("text",{x:rx+8,y:y+4,"font-size":12,"font-weight":700,fill:"#17172E"},g); t.textContent=txt; NET.tags.push(g); return g; };
  NET.tag0a=tag(CX[0],512,"ไม่ใช่จานหลัก 39","#C8C8E8","middle");
  NET.tag0b=tag(CX[0],542,"เผ็ดหรือเกินงบ 12","#C8C8E8","middle");
  for(const k of [2,3,4]) for(const id in CUT[k]){ const n=node(k,id); const [txt,kind]=CUT[k][id];
    n.tag=tag(n.p.x+22,n.p.y+0.5,txt,kind==="warn"?"#FAAC1E":"#FF7A7E"); }
  const miss=node(2,"m12"); miss.tag=tag(miss.p.x+22,miss.p.y,"AI ว่าไม่มี","#C8C8E8");
  // people
  PEOPLE5.forEach((p,j)=>{ const {x,y}=pp[j]; const g=el("g",{class:"nP"},N);
    el("circle",{cx:x,cy:y,r:19,fill:p[3]?"#FBE7E8":"#E9E9F5",stroke:p[3]?"#FF7A7E":"#FAAC1E","stroke-width":2.5},g);
    const u=el("text",{x,y:y+5,"text-anchor":"middle","font-size":13,"font-weight":700,fill:"#4E4E8C"},g); u.textContent=String(j+1);
    const im=el("image",{x:x+26,y:y-16,width:32,height:32,"clip-path":"url(#cc)",preserveAspectRatio:"xMidYMid slice"},g); im.setAttribute("href",`../img/d/${p[0]}.jpg`);
    const t1=el("text",{x:x+64,y:y-2,"font-size":13,"font-weight":600,fill:"#fff"},g); t1.textContent=p[2];
    const t2=el("text",{x:x+64,y:y+15,"font-size":11.5,fill:p[3]?"#FF9A9D":"#C8C8E8"},g); t2.textContent=p[3]?"แพ้ถั่ว เลี่ยงแล้ว":"฿35";
    NET.people.push({g,dish:p[0]}); });
  const sum=el("g",{class:"nP"},N); el("rect",{x:CX[5]-20,y:506,width:192,height:66,rx:14,fill:"#FAAC1E"},sum);
  const s1=el("text",{x:CX[5]-8,y:532,"font-size":15,"font-weight":700,fill:"#17172E"},sum); s1.textContent="รวม ฿175 จากงบ ฿250";
  const s2=el("text",{x:CX[5]-8,y:557,"font-size":12.5,"font-weight":600,fill:"#17172E"},sum); s2.textContent="พร้อมรับ 12:35 รอคุณกดยืนยัน";
  NET.sum=sum;
}
let netTok=0;
async function runNet(){ if(!svg) return; const tok=++netTok, alive=()=>tok===netTok, S=REDUCE?0:1;
  $$("text[data-prov]",svg).forEach(t=>t.textContent=provName);
  NET.cols.forEach(c=>c.classList.remove("on")); NET.edges.forEach(e=>e.el.setAttribute("class","nE"));
  NET.dots.forEach(d=>d.el.setAttribute("class","nDot")); Object.values(NET.nodes).forEach(n=>n.g.setAttribute("class","nN"));
  NET.tags.forEach(t=>t.classList.remove("in")); { const mt=NET.nodes["2:m12"].tag; mt.querySelector("text").textContent="AI ว่าไม่มี"; mt.querySelector("rect").setAttribute("fill","#C8C8E8"); } NET.people.forEach(p=>p.g.classList.remove("in")); NET.sum.classList.remove("in");
  NET.cols[0].classList.add("on");
  const step=async ms=>{ await wait(ms*S); return alive(); };
  const showCol=async(k,list)=>{ NET.cols[k].classList.add("on"); for(const id of list){ NET.nodes[k+":"+id].g.classList.add("in"); await wait(35*S); } };
  const lightEdges=(k,from)=>NET.edges.forEach(e=>{ if(e.k===k&&from.includes(e.a)&&(k===0?L1.includes(e.b)&&e.a===e.b:e.a===e.b)) e.el.classList.add("on"); });
  if(!await step(700)) return;
  // 1: AI reads the request
  NET.dots.forEach(d=>d.el.classList.add(L1.includes(d.id)?"on":"off")); NET.tag0a.classList.add("in"); await wait(250*S); NET.tag0b.classList.add("in");
  lightEdges(0,L1); await showCol(1,colList[1]);
  if(!await step(900)) return;
  // 2: AI allergen check (cuts one too many, misses one)
  lightEdges(1,colList[1]); await showCol(2,colList[2]);
  if(!await step(500)) return;
  const n11=NET.nodes["2:m11"]; n11.g.classList.add("cut"); n11.tag.classList.add("in");
  const n12=NET.nodes["2:m12"]; n12.g.classList.add("miss"); n12.tag.classList.add("in");
  if(!await step(1300)) return;
  // 3: app re-checks the menu database
  lightEdges(2,colList[3]); await showCol(3,colList[3]);
  if(!await step(600)) return;
  const c12=NET.nodes["3:m12"]; c12.g.classList.add("cut"); c12.tag.classList.add("in"); n12.tag.querySelector("text").textContent="AI พลาด"; n12.tag.querySelector("rect").setAttribute("fill","#FF7A7E");
  if(!await step(1300)) return;
  // 4: stock, budget, time
  lightEdges(3,colList[4]); await showCol(4,colList[4]);
  if(!await step(600)) return;
  const c4=NET.nodes["4:m4"]; c4.g.classList.add("cut"); c4.tag.classList.add("in");
  if(!await step(1100)) return;
  // 5: one dish per person
  NET.cols[5].classList.add("on");
  for(let j=0;j<5;j++){ const p=NET.people[j]; p.g.classList.add("in"); NET.edges.forEach(e=>{ if(e.k===4&&e.b==="p"+j&&e.a===p.dish) e.el.setAttribute("class","nE pick"); }); await wait(260*S); if(!alive()) return; }
  await wait(300*S); NET.sum.classList.add("in");
}
if(svg){ buildNet(); onView($("#net"),runNet,{t:.3}); $$("[data-replay=net]").forEach(b=>b.onclick=runNet);
  $$("[data-prov]").forEach(b=>b.onclick=()=>{ provName=b.dataset.prov==="gemini"?"Gemini":"Claude"; $$("[data-prov]").forEach(x=>x.setAttribute("aria-pressed",x===b)); runNet(); }); }

// ---------- AI 3: real test, AI guesses allergens from the dish name (menu x allergen map) ----------
const AL_TH=["หมู","เนื้อวัว","ถั่วลิสง","กุ้งหอยปู","ปลา","นม","แป้งสาลี","ถั่วเหลือง","ไข่","งา","เผ็ด","คาเฟอีน","ซัลไฟต์"];
const AL_S=["หมู","วัว","ถั่ว","กุ้ง","ปลา","นม","แป้ง","ถ.ห","ไข่","งา","เผ็ด","กฟ","ซฟ"];
const OC={TP:"#6868AC",FP:"#FAAC1E",FN:"#E5484D",TN:"#E9E9F4",SAFE:"#22A06B"};
const algC=$("#algCanvas");
if(algC) fetch("alg.json?v=1").then(r=>r.json()).then(D=>{
  const rows=D.rows, N=rows.length; let fixed=false, reveal=0, hov=null, lay=null;
  const out=(t,p)=>t!=="0"?(p!=="0"?"TP":"FN"):(p!=="0"?"FP":"TN");
  const cnt={TP:0,FP:0,FN:0,TN:0}, per=AL_TH.map(()=>({TP:0,FN:0})), miss=[];
  rows.forEach(r=>{ for(let k=0;k<13;k++){ const o=out(r[3][k],r[4][k]); cnt[o]++; if(o==="TP"||o==="FN") per[k][o]++; if(o==="FN") miss.push([r,k]); } });
  const rec=cnt.TP/(cnt.TP+cnt.FN), pre=cnt.TP/(cnt.TP+cnt.FP), acc=(cnt.TP+cnt.TN)/(N*13), pct=x=>(x*100).toFixed(1)+"%";
  $("#algSub").textContent=`ให้ Claude ทายสารก่อภูมิแพ้และข้อจำกัด 13 ชนิด ของเมนูจริง ${N} จาน โดยเห็นแค่ชื่อจาน ร้าน และหมวด ไม่เห็นเฉลย แล้วเทียบกับฐานข้อมูลเมนู v3 รวม ${(N*13).toLocaleString()} ช่อง นับ "อาจมีปน" เป็นมีด้วย`;
  $("#algFormula").textContent=`Recall = TP ÷ (TP + FN) = ${cnt.TP} ÷ ${cnt.TP+cnt.FN} = ${pct(rec)} ส่วน ${cnt.FN} ช่องที่หลุด แอปจับได้จากฐานข้อมูลเมนู เลยเหลือ 0 ก่อนถึงมือคุณ`;
  $("#algBars").innerHTML=per.map((p,k)=>{ const t=p.TP+p.FN, r=t?p.TP/t:1; return `<div class="rbar${r<.9?" lo":""}"><span title="${AL_TH[k]}">${AL_TH[k]}</span><b><i data-w="${(r*100).toFixed(1)}"></i></b><em>${Math.round(r*100)}%</em></div>`; }).join("");
  const byDish=new Map(); miss.forEach(([r,k])=>{ const e=byDish.get(r[0])||{r,ks:[]}; e.ks.push(AL_TH[k]); byDish.set(r[0],e); });
  const ml=[...byDish.values()].sort((a,b)=>b.ks.length-a.ks.length).slice(0,6);
  $("#algMiss").innerHTML=ml.map(e=>`<li class="al"><span><b>${e.r[2]}</b> <span class="flag">${e.ks.join(" ")}</span></span><em>${D.shops[e.r[1]]}</em></li>`).join("")+(byDish.size>6?`<li><span>และอีก ${byDish.size-6} จาน ชี้ที่ช่องแดงในตารางเพื่อดู</span></li>`:"");
  // one panel per shop: 13 allergen rows x dish columns, wrapping into lines like one long matrix
  const shopsOrder=[...new Set(rows.map(r=>r[1]))];
  function layout(){ const W=algC.parentElement.clientWidth, cs=W<520?7:W<900?8:10, LW=W<520?28:40, HEAD=18, GAP=16;
    const segs=[]; let x=LW, y=0; const lineH=HEAD+13*cs, lines=[0];
    shopsOrder.forEach(si=>{ const list=rows.map((r,i)=>i).filter(i=>rows[i][1]===si);
      while(list.length){ let room=Math.floor((W-x)/cs); if(room<6){ x=LW; y+=lineH+GAP; lines.push(y); room=Math.floor((W-x)/cs); }
        const take=list.splice(0,room); segs.push({si,x,y,idx:take}); x+=take.length*cs+8; } });
    return {W,H:y+lineH,cs,LW,HEAD,segs,lines}; }
  const ctx=algC.getContext("2d");
  function draw(){ const L=lay, dpr=Math.min(2,devicePixelRatio||1);
    if(algC.width!==L.W*dpr||algC.height!==L.H*dpr){ algC.width=L.W*dpr; algC.height=L.H*dpr; algC.style.width=L.W+"px"; algC.style.height=L.H+"px"; }
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,L.W,L.H); ctx.textBaseline="middle";
    L.lines.forEach(y=>{ ctx.fillStyle="#5B5B78"; ctx.font=`600 ${L.cs<9?8:10}px Anuphan,sans-serif`; ctx.textAlign="right";
      AL_S.forEach((a,k)=>ctx.fillText(a,L.LW-5,y+L.HEAD+k*L.cs+L.cs/2)); });
    let shown=0; const lim=reveal*N;
    L.segs.forEach(sg=>{ ctx.textAlign="left"; ctx.fillStyle="#17172E"; ctx.font="700 11px Anuphan,sans-serif";
      const nm=D.shops[sg.si], fitN=Math.floor(sg.idx.length*L.cs/9); if(fitN>=4) ctx.fillText(nm.length>fitN?nm.slice(0,fitN)+"…":nm,sg.x,sg.y+8);
      sg.idx.forEach((ri,j)=>{ if(shown++>lim) return; const r=rows[ri];
        for(let k=0;k<13;k++){ const o=out(r[3][k],r[4][k]); ctx.fillStyle=fixed&&o==="FN"?OC.SAFE:OC[o];
          ctx.fillRect(sg.x+j*L.cs,sg.y+L.HEAD+k*L.cs,L.cs-1,L.cs-1); } }); });
    if(hov){ ctx.strokeStyle="#17172E"; ctx.lineWidth=2; ctx.strokeRect(hov.x-.5,hov.y-.5,L.cs,L.cs); } }
  function hit(mx,my){ for(const sg of lay.segs){ const j=Math.floor((mx-sg.x)/lay.cs), k=Math.floor((my-sg.y-lay.HEAD)/lay.cs);
      if(j>=0&&j<sg.idx.length&&k>=0&&k<13) return {r:rows[sg.idx[j]],k,x:sg.x+j*lay.cs,y:sg.y+lay.HEAD+k*lay.cs}; } return null; }
  const tip=$("#algTip"), box=algC.closest(".algmap");
  const word=v=>v==="2"?"มี":v==="1"?"อาจมีปน":"ไม่มี";
  const move=e=>{ const p=e.touches?e.touches[0]:e, rc=algC.getBoundingClientRect(); const h=hit(p.clientX-rc.left,p.clientY-rc.top);
    hov=h; draw(); if(!h){ tip.hidden=true; return; }
    const o=out(h.r[3][h.k],h.r[4][h.k]);
    const res={TP:"AI จับได้",FP:"AI เตือนเกิน ปลอดภัยไว้ก่อน",FN:fixed?"AI หลุด แต่ฐานข้อมูลจับได้":"AI หลุด",TN:"ถูกว่าไม่มี"}[o];
    tip.innerHTML=`<b>${h.r[2]}</b><br>${D.shops[h.r[1]]}<br>${AL_TH[h.k]}: ฐานข้อมูลว่า${word(h.r[3][h.k])} AI ทายว่า${word(h.r[4][h.k])}<br><b>${res}</b>`;
    tip.hidden=false; const br=box.getBoundingClientRect(); let tx=p.clientX-br.left+14, ty=p.clientY-br.top+14; if(tx>br.width-240) tx-=260; tip.style.left=tx+"px"; tip.style.top=ty+"px"; };
  algC.addEventListener("mousemove",move); algC.addEventListener("touchstart",move,{passive:true}); algC.addEventListener("mouseleave",()=>{ hov=null; tip.hidden=true; draw(); });
  lay=layout(); draw(); new ResizeObserver(()=>{ lay=layout(); draw(); }).observe(algC.parentElement);
  $("#algLegend").innerHTML=`<span class="lg"><i style="background:${OC.TP}"></i>จับได้ ${cnt.TP}</span><span class="lg"><i style="background:${OC.FP}"></i>เตือนเกิน ${cnt.FP}</span><span class="lg"><i id="lgFN" style="background:${OC.FN}"></i><span id="lgFNt">หลุด ${cnt.FN}</span></span><span class="lg"><i style="background:${OC.TN};outline:1px solid #D5D5E6"></i>ถูกว่าไม่มี ${cnt.TN.toLocaleString()}</span>`+
    `<span class="seg2" role="group" aria-label="มุมมอง"><button data-fix="0" aria-pressed="true">AI อย่างเดียว</button><button data-fix="1" aria-pressed="false">AI + ตรวจซ้ำ</button></span>`;
  const setFix=v=>{ fixed=v; $$("[data-fix]").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.fix==="1")===v))); $("#fnCell").classList.toggle("fixed",v);
    $("#lgFN").style.background=v?OC.SAFE:OC.FN; $("#lgFNt").textContent=v?`ฐานข้อมูลจับได้ ${cnt.FN}`:`หลุด ${cnt.FN}`; draw(); };
  $$("[data-fix]").forEach(b=>b.onclick=()=>setFix(b.dataset.fix==="1"));
  onView($("#alg"),()=>{ countUp($("#kRec"),rec*100,1300,1,"%"); countUp($("#kPre"),pre*100,1300,1,"%"); countUp($("#kAcc"),acc*100,1300,1,"%"); countUp($("#kRec2"),100,1300,0,"%");
    ["TP","FP","FN","TN"].forEach(k=>countUp($("#c"+k),cnt[k],1300));
    const t0=performance.now(); const f=now=>{ reveal=Math.min(1,(now-t0)/(REDUCE?1:1600)); draw(); if(reveal<1) requestAnimationFrame(f); else setTimeout(()=>setFix(true),2200); }; requestAnimationFrame(f);
    $$("#algBars i").forEach(b=>b.style.width=b.dataset.w+"%"); },{t:.2});
}).catch(e=>console.warn(e));

// ---------- bits that rise into place ----------
onView($("#layers"),()=>$("#layers").classList.add("play"));
onView($("#stairs"),()=>$("#stairs").classList.add("play"));

// ---------- live demo: real app in two frames ----------
const demo=$("#demo");
function startDemo(){ if(demo.classList.contains("on")) return; demo.classList.add("on");
  $$(".ifr",demo).forEach(box=>{ if(getComputedStyle(box.closest(".dphone,.dtv")).display==="none") return; mountFrame(box,box.closest(".dtv")?"จอร้านเดโม":"แอปเดโมบนมือถือ"); }); }
$("#demoStart")&&($("#demoStart").onclick=startDemo);
// 3D map loads only when asked: three.js and the campus data stay off the first page load
$("#mapStart")&&($("#mapStart").onclick=()=>{ const m=$("#mapDemo"); if(m.classList.contains("on")) return; m.classList.add("on"); const box=$(".ifr",m); box.dataset.w=NARROW()?box.clientWidth:1000; mountFrame(box,"แผนที่ 3D มช."); });
})();
