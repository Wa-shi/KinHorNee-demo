/* KinHorNee landing: lunch clock rail, scrollytelling phone, and six mini scenes. Vanilla JS, no build. */
(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms));

// ---------- icons (same set as the app) ----------
const P={
  back:'<path d="m15 18-6-6 6-6"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>', check:'<path d="M20 6 9 17l-5-5"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  walk:'<circle cx="13" cy="4" r="2"/><path d="m9 20 3-6 3 3v4"/><path d="m6 12 3-4 4 1 3 4"/><path d="m12 14-1-5"/>',
  moto:'<circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M8 17h7l3-6h-4l-2-3H9"/><path d="M14 8h3"/>',
  queue:'<circle cx="6" cy="6" r="2.2"/><circle cx="12" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M3 15c0-2 1.3-3.5 3-3.5S9 13 9 15v5M9 15c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5v5M15 15c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5v5"/>',
  nav:'<path d="m3 11 19-9-9 19-2-8-8-2z"/>', heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  star:'<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.5 1.1l5.2.8a.5.5 0 0 1 .3.9l-3.8 3.6a2 2 0 0 0-.6 1.8l.9 5.2a.5.5 0 0 1-.8.6l-4.6-2.5a2 2 0 0 0-1.9 0l-4.6 2.5a.5.5 0 0 1-.8-.6l.9-5.2a2 2 0 0 0-.6-1.8L1.2 9.8a.5.5 0 0 1 .3-.9l5.2-.8a2 2 0 0 0 1.5-1.1z"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  nfc:'<path d="M6 8.32a7.43 7.43 0 0 1 0 7.36"/><path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58"/><path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8"/><path d="M16.37 2a20.16 20.16 0 0 1 0 20"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  phone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>', tv:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  send:'<path d="M5 12h14M13 6l6 6-6 6"/>', home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  user:'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>', refresh:'<path d="M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5"/>',
  layers:'<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0Z"/><path d="m22 12-9.17 4.17a2 2 0 0 1-1.66 0L2 12M22 17l-9.17 4.17a2 2 0 0 1-1.66 0L2 17"/>',
  bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  expand:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'
};
const ic=(n,s=20,sw=2)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||""}</svg>`;
const LOGO=s=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><path d="M14 14 C14 5, 34 5, 34 14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="9" y="14" width="30" height="7" rx="3.5" fill="#FAAC1E"/><rect x="10" y="23" width="28" height="7" rx="3.5" fill="#fff"/><rect x="10" y="32" width="28" height="7" rx="3.5" fill="#fff" opacity=".6"/></svg>`;
const AIMARK=(s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z" fill="currentColor"/><path d="M19 15.5c.25 1.9 1.1 2.75 3 3-1.9.25-2.75 1.1-3 3-.25-1.9-1.1-2.75-3-3 1.9-.25 2.75-1.1 3-3Z" fill="currentColor" opacity=".75"/><path d="M5 1.5c.2 1.3.7 1.8 2 2-1.3.2-1.8.7-2 2-.2-1.3-.7-1.8-2-2 1.3-.2 1.8-.7 2-2Z" fill="currentColor" opacity=".6"/></svg>`;
$$("[data-ic]").forEach(e=>e.innerHTML=ic(e.dataset.ic,e.closest(".rules,.pcol")?22:18));
$$("[data-logo]").forEach(e=>e.innerHTML=LOGO(+e.dataset.logo||24));
$$("[data-ai]").forEach(e=>e.innerHTML=AIMARK(18));

// ---------- helpers: run something when an element is on screen ----------
function onView(el,fn,opt={}){ if(!el) return; const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ fn(true); if(opt.once!==false) io.disconnect(); } else if(opt.once===false) fn(false); }),{threshold:opt.t??.35,rootMargin:opt.m||"0px"}); io.observe(el); }
// a loop that only ticks while its box is visible
function loopWhileVisible(el,step,ms){ let timer=null; const go=()=>{ step(); timer=setTimeout(go,typeof ms==="function"?ms():ms); };
  onView(el,v=>{ if(v&&!timer){ timer=setTimeout(go,400); } else if(!v){ clearTimeout(timer); timer=null; } },{once:false,t:.25}); }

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
setTimeout(()=>$("#heroPinto")?.classList.add("bob"),3000);

// ---------- problem: timeline + counters ----------
const tl=$("#tl");
onView(tl,()=>tl.classList.add("play"));
$$("[data-replay=tl]").forEach(b=>b.onclick=()=>{ tl.classList.remove("play"); void tl.offsetWidth; tl.classList.add("play"); });
const stats=$(".stats");
onView(stats,()=>{ stats.classList.add("play"); $$("[data-count]",stats).forEach(el=>{ const to=+el.dataset.count, t0=performance.now(), d=1400;
  const f=now=>{ const k=Math.min(1,(now-t0)/d), e=1-Math.pow(1-k,3); el.textContent=Math.round(to*e).toLocaleString("en-US"); if(k<1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); });

// ---------- a day: sticky phone follows the steps ----------
const A=$("#stageA"), B=$("#stageB"), tv=$("#stageTv"); let front=A, curShot="s-scan";
let shotTok=0;
function showShot(name){ if(!A||name===curShot) return; curShot=name; const tok=++shotTok, back=front===A?B:A;
  back.src=`img/${name}.webp`;
  const swap=()=>{ if(tok!==shotTok) return; back.classList.remove("off"); front.classList.add("off"); front=back; };
  (back.decode?back.decode():Promise.resolve()).then(swap,swap); }
const steps=$$(".step");
const sio=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; steps.forEach(s=>s.classList.toggle("on",s===e.target));
  showShot(e.target.dataset.shot); tv&&tv.classList.toggle("on",!!e.target.dataset.tv); }),{rootMargin:"-45% 0px -45% 0px"});
steps.forEach(s=>sio.observe(s)); steps[0]&&steps[0].classList.add("on");
// preload the phone shots
setTimeout(()=>steps.forEach(s=>{ const i=new Image(); i.src=`img/${s.dataset.shot}.webp`; }),1500);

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
// nudge: if nobody touches it, flip walk and moto once so people see it reorder
let touched=false; $("#fModes")?.addEventListener("pointerdown",()=>touched=true);
onView($("#fModes"),async()=>{ await wait(1600); if(touched) return; $('[data-go="walk"]').click(); await wait(2200); if(touched) return; $('[data-go="moto"]').click(); },{t:.6});

// ---------- F2: sold out, live ----------
const SD=[["m1","ข้าวมันไก่"],["m5","ข้าวไก่ย่าง"],["m2","ข้าวไก่ทอด"],["m4","ข้าวหมูทอด"],["m3","ข้าวหมูแดง"],["m7","ข้าวขาหมู"]];
const sList=$("#sList");
if(sList) sList.innerHTML=SD.map(([id,n])=>`<li class="sitem" data-d="${id}"><img src="../img/${id}.jpg" alt="${n}" loading="lazy"><b>${n}</b><span class="st">ยังมี</span></li>`).join("");
const STOCKSEQ=[["m3","low","เหลือ 3"],["m4","out","หมดแล้ว"],["m3","low","เหลือ 1"],["m3","out","หมดแล้ว"],["m2","low","เหลือ 2"],[null]];
let si=0;
loopWhileVisible($("#fStock"),()=>{ const [id,cls,txt]=STOCKSEQ[si++%STOCKSEQ.length]; const tap=$("#stockTap"); tap.classList.remove("on"); void tap.offsetWidth; tap.classList.add("on");
  if(!id){ $$(".sitem",sList).forEach(el=>{ el.className="sitem"; $(".st",el).textContent="ยังมี"; }); return; }
  const el=$(`[data-d="${id}"]`,sList); el.className="sitem "+cls; $(".st",el).textContent=txt; if(cls==="out"){ void el.offsetWidth; el.classList.add("flash"); } },2000);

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

// ---------- F4: AI group order + recall check ----------
const AIP=[["m5","ข้าวไก่ย่าง","โปรตีนสูง"],["m1","ข้าวมันไก่","ขายดีสุดของร้าน"],["m2","ข้าวไก่ทอด","ไม่เผ็ด"],["m1","ข้าวมันไก่","ร้านเดียวจบ"],["m1","ข้าวมันไก่","เลี่ยงถั่วลิสงแล้ว",1]];
let aiRun=0, prov="gemini";
async function runAI(){
  const my=++aiRun, alive=()=>my===aiRun;
  const ty=$("#aiType"), ppl=$("#aiPeople"), chk=$("#aiCheck"), cm=$("#aiCM"), fn=$("#cmFN").closest(".c");
  ty.textContent=""; ppl.innerHTML=""; chk.classList.remove("on"); $$("li",chk).forEach(l=>l.classList.remove("on")); cm.classList.remove("on"); fn.classList.remove("fixed");
  $$("[data-cm]",cm).forEach(b=>b.textContent="0"); $("#cmRec").textContent="0%"; $(".rec small",cm).textContent="Recall";
  const q="5 คน แพ้ถั่ว 1 คน งบคนละ 50 ไม่เผ็ด";
  for(let i=1;i<=q.length;i++){ if(!alive()) return; ty.textContent=q.slice(0,i); await wait(45); }
  await wait(350); if(!alive()) return;
  ppl.innerHTML=`<li class="aip"><span>${prov==="gemini"?"Gemini":"Claude Sonnet"} กำลังจัดเมนูจากร้านยินดี หอ 3</span></li>`;
  await wait(900); if(!alive()) return; ppl.innerHTML="";
  for(let i=0;i<AIP.length;i++){ const [id,n,why,alg]=AIP[i]; if(!alive()) return;
    ppl.insertAdjacentHTML("beforeend",`<li class="aip${alg?" alg":""}"><i>${i+1}</i><img src="../img/${id}.jpg" alt=""><span>${n}${alg?" <small style='opacity:.8'>คนที่ 5 แพ้ถั่วลิสง</small>":""}</span><span class="tag ${alg?"ok":""}" style="${alg?"":"background:rgba(255,255,255,.12);color:#fff"}">${why}</span></li>`); await wait(330); }
  await wait(400); if(!alive()) return; chk.classList.add("on");
  for(const li of $$("li",chk)){ await wait(330); if(!alive()) return; li.classList.add("on"); }
  await wait(500); if(!alive()) return; cm.classList.add("on");
  const t0=performance.now();
  await new Promise(res=>{ const f=now=>{ if(!alive()) return res(); const k=Math.min(1,(now-t0)/1000);
    $$("[data-cm]",cm).forEach(b=>b.textContent=Math.round(+b.dataset.cm*k)); $("#cmRec").textContent=Math.round(98*k)+"%"; k<1?requestAnimationFrame(f):res(); }; requestAnimationFrame(f); });
  await wait(1100); if(!alive()) return;
  fn.classList.add("fixed"); $("#cmFN").textContent="0"; $("#cmRec").textContent="100%"; $(".rec small",cm).textContent="หลังตรวจซ้ำ";
}
onView($("#fAI"),runAI,{t:.3});
$$("[data-replay=ai]").forEach(b=>b.onclick=runAI);
$$("[data-prov]").forEach(b=>b.onclick=()=>{ prov=b.dataset.prov; $$("[data-prov]").forEach(x=>x.setAttribute("aria-pressed",x===b)); runAI(); });

// ---------- F5: shop board ----------
const PEOPLE=[{c:"A-25",n:"ไรอั้น",img:"../img/ryan.jpg",d:"ข้าวมันไก่ แยกน้ำจิ้ม",eta:4},{c:"A-26",n:"มิ้นท์",ini:"ม",d:"ข้าวไก่ย่าง x2",eta:6},{c:"A-27",n:"แพรว",img:"../img/praew.jpg",d:"ข้าวขาหมู",alg:"แพ้กุ้ง",eta:3},{c:"A-28",n:"ภูมิ",ini:"ภ",d:"ข้าวไก่ทอด ห่อ",eta:8},{c:"A-29",n:"เจ",ini:"เ",d:"ข้าวหมูแดง",eta:5}];
const cols={}; $$(".bcol").forEach(c=>cols[c.dataset.col]=c);
const card=(p,cls)=>`<div class="ocard ${cls||""}" data-c="${p.c}"><div class="oh">${p.img?`<img src="${p.img}" alt="">`:`<span class="ini">${p.ini}</span>`}<div><b>${p.c}</b><small>${p.n} อีก ${p.eta} นาทีถึง</small></div></div><div class="od">${p.d}</div>${p.alg?`<span class="oal">${p.alg}</span>`:""}</div>`;
let pi=0, bmin=34;
if(cols.new){ cols.cook.insertAdjacentHTML("beforeend",card({c:"A-23",n:"ปอ",ini:"ป",d:"ข้าวหมูทอด",eta:2})); cols.ready.insertAdjacentHTML("beforeend",card({c:"A-22",n:"นัท",ini:"น",d:"ข้าวมันไก่ x2",eta:0})); cols.new.insertAdjacentHTML("beforeend",card({c:"A-24",n:"โอ๊ต",ini:"โ",d:"ข้าวไก่ย่าง",eta:7})); }
function move(from,to){ const list=$$(".ocard",cols[from]); const el=list[list.length-1]; if(!el) return; el.remove(); el.className="ocard moved"; cols[to].insertBefore(el,$(".ocard",cols[to])); }
let bphase=0;
loopWhileVisible($("#fBoard"),()=>{ const board=$("#fBoard");
  if(bphase++%2===0){ const p=PEOPLE[pi++%PEOPLE.length]; $("h4",cols.new).insertAdjacentHTML("afterend",card(p,"new"));
    const bell=document.createElement("div"); bell.className="bell"; bell.innerHTML=`${ic("bell",15)}ออเดอร์ใหม่ ${p.c}`; board.appendChild(bell); setTimeout(()=>bell.remove(),2100);
    bmin++; $("#bClock").textContent=`12:${bmin}`; if(bmin>=44) bmin=34; }
  else { const r=$$(".ocard",cols.ready); if(r.length>=2) r[r.length-1].animate([{opacity:1},{opacity:0,transform:"translateY(20px)"}],{duration:350}).onfinish=()=>r[r.length-1].remove();
    move("cook","ready"); setTimeout(()=>move("new","cook"),450); } },1700);

// ---------- F6: island + NFC ----------
const isl=$("#isl"), islTxt=$("#islTxt"), isBox=$("#fIsland"); let iphase=0;
const ISTEPS=[["ร้านรับแล้ว",1],["กำลังทำ",2],["พร้อมรับ",3],["tap"],["ok"],["reset"]];
loopWhileVisible(isBox,()=>{ const [txt,n]=ISTEPS[iphase++%ISTEPS.length];
  if(txt==="tap"){ isBox.classList.add("tap"); return; }
  if(txt==="ok"){ isBox.classList.add("ok"); $$(".ibar i",isl).forEach(i=>i.classList.add("on")); islTxt.textContent="รับแล้ว"; return; }
  if(txt==="reset"){ isBox.classList.remove("tap","ok"); $$(".ibar i",isl).forEach(i=>i.classList.remove("on")); isl.classList.remove("wide"); return; }
  $$(".ibar i",isl).forEach((i,k)=>i.classList.toggle("on",k<n)); islTxt.textContent=txt; isl.classList.add("wide"); setTimeout(()=>isl.classList.remove("wide"),1300); },1700);

// ---------- the bits that rise into place ----------
onView($("#layers"),()=>$("#layers").classList.add("play"));
onView($("#stairs"),()=>$("#stairs").classList.add("play"));

// ---------- live demo: real app in two frames, scaled to fit ----------
const demo=$("#demo");
function fit(box){ const f=box.querySelector("iframe"); if(!f) return; const w=+box.dataset.w, s=box.clientWidth/w; f.style.width=w+"px"; f.style.height=(box.clientHeight/s)+"px"; f.style.transform=`scale(${s})`; }
function startDemo(){ if(demo.classList.contains("on")) return; demo.classList.add("on");
  $$(".ifr",demo).forEach(box=>{ if(getComputedStyle(box.closest(".dphone,.dtv")).display==="none") return;
    const f=document.createElement("iframe"); f.src=box.dataset.src; f.title=box.closest(".dtv")?"จอร้านเดโม":"แอปเดโมบนมือถือ"; f.loading="lazy"; f.allow="fullscreen; autoplay"; box.appendChild(f); fit(box); new ResizeObserver(()=>fit(box)).observe(box); }); }
$("#demoStart")&&($("#demoStart").onclick=startDemo);
})();
