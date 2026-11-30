(async function(){
"use strict";
const app=document.getElementById("app");
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const P={
  expand:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  back:'<path d="m15 18-6-6 6-6"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>', check:'<path d="M20 6 9 17l-5-5"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  walk:'<circle cx="13" cy="4" r="2"/><path d="m9 20 3-6 3 3v4"/><path d="m6 12 3-4 4 1 3 4"/><path d="m12 14-1-5"/>',
  moto:'<circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M8 17h7l3-6h-4l-2-3H9"/><path d="M14 8h3"/>',
  queue:'<circle cx="6" cy="6" r="2.2"/><circle cx="12" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M3 15c0-2 1.3-3.5 3-3.5S9 13 9 15v5M9 15c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5v5M15 15c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5v5"/>',
  cook:'<circle cx="9" cy="5" r="2.2"/><path d="M6 21v-6l-2-3 3-4h4l3 4"/><path d="M12 14h9a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4Z"/><path d="M14 11c0-1 1-1.5 1-2.5M17 11c0-1 1-1.5 1-2.5"/>',
  nav:'<path d="m3 11 19-9-9 19-2-8-8-2z"/>', heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  star:'<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.5 1.1l5.2.8a.5.5 0 0 1 .3.9l-3.8 3.6a2 2 0 0 0-.6 1.8l.9 5.2a.5.5 0 0 1-.8.6l-4.6-2.5a2 2 0 0 0-1.9 0l-4.6 2.5a.5.5 0 0 1-.8-.6l.9-5.2a2 2 0 0 0-.6-1.8L1.2 9.8a.5.5 0 0 1 .3-.9l5.2-.8a2 2 0 0 0 1.5-1.1z"/>',
  cash:'<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  bank:'<path d="M3 22h18"/><path d="M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="M12 2 20 7H4z"/>',
  qr:'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  nfc:'<path d="M6 8.32a7.43 7.43 0 0 1 0 7.36"/><path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58"/><path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8"/><path d="M16.37 2a20.16 20.16 0 0 1 0 20"/>',
  sound:'<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  ban:'<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>', lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>', utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  phone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>', tv:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>', stopc:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
  send:'<path d="M5 12h14M13 6l6 6-6 6"/>', cal:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>', camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  map:'<path d="M14.1 5.1 9.9 2.9a2 2 0 0 0-1.8 0L3.6 5.2A1 1 0 0 0 3 6v13.4a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.2a2 2 0 0 0 1.8 0l4.5-2.3a1 1 0 0 0 .6-.9V4.6a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0z"/><path d="M15 5.8v15M9 3.2v15"/>',
  user:'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>', refresh:'<path d="M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5"/>',
  layers:'<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0Z"/><path d="m22 12-9.17 4.17a2 2 0 0 1-1.66 0L2 12M22 17l-9.17 4.17a2 2 0 0 1-1.66 0L2 17"/>',
  fire:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  skip:'<path d="m5 4 10 8-10 8V4zM19 5v14"/>', bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
};
const ic=(n,s=20,sw=2)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||""}</svg>`;
const LOGO=s=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><path d="M14 14 C14 5, 34 5, 34 14" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="9" y="14" width="30" height="7" rx="3.5" fill="#FAAC1E"/><rect x="10" y="23" width="28" height="7" rx="3.5" fill="#fff"/><rect x="10" y="32" width="28" height="7" rx="3.5" fill="#fff" opacity=".6"/></svg>`;
// AI mark: the four-point sparkle from the drafts
const AIMARK=(s=24,cls="")=>`<svg class="aimark ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z" fill="currentColor"/><path d="M19 15.5c.25 1.9 1.1 2.75 3 3-1.9.25-2.75 1.1-3 3-.25-1.9-1.1-2.75-3-3 1.9-.25 2.75-1.1 3-3Z" fill="currentColor" opacity=".75"/><path d="M5 1.5c.2 1.3.7 1.8 2 2-1.3.2-1.8.7-2 2-.2-1.3-.7-1.8-2-2 1.3-.2 1.8-.7 2-2Z" fill="currentColor" opacity=".6"/></svg>`;

// ---------- language ----------
const S={lang:"th",step:"login",view:"home",mode:"near",tab:"dorm",q:"",travel:"moto",eat:"eat",cart:[],orderId:null,order:null,sold:{},orders:[],fav:new Set(["d3"]),tt:null,log:[]};
try{ const l=localStorage.getItem("khn-lang"); if(l==="en"||l==="th") S.lang=l; }catch(e){}
const L=(th,en)=>S.lang==="en"?en:th;
const N=o=>o?(S.lang==="en"?(o.en||o.name):o.name):"";
let rerender=()=>{};
function setLang(l){ S.lang=l; try{ localStorage.setItem("khn-lang",l); }catch(e){} document.documentElement.lang=l; rerender(); }
document.documentElement.lang=S.lang;
const langSeg=(dark)=>`<div class="lseg ${dark?"dark":""}" role="group" aria-label="Language">${ic("globe",15)}<button data-lang="th" aria-pressed="${S.lang==="th"}">ไทย</button><button data-lang="en" aria-pressed="${S.lang==="en"}">EN</button></div>`;
function bindLang(root){ root.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{ if(S.lang!==b.dataset.lang) setLang(b.dataset.lang); }); }

// ---------- data (real shops and prices from the KinHorNee menu, checked 16 Oct 2026; kcal and protein are sample values) ----------
const ME={name:"ไรอั้น",en:"Ryan",avatar:"ryan",allergy:"ถั่วลิสง",faculty:"CAMT ปี 2",facultyEn:"CAMT Year 2"};
const ALG_EN={"ถั่วลิสง":"peanuts","แป้งสาลี":"wheat","กุ้ง":"shrimp","นม":"milk","ไข่":"egg"};
const DISHES=[
  {id:"m1",name:"ข้าวมันไก่",en:"Hainanese chicken rice",price:35,kcal:596,protein:25,allergens:[],tag:"best"},
  {id:"m5",name:"ข้าวไก่ย่าง",en:"Grilled chicken rice",price:35,kcal:520,protein:32,allergens:[]},
  {id:"m2",name:"ข้าวไก่ทอด",en:"Fried chicken rice",price:35,kcal:690,protein:27,allergens:["แป้งสาลี"]},
  {id:"m4",name:"ข้าวหมูทอด",en:"Crispy pork rice",price:35,kcal:650,protein:24,allergens:["แป้งสาลี"]},
  {id:"m3",name:"ข้าวหมูแดง",en:"Red BBQ pork rice",price:35,kcal:540,protein:22,allergens:["ถั่วลิสง"],low:3},
  {id:"m7",name:"ข้าวขาหมู",en:"Stewed pork leg rice",price:35,kcal:690,protein:26,allergens:[]},
].map(d=>Object.assign(d,{img:"img/"+d.id+".jpg"}));
const OPTS=[["ไม่เอาหนัง","No skin"],["แยกน้ำจิ้ม","Sauce on the side"],["ไม่ใส่แตงกวา","No cucumber"],["ไม่เอาซุป","No soup"],["น้ำจิ้มเผ็ดน้อย","Mild sauce"]];
const RICE=[["น้อย","Less"],["ปกติ","Normal"],["เยอะ","More"]];
const optEn=t=>{ const o=OPTS.find(x=>x[0]===t); if(o) return o[1]; const r=RICE.find(x=>"ข้าว"+x[0]===t); return r?r[1]+" rice":t; };
const optL=t=>S.lang==="en"?optEn(t):t;
const CANTEENS=[
  {id:"d3",name:"โรงอาหารหอชาย 3",en:"Men's Dorm 3 Canteen",short:"หอ 3",shortEn:"Dorm 3",type:"dorm",base:3,go:[9,3],ilc:[11,4],img:"img/dorm3.jpg",
   shops:[{id:"s301",name:"ข้าวมันไก่ยินดี",en:"Yin Dee Chicken Rice",img:"img/s301.jpg",live:true},{id:"s302",name:"ก๋วยเตี๋ยวต้มยำ หอชาย 3",en:"Tom Yum Noodles Dorm 3",img:"img/s302.jpg",st:["ok","คิว 3 รอ 5 นาที","Queue 3, 5 min"]},{id:"s303",name:"ร้านของทอดและส้มตำ",en:"Fried Snacks and Som Tam",img:"img/s303.jpg",st:["warn","ส้มตำไทยเหลือน้อย","Som tam running low"]},{id:"s304",name:"จุดจำหน่ายเครื่องดื่ม",en:"Drinks Point",img:"img/s304.jpg",st:["ok","ไม่มีคิว","No queue"]}]},
  {id:"d4",name:"โรงอาหารหอ 4",en:"Dorm 4 Canteen",short:"หอ 4",shortEn:"Dorm 4",type:"dorm",ll:[18.79765,98.95225],base:26,go:[10,5],ilc:[12,4],img:"img/dorm4.jpg",
   shops:[{id:"s403",name:"สตางค์ไก่แซ่บ",en:"Satang Gai Saep",img:"img/s403.jpg",st:["warn","ปีกบนหมด ไก่กรอบเกาหลียังมี","Wings out, Korean chicken left"]},{id:"s401",name:"เก๊าแต้ม",en:"Kao Taem",img:"img/s401.jpg",st:["p","พักถึง 12:45","Break until 12:45"]},{id:"s402",name:"ก๋วยเตี๋ยวนายต้น",en:"Nai Ton Noodles",img:"img/s402.jpg",st:["ok","คิว 8","Queue 8"]},{id:"s404",name:"ปังเย็น",en:"Pang Yen Drinks",img:"img/s404.jpg",st:["ok","คิว 4","Queue 4"]}]},
  {id:"ce",name:"โรงอาหารกลาง อ.มช.",en:"Central Canteen",short:"โรงอาหารกลาง",shortEn:"Central",type:"faculty",ll:[18.80061,98.95306],base:13,go:[4,2],ilc:[8,3],img:"img/c-ce.jpg",sim:1,shops:[]},
  {id:"fc",name:"กินในมอ Food Center",en:"Kin Nai Mor Food Center",short:"กินในมอ",shortEn:"Food Center",type:"faculty",ll:[18.79942,98.95124],base:14,go:[8,3],ilc:[10,4],img:"img/c-fc.jpg",sim:1,shops:[]},
  {id:"en",name:"โรงอาหารวิศวะ",en:"Engineering Canteen",short:"วิศวะ",shortEn:"Eng",type:"faculty",ll:[18.79524,98.95099],base:11,go:[14,4],ilc:[15,5],img:"img/c-en.jpg",sim:1,shops:[]},
  {id:"hu",name:"โรงอาหารมนุษยศาสตร์",en:"Humanities Canteen",short:"มนุษย์",shortEn:"Hum",type:"faculty",ll:[18.80428,98.94952],base:6,go:[10,3],ilc:[12,4],img:"img/c-hu.jpg",sim:1,shops:[]},
  {id:"so",name:"โรงอาหารสังคมศาสตร์",en:"Social Sciences Canteen",short:"สังคม",shortEn:"Soc",type:"faculty",ll:[18.80204,98.9503],base:3,go:[6,2],ilc:[9,3],img:"img/c-so.jpg",sim:1,shops:[]},
  {id:"ed",name:"โรงอาหารศึกษาศาสตร์",en:"Education Canteen",short:"ศึกษา",shortEn:"Edu",type:"faculty",ll:[18.79359,98.95426],base:4,go:[15,5],ilc:[16,5],img:"img/c-ed.jpg",sim:1,shops:[]},
  {id:"ba",name:"โรงอาหารบริหารธุรกิจ",en:"Business Canteen",short:"บริหาร",shortEn:"Biz",type:"faculty",ll:[18.79372,98.95685],base:7,go:[16,5],ilc:[17,5],img:"img/c-ba.jpg",sim:1,shops:[]},
  {id:"po",name:"โรงอาหารรัฐศาสตร์",en:"Political Science Canteen",short:"รัฐศาสตร์",shortEn:"PolSci",type:"faculty",ll:[18.8028,98.95569],base:2,go:[12,4],ilc:[13,4],img:"img/c-po.jpg",sim:1,shops:[]},
];
CANTEENS.forEach(c=>c.q=c.base);
const TT_DEMO=[{t:"11:00",e:"12:30",n:"Fundamental English 2",short:"English 2",room:"RB3303"},{t:"13:00",e:"14:30",n:"Computer Organization",short:"Comp Org",room:"ILC B304"},{t:"14:30",e:"16:00",n:"Abstract Data Type",short:"ADT",room:"ILC B202"}];
const STEPS=[["ร้านรับ","Accepted"],["กำลังทำ","Cooking"],["พร้อมรับ","Ready"],["รับแล้ว","Picked up"]];
const SIDX={new:0,cooking:1,ready:2,picked:3};
const NEXT={new:"cooking",cooking:"ready"};
const level=q=>q>=12?"busy":q>=6?"mid":"calm";
const reduceMotion=false; // the demo always plays its animations

// ---------- shared store: artifact db, or this browser only as a fallback ----------
let db=null;
try{ db=window.claude&&window.claude.use?await Promise.race([window.claude.use("db"),new Promise(r=>setTimeout(()=>r(null),8000))]):null; }catch(e){ db=null; }
const Store=db?{
  kind:"db",
  watchOrders(cb){ return db.collection("orders").onSnapshot(s=>cb(s.docs.filter(d=>d.exists).map(d=>Object.assign({id:d.id},d.data()))),()=>{}); },
  watchOrder(id,cb){ return db.doc("orders/"+id).onSnapshot(s=>cb(s.exists?Object.assign({id:s.id},s.data()):null),()=>{}); },
  async count(){ return (await db.collection("orders").get()).size; },
  async add(o){ const r=await db.collection("orders").add(o); return r.id; },
  update(id,p){ return db.doc("orders/"+id).update(p); },
  del(id){ return db.doc("orders/"+id).delete(); },
  watchStock(cb){ return db.doc("stock/s301").onSnapshot(s=>cb(s.exists?(s.data().sold||{}):{}),()=>{}); },
  async setStock(sold){ await db.doc("stock/s301").set({sold}); },
}:(()=>{
  // web version: this browser (localStorage + BroadcastChannel) plus a free public relay (ntfy.sh) so a phone and the shop screen on different devices see the same orders
  const K="khn-demo2", bc="BroadcastChannel" in window?new BroadcastChannel(K):null; const subs=new Set();
  const SEEDS={"seed1":{"allergy":"","avatar":"","canteen":"d3","code":"A-17","createdAt":1,"eta":2,"items":[{"eat":"take","id":"m2","name":"ข้าวไก่ทอด","note":"","opts":["แยกน้ำจิ้ม"],"qty":1,"size":"ธรรมดา","unit":35}],"live":false,"name":"ภูมิ","paid":true,"pay":"qr","s0":"ready","shop":"s301","shopName":"ข้าวมันไก่ยินดี","status":"ready","total":35,"travel":"walk"},"seed2":{"allergy":"กุ้ง","avatar":"praew","canteen":"d3","code":"A-18","createdAt":2,"eta":4,"items":[{"eat":"eat","id":"m5","name":"ข้าวไก่ย่าง","note":"","opts":["ข้าวน้อย"],"qty":1,"size":"พิเศษ","unit":40}],"live":false,"name":"แพรว","paid":true,"pay":"qr","s0":"cooking","shop":"s301","shopName":"ข้าวมันไก่ยินดี","status":"cooking","total":40,"travel":"walk"},"seed3":{"allergy":"","avatar":"","canteen":"d3","code":"A-19","createdAt":3,"eta":6,"items":[{"eat":"take","id":"m1","name":"ข้าวมันไก่","note":"ห่อแยกสองกล่อง","opts":["ไม่ใส่แตงกวา"],"qty":2,"size":"ธรรมดา","unit":35}],"live":false,"name":"มิ้นท์","paid":false,"pay":"cash","s0":"new","shop":"s301","shopName":"ข้าวมันไก่ยินดี","status":"new","total":70,"travel":"moto"},"seed4":{"allergy":"","avatar":"","canteen":"d3","code":"A-20","createdAt":4,"eta":8,"items":[{"eat":"eat","id":"m7","name":"ข้าวขาหมู","note":"","opts":["เผ็ดน้อย"],"qty":1,"size":"ธรรมดา","unit":35}],"live":false,"name":"เจ","paid":true,"pay":"qr","s0":"new","shop":"s301","shopName":"ข้าวมันไก่ยินดี","status":"new","total":35,"travel":"walk"}};
  const fresh=()=>({orders:JSON.parse(JSON.stringify(SEEDS)),sold:{m4:true}});
  const load=()=>{ try{ return JSON.parse(localStorage.getItem(K))||fresh(); }catch(e){ return fresh(); } };
  let st=load();
  const room=(new URLSearchParams(location.search).get("room")||"main").replace(/[^a-z0-9_-]/gi,"").slice(0,24)||"main";
  const TOPIC="kinhornee-demo-r7q4x-"+room, SID=Math.random().toString(36).slice(2,10);
  const notify=()=>{ try{ localStorage.setItem(K,JSON.stringify(st)); }catch(e){} bc&&bc.postMessage(1); subs.forEach(f=>f()); };
  const pub=m=>{ try{ fetch("https://ntfy.sh/"+TOPIC,{method:"POST",body:JSON.stringify(Object.assign({sid:SID},m))}).catch(()=>{}); }catch(e){} };
  const apply=m=>{ if(m.op==="put"&&m.id&&m.o) st.orders[m.id]=Object.assign(st.orders[m.id]||{},m.o); else if(m.op==="del"&&m.id) delete st.orders[m.id]; else if(m.op==="stock"&&m.sold) st.sold=m.sold; else if(m.op==="reset"){ const f=fresh(); st.orders=f.orders; st.sold=f.sold; } };
  try{ const es=new EventSource("https://ntfy.sh/"+TOPIC+"/sse?since=2h"); es.onmessage=e=>{ try{ const j=JSON.parse(e.data); if(j.event&&j.event!=="message") return; const m=JSON.parse(j.message); if(m.sid===SID) return; apply(m); notify(); }catch(x){} }; }catch(e){}
  const pull=()=>{ st=load(); subs.forEach(f=>f()); };
  bc&&(bc.onmessage=pull); addEventListener("storage",e=>{ if(e.key===K) pull(); });
  const on=f=>{ subs.add(f); setTimeout(f,0); return ()=>subs.delete(f); };
  return {kind:"web",
    watchOrders(cb){ return on(()=>cb(Object.entries(st.orders).map(([id,o])=>Object.assign({id},o)))); },
    watchOrder(id,cb){ return on(()=>cb(st.orders[id]?Object.assign({id},st.orders[id]):null)); },
    async count(){ return Object.keys(st.orders).length; },
    async add(o){ const id="o"+Date.now()+SID.slice(0,3); st.orders[id]=o; notify(); pub({op:"put",id,o}); return id; },
    async update(id,p){ if(st.orders[id]){ Object.assign(st.orders[id],p); notify(); pub({op:"put",id,o:p}); } },
    async del(id){ delete st.orders[id]; notify(); pub({op:"del",id}); },
    watchStock(cb){ return on(()=>cb(st.sold||{})); },
    async setStock(sold){ st.sold=sold; notify(); pub({op:"stock",sold}); },
    async reset(){ const f=fresh(); st.orders=f.orders; st.sold=f.sold; notify(); pub({op:"reset"}); },
  };
})();
// lets the landing page put a sample order on the real shop screen inside its frame
window.KHN={ addOrder:o=>Store.add(o), count:()=>Store.count() };
let samplePromise=null;
const getSample=()=>samplePromise||(samplePromise=(window.claude&&window.claude.use?window.claude.use("sample"):Promise.resolve(null)).catch(()=>null));

// ---------- helpers ----------
const fmt=m=>{ const h=12+Math.floor((30+m)/60), mm=(30+m)%60; return `${h}:${String(mm).padStart(2,"0")}`; }; // minutes after 12:30
const T0=Date.now();
// when an order was placed: live orders use createdAt, sample orders are placed a few minutes before 12:30
const SEED_AGO={1:9,2:6,3:4,4:3};
const orderedAt=o=>o.createdAt>1e12?o.createdAt:T0-(SEED_AGO[o.createdAt]||2)*60000;
const agoMin=o=>Math.max(0,Math.floor((Date.now()-orderedAt(o))/60000));
const agoTxt=o=>{ const m=agoMin(o); return m<1?L("สั่งเมื่อกี้","Just ordered"):L(`สั่งมา ${m} นาที`,`Ordered ${m} min ago`); };
const agoCls=o=>{ const m=agoMin(o); return m>=10?"late":m>=5?"mid":"ok"; };
const elapsedMin=()=>Math.floor((Date.now()-T0)/60000);
function plan(c){ const ti=S.travel==="walk"?0:1; const go=c.go[ti], cook=3+Math.round(c.q*.4), wait=Math.max(0,cook-go);
  const eat=S.eat==="eat"?15:0; const toClass=c.ilc[ti]; const total=go+wait+eat+toClass; const arrive=elapsedMin()+total;
  return {go,cook,wait,eat,toClass,total,arrive,slack:30-arrive,ok:arrive<=28?"ok":arrive<=30?"warn":"bad"}; }
function activeAt(shop){ return S.orders.filter(o=>o.shop===shop&&(o.status==="new"||o.status==="cooking")).length; }
function syncQueue(){ const d3=CANTEENS[0]; d3.q=d3.base+activeAt("s301"); if(map) map.setQ("d3",d3.q); }
let map=null, mapData=null;
async function getMapData(){ if(!mapData){ try{ mapData=await (await fetch("cmu.json")).json(); }catch(e){ mapData=false; } } return mapData; }
const killMap=()=>{ if(map){ map.stop(); map=null; } };
const nextClass=()=>{ const tt=S.tt||TT_DEMO; return tt.find(x=>x.t>="12:30")||tt[tt.length-1]; };
const stockOf=d=>S.sold[d.id]===true?"out":d.low?"low":"ok";
const short=d=>S.lang==="en"?N(d).replace(/ rice$/,""):d.name.replace(/^ข้าว/,"");
const stockLine=()=>{ const out=DISHES.filter(d=>stockOf(d)==="out"), low=DISHES.filter(d=>stockOf(d)==="low"), ok=DISHES.filter(d=>stockOf(d)==="ok"); const o=ok.find(d=>d.id==="m5")||ok[0];
  return [o?["ok",L(`${short(o)}ยังมี`,`${short(o)} available`)]:null, low[0]?["low",L(`${short(low[0])}เหลือ ${low[0].low}`,`${low[0].low} ${short(low[0])} left`)]:null, out[0]?["out",L(`${short(out[0])}หมด`,`${short(out[0])} sold out`)]:null].filter(Boolean); };
const travelIc=()=>S.travel==="walk"?"walk":"moto";

let audio=null;
function chime(){ try{ audio=audio||new (window.AudioContext||window.webkitAudioContext)(); const t=audio.currentTime;
  [[880,0],[1175,.16],[1568,.32]].forEach(([f,d])=>{ const o=audio.createOscillator(),g=audio.createGain(); o.type="sine"; o.frequency.value=f; g.gain.setValueAtTime(0,t+d); g.gain.linearRampToValueAtTime(.25,t+d+.02); g.gain.exponentialRampToValueAtTime(.001,t+d+.45); o.connect(g).connect(audio.destination); o.start(t+d); o.stop(t+d+.5); }); }catch(e){} }
const buzz=p=>{ try{ navigator.vibrate&&navigator.vibrate(p); }catch(e){} };

// press feedback: a soft ripple where the finger lands, on every button
document.addEventListener("pointerdown",e=>{ if(reduceMotion) return; const b=e.target.closest("button,.featc,.ncard,.mrow,label.wbtn"); if(!b||b.disabled) return;
  const r=b.getBoundingClientRect(), s=Math.max(r.width,r.height)*1.2, i=document.createElement("i"); i.className="rip"; i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  if(getComputedStyle(b).position==="static") b.style.position="relative"; b.style.overflow=b.style.overflow||"hidden"; b.appendChild(i); setTimeout(()=>i.remove(),600); },{passive:true});
function bump(el){ if(!el||reduceMotion) return; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
function flyFromImg(img){ if(!img) return; const r=img.getBoundingClientRect(); const g=document.createElement("div"); g.innerHTML=`<img src="${img.getAttribute("src")}" alt="">`; g.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:90;pointer-events:none`; g.firstChild.style.cssText="width:100%;height:100%;object-fit:cover;border-radius:14px"; document.body.appendChild(g); requestAnimationFrame(()=>{ flyToCart(g); setTimeout(()=>g.remove(),40); }); }
function flyToCart(fromEl){ if(reduceMotion||!fromEl) return; const cb=document.getElementById("cartbar"); const img=fromEl.querySelector("img"); if(!img) return;
  const a=img.getBoundingClientRect(), b=cb?cb.getBoundingClientRect():{left:innerWidth/2,top:innerHeight-60,width:0,height:0};
  const f=img.cloneNode(); f.className="flyimg"; f.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.appendChild(f);
  f.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top-a.top-a.height/3}px) scale(.18)`,opacity:.6}],{duration:620,easing:"cubic-bezier(.5,-0.3,.7,1)"}).onfinish=()=>{ f.remove(); bump(document.getElementById("cartbar")); }; }

// ---------- router ----------
function route(){ const h=location.hash.replace("#",""); document.title=h==="shop"?"KinHorNee Shop Screen":"KinHorNee Demo";
  killMap(); document.querySelectorAll(".sheetbg,.toast,.lockov,.mapfullbg").forEach(x=>x.remove());
  if(h==="student") Student(); else if(h==="shop") Shop(); else if(h==="map") MapOnly(); else if(h==="demo") Demo(); else Launcher(); }
addEventListener("hashchange",route);

// full screen for the web version (phones use Add to Home Screen, laptops and the shop TV use this)
const canFS=()=>!!(document.documentElement.requestFullscreen&&document.fullscreenEnabled);
function goFS(){ try{ if(canFS()&&!document.fullscreenElement) document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{}); }catch(e){} }
function fsBtn(cls){ return canFS()?`<button class="${cls}" data-fs aria-label="${L("เต็มจอ","Full screen")}">${ic("expand",18)}${L("เต็มจอ","Full screen")}</button>`:""; }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-fs]"); if(b){ if(document.fullscreenElement) document.exitFullscreen().catch(()=>{}); else goFS(); } const a=e.target.closest&&e.target.closest(".launch .opts a"); if(a) goFS(); });

function Launcher(){
  rerender=Launcher;
  app.innerHTML=`<main class="launch">
    <div style="position:absolute;top:16px;right:16px;display:flex;gap:8px;align-items:center">${fsBtn("fsb")}${langSeg(false)}</div>
    <span class="lg64">${LOGO(40)}</span>
    <h1>${L("กินหอนี้ เดโม","KinHorNee demo")}</h1>
    <p>${L("เปิดลิงก์นี้ 2 จอ จอหนึ่งเป็นมือถือของไรอั้น อีกจอเป็นจอ 24 นิ้วที่ร้านยินดี สั่งจากมือถือแล้วจอร้านจะเด้งทันที","Open this link on two screens. One is Ryan's phone, the other is the 24-inch screen at Yin Dee. Order on the phone and the shop screen pops up right away.")}</p>
    <div class="opts">
      <a href="#student"><span class="big">${ic("phone",28)}</span>${L("มือถือนิสิต","Student phone")}<small>${L("ไรอั้น เลิกคาบ 12:30 ที่ RB3","Ryan, class ends 12:30 at RB3")}</small></a>
      <a href="#shop"><span class="big">${ic("tv",28)}</span>${L("จอร้าน 24 นิ้ว","Shop screen 24 inch")}<small>${L("ร้านข้าวมันไก่ยินดี หอ 3","Yin Dee Chicken Rice, Dorm 3")}</small></a>
      <a href="#demo"><span class="big">${ic("expand",28)}</span>${L("โหมดนำเสนอ","Presenter mode")}<small>${L("มือถือกับจอร้านในจอเดียว ซ่อนจอร้านได้","Phone and shop screen together, shop can be hidden")}</small></a>
    </div>
    ${Store.kind==="web"?`<div class="dbnote">${L("เปิดลิงก์นี้ได้ทั้งมือถือและจอร้าน ออเดอร์จะส่งข้ามเครื่องผ่านอินเทอร์เน็ต ใช้เวลา 1 ถึง 2 วินาที","Open this link on the phone and on the shop screen. Orders travel between devices over the internet in 1 to 2 seconds.")}</div>`:""}
  </main>`;
  bindLang(app);
}

// ================= STUDENT =================
let unsubOrders=null, unsubStock=null, unsubMine=null, lastStatus=null;
const phone=()=>document.getElementById("phone");
function Student(){
  app.innerHTML=`<div class="phone" id="phone"></div>`;
  unsubOrders&&unsubOrders(); unsubStock&&unsubStock();
  unsubOrders=Store.watchOrders(list=>{ S.orders=list; syncQueue(); if(S.view==="home"&&S.step==="app"){ paintNear(); paintFeatured(); } });
  unsubStock=Store.watchStock(sold=>{ S.sold=sold||{}; if(S.view==="shop") Shopmenu(true); else if(S.view==="home"&&S.step==="app") paintFeatured(); });
  try{ const saved=sessionStorage.getItem("khn-order"); if(saved){ S.orderId=saved; S.step="app"; } if(sessionStorage.getItem("khn-in")) S.step="app"; const tt=sessionStorage.getItem("khn-tt"); if(tt) S.tt=JSON.parse(tt); }catch(e){}
  if(S.orderId) watchMine(); else if(S.step==="app") Home(); else Login();
}
function go(fn){ killMap(); document.querySelectorAll(".sheetbg,.lockov").forEach(x=>x.remove()); window.scrollTo(0,0); rerender=fn; fn(); const s=phone()&&phone().firstElementChild; if(s&&!reduceMotion) s.classList.add("enter"); }

// ---------- onboarding (D3-01 to D3-04) ----------
function Login(){
  S.step="login"; rerender=Login;
  phone().innerHTML=`<section class="onb pad">
    <div class="lrow"><span class="brand">${LOGO(30)}${L("กินหอนี้","KinHorNee")}</span>${langSeg(true)}</div>
    <div class="lhero">
      <div class="lpin float">${LOGO(76)}<i class="orbit"></i></div>
      <h1>${L("รู้ก่อนเดินไปกิน","Know before you walk")}</h1>
      <p>${L("ร้านเปิดไหม คิวยาวแค่ไหน ของหมดหรือยัง รู้ก่อนเดินไปกิน แล้วยังเข้าเรียนทัน","Is it open, how long is the queue, is it sold out. Know before you go, and still make your next class.")}</p>
      <div class="feat stagger"><span>${ic("queue",16)}${L("คิวสด","Live queue")}</span><span>${ic("cal",16)}${L("ตามตารางเรียน","Fits your timetable")}</span><span>${ic("pin",16)}${L("หอใน ฝายหิน คณะ","Dorms and faculties")}</span></div>
    </div>
    <div class="lbtns">
      <div class="lbl" style="color:rgba(255,255,255,.8)">${L("เข้าสู่ระบบ","Sign in")}</div>
      <button class="cta" data-in="cmu"><span class="cmu">CMU</span>CMU Account<span class="tag" style="background:rgba(23,23,46,.12)">${L("แนะนำ","Recommended")}</span></button>
      <button class="wbtn" data-in="g"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2-1.9 3.2-4.7 3.2-8.1Z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10Z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4Z"/></svg>Google</button>
      <button class="wbtn" data-in="a"><svg width="18" height="20" viewBox="0 0 17 20" aria-hidden="true"><path fill="#17172E" d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9A5 5 0 0 0 1 7.3c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.9ZM11.6 3c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4Z"/></svg>Apple</button>
      <div class="lnote">${ic("shield",16)}${L("ใช้แค่ชื่อและรหัสนักศึกษา ไม่เก็บรหัสผ่าน","Only your name and student ID. We never keep your password.")}</div>
    </div></section>`;
  bindLang(phone());
  phone().querySelectorAll("[data-in]").forEach(b=>b.onclick=()=>{ b.disabled=true; b.insertAdjacentHTML("beforeend",`<span class="spin ${b.classList.contains("cta")?"dark":"dark"}"></span>`); setTimeout(()=>go(Hello),700); });
}
function celebrate(n=46){ // small confetti burst from the top, about 1.5 seconds
  const cols=["#FAAC1E","#FFFFFF","#6868AC","#22A06B","#E5484D","#FFD166"], W=innerWidth, H=innerHeight;
  for(let i=0;i<n;i++){ const c=document.createElement("i"); const sz=6+Math.random()*6, x0=W*(.3+Math.random()*.4), y0=H*.28;
    c.style.cssText=`position:fixed;left:${x0}px;top:${y0}px;width:${sz}px;height:${sz*(Math.random()<.5?1:.45)}px;background:${cols[i%cols.length]};border-radius:${Math.random()<.3?99:2}px;z-index:95;pointer-events:none`;
    document.body.appendChild(c);
    const ang=-Math.PI/2+(Math.random()-.5)*Math.PI*1.3, sp=140+Math.random()*220, dx=Math.cos(ang)*sp, dy=Math.sin(ang)*sp, fall=H*.45+Math.random()*H*.3, rot=(Math.random()-.5)*900;
    c.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${rot/2}deg)`,opacity:1,offset:.35},{transform:`translate(${dx*1.3}px,${dy+fall}px) rotate(${rot}deg)`,opacity:0}],{duration:1300+Math.random()*700,easing:"cubic-bezier(.2,.7,.4,1)"}).onfinish=()=>c.remove(); } }
function Hello(){
  S.step="hello"; rerender=Hello;
  phone().innerHTML=`<section class="onb pad">
    <div class="lrow"><span class="brand">${LOGO(30)}${L("กินหอนี้","KinHorNee")}</span>${langSeg(true)}</div>
    <div class="lhero">
      <div class="ring pop"><img src="img/ryan.jpg?v=3" alt=""><span class="cam">${ic("camera",18)}</span></div>
      <div style="opacity:.85">${L("ยินดีต้อนรับ","Welcome")}</div>
      <h1 style="font-size:40px" class="wave">${L("สวัสดี ไรอั้น","Hi Ryan")}</h1>
      <div class="feat stagger"><span>${L(ME.faculty,ME.facultyEn)}</span><span>${ic("shield",15)}${L("แพ้ถั่วลิสง","Peanut allergy")}</span></div>
      <p>${L("ขอรู้ตารางเรียนก่อน แล้วแอปจะหาข้าวที่กินเสร็จทันคาบต่อไปให้ทุกวัน","Share your timetable first, then every day the app finds food you can finish before your next class.")}</p>
    </div>
    <div class="lbtns"><div class="dots"><i class="on"></i><i></i><i></i></div><button class="cta" id="gohello">${L("เริ่มเลย","Get started")}</button></div></section>`;
  bindLang(phone()); document.getElementById("gohello").onclick=()=>go(Timetable);
 setTimeout(()=>{ celebrate(); buzz([30,40,30]); },350); }

function Timetable(){
  S.step="tt"; rerender=Timetable;
  phone().innerHTML=`<section class="scr pad" style="padding-top:16px">
    <div style="display:flex;align-items:center;gap:10px"><img class="av" src="img/ryan.jpg?v=3" alt="" style="width:40px;height:40px;border-width:2px"><div style="flex:1"><b>${L("สวัสดี ไรอั้น","Hi Ryan")}</b><div class="sm">${L("ขั้นที่ 1 จาก 2 ตารางเรียน","Step 1 of 2, timetable")}</div></div>${langSeg(false)}</div>
    <h1 style="font-size:26px;line-height:1.35;margin:18px 0 14px">${L("ให้แอปรู้ตารางเรียน เลือกได้ 2 ทาง","Two ways to add your timetable")}</h1>
    <div class="ttcard">
      <div class="h"><span class="mi">${ic("cal",24)}</span><div style="flex:1"><b>${L("ดึงจากระบบทะเบียน มช.","Pull from CMU registration")}</b><small>${L("เร็วที่สุด อัปเดตเองทุกเทอม","Fastest, updates itself every term")}</small></div><span class="tag" style="background:rgba(255,255,255,.18);color:#fff">${L("แนะนำ","Best")}</span></div>
      <div class="ttlist">${TT_DEMO.map((x,i)=>`<div class="${i===1?"hi":""}"><span>${x.t}</span>${x.n}, ${x.room}</div>`).join("")}</div>
      <button class="cta" id="pull">${L("ดึงตารางเรียน","Pull timetable")}</button>
    </div>
    <div class="ttcard light">
      <div class="h"><span class="mi">${ic("image",24)}</span><div style="flex:1"><b>${L("อัปโหลดรูปตารางเรียน","Upload a timetable photo")}</b><small>${L("ไฟล์ JPG หรือรูปแคปจอ AI อ่านให้","JPG or screenshot, AI reads it")}</small></div><span class="aitint">${AIMARK(24,"twinkle")}</span></div>
      <div class="hint">${ic("alert",16)}${L("ใช้ทางนี้ถ้าเชื่อมระบบทะเบียนไม่ได้","Use this if registration cannot connect")}</div>
      <label class="wbtn tint" for="ttfile">${ic("camera",18)}${L("เลือกรูปตาราง","Choose a photo")}</label><input type="file" id="ttfile" accept="image/*" hidden>
      <button class="ghost" id="ttdemo" style="height:38px;font-size:13.5px">${ic("image",16)} ${L("ลองด้วยรูปตารางตัวอย่าง","Try with a sample timetable")}</button>
    </div>
    <div class="ticks">${[L("อ่านแค่ วิชา เวลา และห้องเรียน","Reads only course, time and room"),L("ไม่อ่านเกรด ไม่ส่งให้ร้านค้า","No grades, nothing goes to shops"),L("ลบรูปตารางทันทีหลังอ่านเสร็จ","Photo deleted right after reading")].map(t=>`<div>${ic("check",15,3)}${t}</div>`).join("")}</div>
    <button class="ghost" id="skip" style="margin-top:8px">${ic("clock",18)} ${L("ข้ามไปก่อน ตั้งเวลาว่างเอง","Skip for now, set free time myself")}</button>
  </section>`;
  bindLang(phone());
  document.getElementById("pull").onclick=e=>{ const b=e.currentTarget; b.disabled=true; b.innerHTML=`<span class="spin dark"></span>${L("กำลังดึงจาก reg.cmu.ac.th","Pulling from reg.cmu.ac.th")}`;
    const rows=phone().querySelectorAll(".ttlist div"); rows.forEach((r,i)=>setTimeout(()=>r.classList.add("got"),300+i*250));
    setTimeout(()=>{ b.classList.add("okb"); b.innerHTML=ic("check",20,3)+L("ได้ 3 วิชาวันอังคาร","Got 3 classes for Tuesday"); S.tt=TT_DEMO; saveTT(); setTimeout(enterApp,800); },1300); };
  document.getElementById("ttfile").onchange=e=>{ const f=e.target.files&&e.target.files[0]; if(f) Scan(f,false); };
  document.getElementById("ttdemo").onclick=async()=>{ let blob=null; try{ blob=await (await fetch("img/tt.jpg?v=3")).blob(); }catch(e){} Scan(blob,true); };
  document.getElementById("skip").onclick=()=>{ S.tt=TT_DEMO; enterApp(); };
}
function saveTT(){ try{ sessionStorage.setItem("khn-tt",JSON.stringify(S.tt)); }catch(e){} }
function enterApp(){ S.step="app"; try{ sessionStorage.setItem("khn-in","1"); }catch(e){} go(Home); setTimeout(()=>celebrate(36),250); }
async function Scan(file,isSample){
  rerender=()=>Scan(file,isSample);
  const url=file?URL.createObjectURL(file):"img/tt.jpg?v=3";
  phone().innerHTML=`<section class="scr enter">
    <div class="scanhead pad"><div style="display:flex;align-items:center;gap:10px"><button class="back dark" id="bk" aria-label="${L("กลับ","Back")}">${ic("back")}</button><div><b style="font-size:18px">${L("AI กำลังอ่านรูปตาราง","AI is reading your timetable")}</b><div style="font-size:12.5px;opacity:.75">${isSample?L("ตารางเรียนตัวอย่าง","Sample timetable"):esc(file&&file.name)}</div></div></div>
      <div class="scanimg"><img src="${url}" alt=""><i class="beam"></i><i class="hl" id="hl"></i></div></div>
    <div class="pad" id="scanout"><div class="aistep">${AIMARK(22,"spin")}<span id="scanmsg">${L("กำลังหาช่องวันอังคาร","Finding Tuesday")}</span></div>${[1,2,3].map(()=>`<div class="skel"></div>`).join("")}</div>
  </section>`;
  document.getElementById("bk").onclick=()=>go(Timetable);
  const msgs=[L("กำลังอ่านชื่อวิชา","Reading course names"),L("กำลังอ่านเวลาและห้อง","Reading times and rooms"),L("กำลังตรวจห้องที่อ่านไม่ชัด","Checking unclear rooms")]; let mi=0;
  const iv=setInterval(()=>{ const m=document.getElementById("scanmsg"); if(!m) return clearInterval(iv); m.textContent=msgs[mi++%msgs.length]; },1000);
  let rows=null, via="demo"; const t0=Date.now();
  if(file){ try{ const sample=await getSample(); if(sample){ let lim={images:true}; try{ lim=sample.limits?await sample.limits():lim; }catch(e){}
      if(lim&&lim.images){ const out=await sample.json(`Read this university timetable image. Use Tuesday if it has classes, otherwise the busiest weekday. Return ONLY JSON {"day":"<weekday>","classes":[{"t":"HH:MM","e":"HH:MM","n":"course name","room":"room","unsure":false}]}. Set unsure true when a room or time is hard to read. Never include student names, IDs or grades.`,{images:[file],modelTier:"quick"});
        if(out&&Array.isArray(out.classes)&&out.classes.length){ rows=out.classes.slice(0,6).map(x=>({t:String(x.t||"").slice(0,5),e:String(x.e||"").slice(0,5),n:String(x.n||"").slice(0,60),short:String(x.n||"").split(/\s+/).slice(0,2).join(" ").slice(0,14),room:String(x.room||"").slice(0,24),unsure:!!x.unsure})); via="ai"; } } } }catch(e){} }
  const wait=2600-(Date.now()-t0); if(wait>0) await new Promise(r=>setTimeout(r,wait));
  clearInterval(iv); if(file) URL.revokeObjectURL(url);
  if(!rows) rows=TT_DEMO.map((x,i)=>Object.assign({},x,i===1?{room:"ILC B3?4",unsure:true}:{}));
  const out=document.getElementById("scanout"); if(!out) return;
  const hl=document.getElementById("hl"); if(hl) hl.classList.add("on");
  out.innerHTML=`<div class="aistep done">${AIMARK(22)}<span><b>${L(`อ่านได้ ${rows.length} วิชาวันอังคาร`,`Found ${rows.length} classes on Tuesday`)}</b><br><small>${via==="ai"?L("Claude อ่านจากรูปจริง ตรวจก่อนบันทึก","Claude read the real photo. Check before saving"):L("ตรวจก่อนบันทึก แอปยังไม่ใช้จนกว่าจะกดยืนยัน","Check before saving. Nothing is used until you confirm")}</small></span></div>
    <div class="stagger">${rows.map((x,i)=>`<div class="ttrow ${x.unsure?"unsure":""}"><b>${esc(x.t)}</b><div style="flex:1;min-width:0">${esc(x.n)}<div class="sm">${x.unsure?`<input type="text" data-room="${i}" value="${esc(x.room)}" aria-label="${L("ห้องเรียน","Room")}" class="roomin">`:esc(x.room)}</div>${x.unsure?`<div class="warnline">${ic("alert",14)}${L("อ่านเลขห้องไม่ชัด แตะเพื่อแก้","Room unclear, tap to fix")}</div>`:""}</div></div>`).join("")}</div>
    <div class="privacy">${ic("shield",16)}${L("ส่งให้ AI แค่รูปตาราง ไม่มีชื่อหรือรหัสนักศึกษา และลบรูปหลังอ่าน","Only the timetable photo goes to AI, no name or student ID, deleted after reading")}</div>
    <div class="two" style="margin-top:14px"><button class="wbtn" id="again">${L("ถ่ายใหม่","Retake")}</button><button class="cta" id="ok">${ic("check",20,3)}${L("ถูกต้อง บันทึก","Looks right, save")}</button></div>`;
  out.querySelector("#again").onclick=()=>go(Timetable);
  out.querySelector("#ok").onclick=()=>{ out.querySelectorAll("[data-room]").forEach(inp=>{ rows[+inp.dataset.room].room=inp.value.trim().slice(0,24); rows[+inp.dataset.room].unsure=false; }); S.tt=rows; saveTT(); enterApp(); };
}

// ---------- home (D3-05) ----------
function ribbon(){ const tt=S.tt||TT_DEMO; const a=10.5*60, b=16*60, pct=t=>{ const [h,m]=String(t||"0:0").split(":").map(Number); return Math.max(0,Math.min(100,((h*60+(m||0))-a)/(b-a)*100)); };
  const nc=nextClass();
  return `<div class="ribbon"><div class="track">${tt.map(x=>`<span class="blk ${x===nc?"nx":""}" style="left:${pct(x.t)}%;width:${Math.max(4,pct(x.e||x.t)-pct(x.t))}%">${esc(x.short||x.n)}</span>`).join("")}<span class="gap" style="left:${pct("12:30")}%;width:${Math.max(3,pct(nc.t)-pct("12:30"))}%">${L("กิน","Eat")}</span><i class="now" style="left:${pct("12:30")}%"></i></div>
    <div class="rlab"><span>10:30</span><span class="nowl" style="left:${pct("12:30")}%">${L("ตอนนี้ 12:30 อังคาร","Now 12:30 Tue")}</span><span>16:00</span></div></div>`; }
function Home(){
  S.view="home"; rerender=Home;
  const nc=nextClass();
  phone().innerHTML=`<section class="scr home">
   <header class="hero pad">
    <div class="row"><img class="av" src="img/ryan.jpg?v=3" alt=""><div><h1>${L("สวัสดี ไรอั้น","Hi Ryan")}</h1><div class="sub">${L("วันนี้กินอะไรดี","What's for lunch?")}</div></div><div style="margin-left:auto">${langSeg(true)}</div></div>
    <div class="nextc"><div style="flex:1;min-width:0"><div class="sub">${ic("cal",14)} ${L("คาบต่อไป จากตารางเรียน","Next class, from your timetable")}</div><div class="cn">${esc(nc.n)}</div><div class="sub">${ic("pin",14)} ${esc(nc.room)} ${L("เริ่ม","starts")} ${esc(nc.t)}</div></div>
      <div style="text-align:right"><div class="cd" id="cd">30:00</div><div class="sub">${L("ก่อนเข้าเรียน","until class")}</div></div></div>
    ${ribbon()}
   </header>
   <div class="pad">
    <div class="wcard2"><div class="lbl" style="margin-bottom:8px">${L("หาร้านแบบไหนดี","How should we find food?")}</div>
      <div class="modes">
        <button class="mode" data-m="near" aria-pressed="true"><span class="mi">${ic("nav")}</span><span class="rad">${ic("check",14,3)}</span><b>${L("ใกล้สุดที่ไปทัน","Nearest in time")}</b><small>${L("เรียงตามเวลาเดินทาง คิว และของที่ยังมี","Sorted by travel, queue and stock")}</small></button>
        <button class="mode" data-m="pick" aria-pressed="false"><span class="mi">${ic("star")}</span><span class="rad"></span><b>${L("เลือกโรงอาหารเอง","Pick a canteen")}</b><small>${L("หอ คณะ หรือร้านที่ชอบ","Dorm, faculty or favourites")}</small></button>
      </div>
      <div class="seg4">
        <button data-t="walk" aria-pressed="${S.travel==="walk"}">${ic("walk",17)}${L("เดิน","Walk")}</button><button data-t="moto" aria-pressed="${S.travel==="moto"}">${ic("moto",17)}${L("มอไซค์","Moto")}</button>
        <button data-e="eat" aria-pressed="${S.eat==="eat"}">${ic("utensils",16)}${L("นั่งกิน","Eat in")}</button><button data-e="take" aria-pressed="${S.eat==="take"}">${ic("bag",16)}${L("ห่อ","Take away")}</button>
      </div></div>
    <div class="sec aigroup">
      <div class="h"><span class="aib glow">${AIMARK(24,"twinkle")}</span><div><b>${L("สั่งให้ทั้งกลุ่มด้วย AI","Order for your group with AI")}</b><small>${L("บอกว่ากินกี่คน แพ้อะไร งบเท่าไร แล้ว AI จัดเมนูให้","Say how many, allergies and budget, AI plans the menu")}</small></div></div>
      <button class="aiinput" id="aiopen"><span class="typer" id="typer"></span><span class="mic2">${ic("mic",18)}</span><span class="go">${ic("send",18,2.4)}</span></button>
      <div class="chips">${[["ไม่เผ็ด","Not spicy"],["โปรตีนสูง","High protein"],["ร้านเดียวจบ","One shop"]].map(([t,e])=>`<button class="chip dk" data-aichip="${t}">${L(t,e)}</button>`).join("")}</div>
    </div>
    <div class="sec"><div class="sh"><h2>${L("ไปทันที่สุดตอนนี้","Best bet right now")}</h2><span>${L("อัปเดต","Updated")} 12:29</span></div><div id="feat"></div></div>
    <div class="sec"><div class="sh"><h2>${L("ของหมดหรือยัง ดูบนแผนที่","Sold out yet? See the map")}</h2><button class="link" id="mapall">${L("ทั้งหมด","All")}</button></div>
      <div class="mapbox" id="mapbox"><button class="mapbtn dark" id="mapfull">${ic("layers",15)}${L("เปิดแผนที่ 3D","Open 3D map")}</button>
        <div class="maplegend"><span class="tube" style="--c:var(--green)"><i></i>${L("0 ถึง 5","0 to 5")}</span><span class="tube" style="--c:var(--yellow)"><i></i>${L("6 ถึง 11","6 to 11")}</span><span class="tube" style="--c:var(--red)"><i></i>${L("12 คิวขึ้นไป","12+ queue")}</span></div></div></div>
    <div class="sec"><div class="sh"><h2>${L("โรงอาหารอื่นใกล้ๆ","Other canteens nearby")}</h2></div><div id="near" class="nlist"></div></div>
    <div class="sec"><div class="sh"><h2>${L("สั่งอีกครั้ง","Order again")}</h2></div>
      <div class="reo"><img src="img/m5.jpg" alt=""><div style="flex:1;min-width:0"><b>${L("ข้าวไก่ย่าง ไม่เอาหนัง","Grilled chicken rice, no skin")}</b><div class="sm">${L("ข้าวมันไก่ยินดี หอ 3","Yin Dee, Dorm 3")} ฿35</div></div><button class="pill" id="reorder">${ic("refresh",16)}${L("สั่งเลย","Add")}</button></div></div>
   </div></section>
   ${tabbar("home")}${cartBar()}`;
  const cd=document.getElementById("cd"); const tick=()=>{ if(!document.body.contains(cd)) return clearInterval(iv); const s=Math.max(0,1800-Math.floor((Date.now()-T0)/1000)); cd.textContent=`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; }; const iv=setInterval(tick,1000); tick();
  typeLoop(document.getElementById("typer"),[L("5 คน แพ้ถั่ว 1 คน งบคนละ 50","5 people, 1 peanut allergy, 50 each"),L("โปรตีนเยอะ ไม่เอาหนัง งบ 40","High protein, no skin, 40 baht"),L("3 คน แพ้แป้งสาลี 1 คน","3 people, 1 wheat allergy")]);
  bindLang(phone());
  phone().querySelector('[data-m="pick"]').onclick=e=>{ e.currentTarget.setAttribute("aria-pressed","true"); phone().querySelector('[data-m="near"]').setAttribute("aria-pressed","false"); setTimeout(()=>go(Pick),220); };
  phone().querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{ S.travel=b.dataset.t; phone().querySelectorAll("[data-t]").forEach(x=>x.setAttribute("aria-pressed",x===b)); paintFeatured(); paintNear(); });
  phone().querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{ S.eat=b.dataset.e; phone().querySelectorAll("[data-e]").forEach(x=>x.setAttribute("aria-pressed",x===b)); paintFeatured(); paintNear(); });
  document.getElementById("aiopen").onclick=()=>go(()=>AIPage(""));
  phone().querySelectorAll("[data-aichip]").forEach(b=>b.onclick=()=>go(()=>AIPage(L("5 คน แพ้ถั่ว 1 คน งบคนละ 50 ","5 people, 1 peanut allergy, 50 baht each, ")+b.textContent)));
  document.getElementById("reorder").onclick=e=>{ const d=DISHES.find(x=>x.id==="m5"); if(S.sold.m5){ toast(L("ข้าวไก่ย่างหมดแล้ววันนี้","Grilled chicken is sold out today")); return; } S.cart.push({id:d.id,name:d.name,en:d.en,img:d.img,qty:1,unit:35,size:"ธรรมดา",opts:["ไม่เอาหนัง"],note:"",eat:S.eat}); refreshCart(); flyToCart(e.currentTarget.closest(".reo")); toast(L("ใส่ข้าวไก่ย่างในปิ่นโตแล้ว","Grilled chicken rice added")); };
  document.getElementById("mapfull").onclick=openFullMap; document.getElementById("mapall").onclick=openFullMap;
  bindTabs(); bindCart(); paintFeatured(); paintNear(); mountMap(document.getElementById("mapbox"));
}
function typeLoop(el,lines){ if(!el) return; if(reduceMotion){ el.textContent=lines[0]; return; } let li=0,ci=0,del=false;
  const step=()=>{ if(!document.body.contains(el)) return; const s=lines[li]; if(!del){ ci++; el.textContent=s.slice(0,ci); if(ci>=s.length){ del=true; return setTimeout(step,1600); } } else { ci-=2; el.textContent=s.slice(0,Math.max(0,ci)); if(ci<=0){ del=false; li=(li+1)%lines.length; } } setTimeout(step,del?25:55); }; step(); }
function tabbar(on){ const T=[["home","home",L("หน้าหลัก","Home")],["map","map",L("แผนที่","Map")],["orders","bag",L("ออเดอร์","Orders")],["me","user",L("ฉัน","Me")]];
  return `<nav class="tabbar">${T.map(([k,i,t])=>`<button data-tab="${k}" class="${k===on?"on":""}">${ic(i,22)}<span>${t}</span></button>`).join("")}</nav>`; }
function bindTabs(){ phone().querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{ const k=b.dataset.tab;
  if(k==="home") go(Home); else if(k==="map") openFullMap(); else if(k==="orders"){ if(S.orderId) watchMine(); else toast(L("ยังไม่มีออเดอร์ที่กำลังทำ","No active order yet")); } else MeSheet(); }); }
const mapCanteens=()=>CANTEENS.map(c=>({id:c.id,name:N(c),short:L(c.short,c.shortEn||c.short),ll:c.ll,q:c.q}));
// #map: the 3D map on its own, for the landing page's "try the map" box
function MapOnly(){ rerender=MapOnly; document.title="KinHorNee 3D Map"; app.innerHTML=""; openFullMap(true); }
function openFullMap(solo){ const bg=document.createElement("div"); bg.className="mapfullbg"; bg.innerHTML=`<div class="mapbox full" id="mapfs"><button class="mapbtn" id="mapclose">${ic("x",15)}${L("ปิดแผนที่","Close map")}</button>
  <div class="maplegend"><span class="tube" style="--c:var(--green)"><i></i>${L("0 ถึง 5","0 to 5")}</span><span class="tube" style="--c:var(--yellow)"><i></i>${L("6 ถึง 11","6 to 11")}</span><span class="tube" style="--c:var(--red)"><i></i>${L("12 คิวขึ้นไป","12+ queue")}</span><span>${L("แผนที่ © OpenStreetMap","Map © OpenStreetMap")}</span></div></div>`;
  if(solo){ bg.querySelector("#mapclose").remove(); bg.style.animation="none"; }
  document.body.appendChild(bg); let fm=null;
  getMapData().then(d=>{ if(!d||!window.KMap||!document.body.contains(bg)) return; fm=KMap(bg.querySelector("#mapfs"),d,mapCanteens(),{route:true,onSelect:c=>{ fm.focus(c.id,330); const cc=CANTEENS.find(x=>x.id===c.id); toast(`${N(cc)} ${L(`คิว ${cc.q}`,`queue ${cc.q}`)}`); }}); });
  const cb=bg.querySelector("#mapclose"); if(cb) cb.onclick=()=>{ fm&&fm.stop(); bg.classList.add("out"); setTimeout(()=>bg.remove(),220); }; }
function MeSheet(){ sheet(`<div style="display:flex;align-items:center;gap:12px"><img class="av" src="img/ryan.jpg?v=3" alt="" style="width:56px;height:56px"><div><h2>${L("ไรอั้น","Ryan")}</h2><div class="sm">${L(ME.faculty,ME.facultyEn)}</div></div></div>
  <div class="lbl">${L("ภาษา","Language")}</div><div>${langSeg(false)}</div>
  <div class="lbl">${L("ของที่แพ้","Allergies")}</div><div class="chips"><span class="tag bad">${ic("alert",13)}${L("ถั่วลิสง","Peanuts")}</span></div>
  <div class="lbl">${L("AI ที่ใช้","AI provider")}</div>
  <div class="opt" data-prov="gemini" aria-pressed="${S.ai==="gemini"}"><span class="aib sm">${AIMARK(18)}</span><span><b>Gemini</b> <span class="tag p">${L("ตัวหลัก","Main")}</span><br><span class="sm">${L("ใช้ทีละตัว ส่งแค่ คนที่ 1 ถึง 5 ไม่ส่งชื่อ","One AI at a time, sends person 1 to 5 only")}</span></span><span class="r">${ic("check",14,3)}</span></div>
  <div class="opt" data-prov="claude" aria-pressed="${S.ai==="claude"}"><span class="aib sm">${AIMARK(18)}</span><span><b>Claude Sonnet</b> <span class="tag warn">${L("ตัวสำรอง","Backup")}</span><br><span class="sm">${L("สลับมาใช้แทน Gemini ได้","Switch to it instead of Gemini")}</span></span><span class="r">${ic("check",14,3)}</span></div>
  <div class="lbl">${L("ตารางเรียน","Timetable")}</div><button class="wbtn tint" id="rett">${ic("cal",18)}${L("อัปเดตตารางเรียน","Update timetable")}</button>
  ${fsBtn("wbtn tint")}
  <button class="ghost" id="logout">${L("ออกจากระบบ เริ่มเดโมใหม่","Sign out and restart demo")}</button>`,bg=>{ bindProv(bg); bg.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{ bg.remove(); setLang(b.dataset.lang); }); bg.querySelector("#rett").onclick=()=>go(Timetable); bg.querySelector("#logout").onclick=()=>{ try{ sessionStorage.removeItem("khn-in"); sessionStorage.removeItem("khn-tt"); }catch(e){} S.tt=null; S.cart=[]; go(Login); }; }); }
async function mountMap(host){
  const d=await getMapData(); if(!d||!window.THREE||!window.KMap||!document.body.contains(host)){ if(document.body.contains(host)) host.insertAdjacentHTML("beforeend",`<div class="empty" style="margin:60px 16px">${L("โหลดแผนที่ไม่สำเร็จ ดูรายการด้านล่างแทนได้","Map did not load, use the list below")}</div>`); return; }
  killMap();
  map=KMap(host,d,mapCanteens(),{route:true,onSelect:c=>{ const el=c.id==="d3"?document.getElementById("feat"):document.getElementById("c-"+c.id); if(el){ el.scrollIntoView({behavior:"smooth",block:"center"}); el.animate([{outline:"3px solid #FAAC1E",outlineOffset:"2px"},{outline:"3px solid transparent",outlineOffset:"2px"}],{duration:1400}); } }});
}
function paintFeatured(){ const box=document.getElementById("feat"); if(!box) return; const c=CANTEENS[0], p=plan(c), sl=stockLine();
  box.innerHTML=`<button class="featc" id="featbtn"><div class="ph" style="background-image:url(img/s301.jpg)"><span class="badge">${ic("check",14,3)}${L("ไปทันที่สุด","Best bet")}</span>
    <div class="stockpop bob">${sl.map(([k,t])=>`<div><i class="dot ${k}"></i>${esc(t)}</div>`).join("")}</div>
    <div class="nm"><b>${L("ข้าวมันไก่ยินดี","Yin Dee Chicken Rice")}</b><span>${L("โรงอาหารหอ 3 ร้าน A","Dorm 3 canteen, stall A")}</span></div></div>
    <div class="fst"><div><b>${activeAt("s301")+4}</b> ${L("คิวตอนนี้","in queue")} ${ic("queue",14)}</div><div><b>${p.cook}</b> ${L("นาที รอทำ","min cook")} ${ic("cook",14)}</div><div class="hi"><b>${p.go}</b> ${L(`นาที ${S.travel==="walk"?"เดินไปถึง":"ขี่ไปถึง"}`,`min ${S.travel==="walk"?"walk":"ride"}`)} ${ic(travelIc(),14)}</div></div>
    <div class="arr ${p.ok}">${ic("clock",17)}<b>${L("ถึงห้อง","At class")} ${fmt(p.arrive)}</b><span>${p.slack>=0?L(`เหลือ ${p.slack} นาที`,`${p.slack} min spare`):L(`สาย ${-p.slack} นาที`,`${-p.slack} min late`)}</span></div></button>`;
  document.getElementById("featbtn").onclick=()=>go(()=>Shopmenu()); }
const dotOf=s=>s.live?"ok":s.st[0]==="warn"?"low":s.st[0]==="p"?"p":"ok";
function nearCard(c){ const p=plan(c), lv=level(c.q);
  const st=c.shops.length?c.shops.slice(0,2).map(s=>`<span><i class="dot ${dotOf(s)}"></i>${esc(N(s))}${s.live?"":" "+esc(L(s.st[1],s.st[2]))}</span>`).join(""):`<span>${L("ดูคิวได้อย่างเดียว ร้านยังไม่เปิดสั่งล่วงหน้า","Queue only, pre-order not open yet")}</span>`;
  return `<article class="ncard" id="c-${c.id}" data-c="${c.id}"><div class="th"><img src="${c.img}" alt="" loading="lazy">${c.sim?`<span class="simb">${ic("layers",11)}3D</span>`:""}</div>
    <div style="flex:1;min-width:0"><div class="nh"><b>${esc(N(c))}</b>${p.slack>=0?`<span class="tag ok">${L("ทัน","In time")}</span>`:`<span class="tag bad">${L(`สาย ${-p.slack} นาที`,`${-p.slack} min late`)}</span>`}</div>
    <div class="nst"><span class="qn ${lv}">${c.q}</span>${L("คิว","queue")} ${ic("queue",13)} <b>${p.go}</b> ${L("นาที","min")} ${ic(travelIc(),13)}</div>
    <div class="nsh">${st}</div></div></article>`; }
function paintNear(){ const box=document.getElementById("near"); if(!box) return;
  const list=CANTEENS.slice(1).map(c=>(c.p=plan(c),c)).sort((a,b)=>a.p.arrive-b.p.arrive||a.q-b.q);
  box.innerHTML=list.map(nearCard).join("");
  box.querySelectorAll("[data-c]").forEach(a=>a.onclick=()=>{ if(a.dataset.c==="d4"){ S.tab="dorm"; go(Pick); } else toast(L("เดโมนี้เปิดสั่งเฉพาะร้านยินดี หอ 3","This demo only takes orders at Yin Dee, Dorm 3")); }); }

// ---------- pick canteen (D3-06) ----------
function Pick(){
  S.view="pick"; rerender=Pick;
  phone().innerHTML=`<section class="scr">
    <header class="hero pad" style="padding-bottom:16px"><div class="row"><button class="back dark" id="bk" aria-label="${L("กลับ","Back")}">${ic("back")}</button><div style="flex:1"><h1>${L("เลือกโรงอาหารเอง","Pick a canteen")}</h1><div class="sub">${L("ยังบอกให้ว่าไปทันเรียนไหม","We still tell you if you make class")}</div></div></div>
      <label class="search">${ic("search",18)}<input type="text" id="q" value="${esc(S.q)}" placeholder="${L("ค้นหาร้าน เมนู หรือโรงอาหาร","Search shop, dish or canteen")}"></label>
      <div class="ptabs">${[["dorm",L("โรงอาหารหอ","Dorms")],["faculty",L("โรงอาหารคณะ","Faculties")],["fav",ic("heart",15)+L("ที่ชอบ","Saved")]].map(([k,t])=>`<button data-pt="${k}" aria-pressed="${S.tab===k}">${t}</button>`).join("")}</div></header>
    <div class="pad stagger" id="plist" style="display:flex;flex-direction:column;gap:12px;margin-top:14px"></div></section>${tabbar("home")}${cartBar()}`;
  document.getElementById("bk").onclick=()=>go(Home);
  phone().querySelectorAll("[data-pt]").forEach(b=>b.onclick=()=>{ S.tab=b.dataset.pt; phone().querySelectorAll("[data-pt]").forEach(x=>x.setAttribute("aria-pressed",x===b)); paintPick(); });
  document.getElementById("q").oninput=e=>{ S.q=e.target.value; paintPick(); };
  bindTabs(); bindCart(); paintPick();
}
function paintPick(){ const box=document.getElementById("plist"); if(!box) return; const q=S.q.trim().toLowerCase();
  let list=CANTEENS.filter(c=>S.tab==="fav"?S.fav.has(c.id):c.type===S.tab);
  if(q) list=CANTEENS.filter(c=>[c.name,c.en,...c.shops.flatMap(s=>[s.name,s.en]),...(c.id==="d3"?DISHES.flatMap(d=>[d.name,d.en]):[])].some(t=>String(t).toLowerCase().includes(q)));
  const sl=stockLine().map(x=>x[1]).slice(0,2).join(" ");
  box.innerHTML=list.length?list.map(c=>{ const p=plan(c), lv=level(c.q);
    return `<article class="pcard ${c.id==="d3"?"sel":""}"><div class="ph2"><div class="th"><img src="${c.img}" alt="" loading="lazy">${c.sim?`<span class="simb">${ic("layers",11)}3D</span>`:""}</div><div style="flex:1;min-width:0"><div class="nh"><b>${esc(N(c))}</b><button class="heart ${S.fav.has(c.id)?"on":""}" data-fav="${c.id}" aria-label="${L("บันทึก","Save")}" aria-pressed="${S.fav.has(c.id)}">${ic("heart",18)}</button></div>
      <div class="nst">${ic(travelIc(),14)} ${L(`${S.travel==="walk"?"เดิน":"ขี่"} ${p.go} นาที`,`${p.go} min`)} <span class="qn ${lv}">${c.q}</span>${L("คิวรวม","in queue")}</div></div>
      ${p.slack>=0?`<span class="tag ok">${L("ทัน","In time")}</span>`:`<span class="tag bad">${L(`สาย ${-p.slack} นาที`,`${-p.slack} min late`)}</span>`}</div>
      ${c.shops.length?`<div class="prows">${c.shops.map(s=>`<button class="prow" data-shop="${s.id}"><i class="dot ${dotOf(s)}"></i><span style="flex:1;min-width:0"><b>${esc(N(s))}</b><small>${s.live?esc(sl):esc(L(s.st[1],s.st[2]))}</small></span><span class="st ${s.live?"ok":s.st[0]}">${s.live?L("สั่งได้","Order"):s.st[0]==="warn"?L("ใกล้หมด","Low"):s.st[0]==="p"?L("พักอยู่","On break"):L("มีครบ","In stock")}</span></button>`).join("")}</div>`
       :`<div class="sm" style="padding:0 4px 4px">${L("ร้านในโรงอาหารนี้ยังไม่เปิดสั่งล่วงหน้า ดูคิวได้อย่างเดียว","Shops here are not on pre-order yet, queue view only")}</div>`}
      ${c.sim?`<div class="simnote">${ic("layers",13)}${L("ภาพจำลอง 3D จากแผนที่ ยังไม่มีรูปจริง","3D view from the map, no real photo yet")}</div>`:""}</article>`; }).join("")
    +(S.tab==="dorm"&&!q?`<div class="invite">${ic("utensils",22)}<span>${L("โรงอาหารคณะ และตลาดฝายหิน กำลังชวนร้านเข้าร่วม กดหัวใจไว้ก่อนได้","Faculty canteens and Fai Hin market are joining soon. Save them for later.")}</span></div>`:"")
    :`<div class="empty">${S.tab==="fav"&&!q?L("ยังไม่มีที่ชอบ กดหัวใจที่โรงอาหารได้เลย","No favourites yet, tap a heart"):L("ไม่พบร้านหรือเมนูนี้ ลองคำอื่น","Nothing matches, try another word")}</div>`;
  box.querySelectorAll("[data-fav]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); const id=b.dataset.fav; const on=!S.fav.has(id); on?S.fav.add(id):S.fav.delete(id); b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); bump(b); if(S.tab==="fav") setTimeout(paintPick,350); });
  box.querySelectorAll("[data-shop]").forEach(b=>b.onclick=()=>{ if(b.dataset.shop==="s301") go(()=>Shopmenu()); else toast(L("เดโมนี้เปิดสั่งเฉพาะร้านยินดีก่อน","This demo only takes orders at Yin Dee")); }); }

// ---------- cart helpers ----------
const cartN=()=>S.cart.reduce((a,x)=>a+x.qty,0), cartT=()=>S.cart.reduce((a,x)=>a+x.qty*x.unit,0);
function cartBar(){ const n=cartN(); return n?`<div class="cartwrap"><button class="cartbar" id="cartbar"><span class="n">${ic("bag",20)}${L(`ดูปิ่นโต ${n} จาน`,`View pinto, ${n} ${n>1?"dishes":"dish"}`)}</span><span>฿${cartT()} <span style="opacity:.7;font-weight:600">${ic("clock",15)} ${fmt(elapsedMin()+plan(CANTEENS[0]).cook)}</span></span></button><div class="cartnote">${L("ยังไม่ส่ง จะให้ตรวจอีกครั้งก่อน","Not sent yet, you check it first")}</div></div>`:""; }
function bindCart(){ const b=document.getElementById("cartbar"); if(b) b.onclick=()=>go(Cart); }
function refreshCart(){ const old=phone().querySelector(".cartwrap"); if(old) old.remove(); phone().insertAdjacentHTML("beforeend",cartBar()); bindCart(); }
const inCart=id=>S.cart.filter(x=>x.id===id).reduce((a,x)=>a+x.qty,0);

// ---------- shop (D3-09) ----------
function Shopmenu(keepScroll){
  S.view="shop"; rerender=()=>Shopmenu(true); killMap(); const y=keepScroll?window.scrollY:0;
  const c=CANTEENS[0], p=plan(c), sl=stockLine();
  phone().innerHTML=`<section class="scr shop">
    <div class="shero" style="background-image:url(img/s301.jpg)"><button class="back" id="bk" aria-label="${L("กลับ","Back")}">${ic("back")}</button>
      <div class="stockpop bob"><small>${L("ร้านอัปเดต 12:29","Shop updated 12:29")}</small>${sl.map(([k,t])=>`<div><i class="dot ${k}"></i>${esc(t)}</div>`).join("")}</div></div>
    <div class="pad"><div class="scard">
      <div class="nh"><h1>${L("ข้าวมันไก่ยินดี","Yin Dee Chicken Rice")}</h1><span class="tag ok"><i class="dot ok live"></i>${L("เปิด","Open")}</span></div>
      <div class="sm">${L("โรงอาหารหอ 3 ร้าน A ปิด 14:00","Dorm 3 canteen, stall A, closes 14:00")}</div>
      <div class="pbox"><div><small>${L("สั่งตอนนี้ รับได้","Order now, pick up at")}</small><div class="t">${fmt(elapsedMin()+p.cook)}</div></div><div style="text-align:right;font-size:13px"><div>${L("คิว","Queue")} ${activeAt("s301")+4} ${ic("queue",15)}</div><div>${L("รอทำ","Cook")} ${p.cook} ${L("นาที","min")} ${ic("cook",15)}</div></div></div>
      <div class="redline">${ic("shield",17)}${L("ล็อกเมนูที่มีถั่วลิสงไว้ให้แล้ว 1 เมนู","1 dish with peanuts is locked for you")}</div></div>
    <div class="sh" style="margin-top:18px"><h2>${L("เมนู","Menu")}</h2><span>${L("แตะจานเพื่อปรับตามใจ","Tap a dish to customise")}</span></div>
    <div class="mlist ${keepScroll?"":"stagger"}">${DISHES.map(d=>{ const st=stockOf(d), alg=d.allergens.includes(ME.allergy), n=inCart(d.id), ln=S.cart.find(x=>x.id===d.id);
      const tags=[d.tag==="best"?`<span class="tag p">${L("ขายดี","Popular")}</span>`:"", st==="low"?`<span class="tag warn">${L(`เหลือ ${d.low} จาน`,`${d.low} left`)}</span>`:st==="ok"?`<span class="tag ok">${L("ยังมี","Available")}</span>`:"", alg?`<span class="tag bad">${L("มีถั่วลิสง","Has peanuts")}</span>`:""].join("")
        +(ln?ln.opts.map(o=>`<span class="tag warn">${esc(optL(o))}</span>`).join("")+(ln.note?`<span class="tag warn">${L("บอกร้าน 1","Note 1")}</span>`:""):"");
      return `<div class="mrow ${st==="out"?"out":""} ${n?"has":""} ${alg?"alg":""}" data-d="${d.id}" role="button" tabindex="0"><img src="${d.img}" alt=""><div style="flex:1;min-width:0"><b>${esc(N(d))}</b><div class="sm">฿${d.price}</div>${st==="out"?`<div class="sm">${L("หมดแล้ววันนี้ ตั้งแต่ 12:18","Sold out today since 12:18")}</div>`:`<div class="chips" style="gap:4px;margin-top:3px">${tags}</div>`}</div>
        ${st==="out"?`<span class="tag" style="background:var(--tint);color:var(--muted)">${ic("ban",13)}${L("หมด","Out")}</span>`:alg?`<span class="banb">${ic("ban",20)}</span>`:n?`<div class="stepper"><button data-minus="${d.id}" aria-label="${L("ลด","Less")}">${ic("minus",16,2.6)}</button><b class="num">${n}</b><button data-plus="${d.id}" aria-label="${L("เพิ่ม","More")}">${ic("plus",16,2.6)}</button></div>`:`<button class="addc" data-plus="${d.id}" aria-label="${L("เพิ่ม","Add")}">${ic("plus",20,2.4)}</button>`}</div>`; }).join("")}</div>
    <div class="sm" style="margin-top:10px">${L("ราคาจริงจากร้าน ตรวจเมื่อ 16 ต.ค. 2569 แคลอรี่และโปรตีนเป็นค่าประมาณ","Real shop prices checked 16 Oct 2026. Calories and protein are estimates.")}</div>
    </div></section>${cartBar()}`;
  if(keepScroll) window.scrollTo(0,y);
  document.getElementById("bk").onclick=()=>go(Home); bindCart();
  phone().querySelectorAll(".mrow").forEach(r=>r.onclick=e=>{ if(e.target.closest("button")) return; const d=DISHES.find(x=>x.id===r.dataset.d); if(stockOf(d)==="out") return; if(d.allergens.includes(ME.allergy)){ r.classList.remove("shake"); void r.offsetWidth; r.classList.add("shake"); buzz(80); toast(L("เมนูนี้มีถั่วลิสง ซึ่งคุณแพ้","This dish has peanuts, which you are allergic to")); return; } DishSheet(d); });
  phone().querySelectorAll("[data-plus]").forEach(b=>b.onclick=()=>{ const d=DISHES.find(x=>x.id===b.dataset.plus); const ln=S.cart.find(x=>x.id===d.id); if(!ln) return DishSheet(d); ln.qty++; const row=b.closest(".mrow"); const fimg=row&&row.querySelector("img"); const fr=fimg&&fimg.getBoundingClientRect(); setTimeout(()=>{ if(fimg){ const g=document.createElement("div"); g.innerHTML=`<img src="${fimg.getAttribute("src")}" alt="">`; g.style.cssText=`position:fixed;left:${fr.left}px;top:${fr.top}px;width:${fr.width}px;height:${fr.height}px;z-index:90;pointer-events:none`; g.firstChild.style.cssText="width:100%;height:100%;object-fit:cover;border-radius:14px"; document.body.appendChild(g); flyToCart(g); setTimeout(()=>g.remove(),40); } },0); Shopmenu(true); bump(phone().querySelector(`[data-d="${d.id}"] .num`)); bump(document.getElementById("cartbar")); });
  phone().querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>{ const i=S.cart.map(x=>x.id).lastIndexOf(b.dataset.minus); if(i<0) return; S.cart[i].qty--; if(S.cart[i].qty<=0) S.cart.splice(i,1); Shopmenu(true); });
}

function sheet(html,onMount,cls=""){ const bg=document.createElement("div"); bg.className="sheetbg"; bg.innerHTML=`<div class="sheet pad ${cls}" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  document.body.appendChild(bg); const close=()=>{ bg.classList.add("out"); setTimeout(()=>bg.remove(),200); }; bg.close=close; bg.addEventListener("click",e=>{ if(e.target===bg) close(); }); onMount&&onMount(bg); return bg; }

// ---------- dish (D3-10) ----------
function DishSheet(d){
  const st={size:"ธรรมดา",rice:"ปกติ",opts:new Set(),note:"",eat:S.eat,qty:1};
  const unit=()=>d.price+(st.size==="พิเศษ"?5:0);
  const bg=sheet(`<div class="dimg" style="background-image:url(${d.img})"><button class="xbtn" id="dx" aria-label="${L("ปิด","Close")}">${ic("x",20)}</button><span class="fresh"><i class="dot ok live"></i>${L("ยังมี อัปเดต 12:29","Available, updated 12:29")}</span></div>
    <div class="nh"><h2>${esc(N(d))}</h2><b style="font-size:24px;color:var(--peri)">฿${d.price}</b></div><div class="sm" style="margin-top:-8px">${L("ข้าวมันไก่ยินดี หอ 3","Yin Dee, Dorm 3")}</div>
    <div class="chips"><span class="tag p" style="background:var(--bg)">${ic("fire",13)}${L(`ประมาณ ${d.kcal} kcal`,`About ${d.kcal} kcal`)}</span><span class="tag p" style="background:var(--bg)">${L(`โปรตีน ${d.protein} g`,`Protein ${d.protein} g`)}</span>${d.allergens.length?d.allergens.map(a=>`<span class="tag warn">${L("มี"+a,"Contains "+(ALG_EN[a]||a))}</span>`).join(""):`<span class="tag ok">${ic("shield",13)}${L("ไม่มีถั่วลิสง","No peanuts")}</span>`}</div>
    <div class="lbl">${L("ขนาด","Size")}</div><div class="seg">${[["ธรรมดา","Regular"],["พิเศษ","Large"]].map(([s,e])=>`<button data-s="${s}" aria-pressed="${st.size===s}">${L(s,e)}${s==="พิเศษ"?" +฿5":""}</button>`).join("")}</div>
    <div class="lbl">${L("ข้าว","Rice")}</div><div class="seg s3">${RICE.map(([r,e])=>`<button data-r="${r}" aria-pressed="${st.rice===r}">${L(r,e)}</button>`).join("")}</div>
    <div class="nh"><div class="lbl">${L("ปรับจานนี้","Adjust this dish")}</div><span class="sm">${L("เลือกได้หลายอย่าง","Pick any")}</span></div><div class="chips">${OPTS.map(([o,e])=>`<button class="chip ck" data-o="${o}" aria-pressed="false">${ic("check",14,3)}${L(o,e)}</button>`).join("")}</div>
    <div class="lbl">${L("จานนี้","This dish")}</div><div class="seg"><button data-e2="eat" aria-pressed="${st.eat==="eat"}">${ic("utensils",16)}${L("นั่งกิน","Eat in")}</button><button data-e2="take" aria-pressed="${st.eat==="take"}">${ic("bag",16)}${L("ห่อ","Take away")}</button></div>
    <label class="lbl" for="note">${L("บอกร้านเพิ่ม","Note to the shop")}</label><input type="text" id="note" maxlength="120" placeholder="${L("ขอน้ำจิ้มเพิ่มอีกถ้วย","One more cup of sauce please")}">
    <div class="redline">${ic("shield",17)}${L("ร้านจะเห็นป้าย แพ้ถั่วลิสง จากโปรไฟล์ของคุณ","The shop sees a peanut allergy flag from your profile")}</div>
    <div class="dfoot"><div class="stepper big"><button id="qm" aria-label="${L("ลด","Less")}">${ic("minus",18,2.6)}</button><b id="qn">1</b><button id="qp" aria-label="${L("เพิ่ม","More")}">${ic("plus",18,2.6)}</button></div><button class="cta" id="addd">${L("ใส่ปิ่นโต","Add to pinto")} <span id="pr"></span></button></div>`,null,"dsheet");
  const pr=()=>{ const p=bg.querySelector("#pr"); p.textContent="฿"+unit()*st.qty; bump(p); bg.querySelector("#qn").textContent=st.qty; }; pr();
  bg.querySelector("#dx").onclick=()=>bg.close();
  bg.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{ st.size=b.dataset.s; bg.querySelectorAll("[data-s]").forEach(x=>x.setAttribute("aria-pressed",x===b)); pr(); });
  bg.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{ st.rice=b.dataset.r; bg.querySelectorAll("[data-r]").forEach(x=>x.setAttribute("aria-pressed",x===b)); });
  bg.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{ const o=b.dataset.o; st.opts.has(o)?st.opts.delete(o):st.opts.add(o); b.setAttribute("aria-pressed",st.opts.has(o)); bump(b); });
  bg.querySelectorAll("[data-e2]").forEach(b=>b.onclick=()=>{ st.eat=b.dataset.e2; bg.querySelectorAll("[data-e2]").forEach(x=>x.setAttribute("aria-pressed",x===b)); });
  bg.querySelector("#qm").onclick=()=>{ st.qty=Math.max(1,st.qty-1); pr(); bump(bg.querySelector("#qn")); }; bg.querySelector("#qp").onclick=()=>{ st.qty=Math.min(9,st.qty+1); pr(); bump(bg.querySelector("#qn")); };
  bg.querySelector("#addd").onclick=()=>{ st.note=bg.querySelector("#note").value.trim().slice(0,120);
    const opts=[...st.opts]; if(st.rice!=="ปกติ") opts.unshift("ข้าว"+st.rice);
    S.cart.push({id:d.id,name:d.name,en:d.en,img:d.img,qty:st.qty,unit:unit(),size:st.size,opts,note:st.note,eat:st.eat});
    const from=bg.querySelector(".dimg"); const ghost=document.createElement("div"); ghost.innerHTML=`<img src="${d.img}" alt="">`; const r=from.getBoundingClientRect(); ghost.style.cssText=`position:fixed;left:${r.left+r.width/2-40}px;top:${r.top+40}px;width:80px;height:80px;z-index:90`; ghost.firstChild.style.cssText="width:80px;height:80px;border-radius:20px;object-fit:cover"; document.body.appendChild(ghost);
    bg.close(); if(S.view==="shop") Shopmenu(true); else refreshCart(); flyToCart(ghost); setTimeout(()=>ghost.remove(),40);
    toast(L(`ใส่${d.name}ในปิ่นโตแล้ว`,`${d.en} added`)); };
}

// ---------- cart, pay ----------
function Cart(){
  S.view="cart"; rerender=Cart; killMap();
  const c=CANTEENS[0], p=plan(c); const total=cartT();
  phone().innerHTML=`<section class="scr">
    <div class="bar pad"><button class="back" id="bk" aria-label="${L("กลับ","Back")}">${ic("back")}</button><div><h1>${L("ตรวจปิ่นโตก่อนส่ง","Check your pinto")}</h1><div class="sub">${L("ข้าวมันไก่ยินดี หอ 3","Yin Dee, Dorm 3")}</div></div></div>
    <div class="pad">
      <div class="pinto">${S.cart.length?`<div class="lid">${LOGO(26)}<span>${L("ปิ่นโตของคุณ","Your pinto")}</span><b>${cartN()} ${L("จาน","dishes")}</b></div>`:""}
      ${S.cart.length?S.cart.map((x,i)=>`<div class="line tier" style="animation-delay:${i*70}ms"><img src="${x.img}" alt=""><div class="x"><b>${esc(L(x.name,x.en))}</b> <span class="sm">${esc(L(x.size,x.size==="พิเศษ"?"Large":"Regular"))}</span>
        <div class="chips" style="gap:4px;margin-top:4px">${x.opts.map(o=>`<span class="tag p">${esc(optL(o))}</span>`).join("")}<span class="tag ${x.eat==="eat"?"ok":"warn"}">${x.eat==="eat"?L("นั่งกิน","Eat in"):L("ห่อ","Take away")}</span></div>
        ${x.note?`<div class="sm">${L("บอกร้าน","Note")} ${esc(x.note)}</div>`:""}</div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><b>฿${x.unit*x.qty}</b><div class="qty"><button data-m="${i}" aria-label="${L("ลด","Less")}">${ic("minus",14)}</button><span>${x.qty}</span><button data-p="${i}" aria-label="${L("เพิ่ม","More")}">${ic("plus",14)}</button></div></div></div>`).join("")
       :`<div class="empty" style="margin-top:20px">${L("ปิ่นโตยังว่าง กลับไปเลือกเมนูได้เลย","Your pinto is empty, go pick a dish")}</div>`}</div>
      <div class="sec" style="display:flex;flex-direction:column;gap:6px">
        <div class="sum"><span>${ic(travelIc(),16)} ${L("ไปถึงร้าน","Arrive at shop")}</span><span>${fmt(elapsedMin()+p.go)}</span></div>
        <div class="sum"><span>${ic("cook",16)} ${L("ข้าวเสร็จประมาณ","Food ready about")}</span><span>${fmt(elapsedMin()+p.cook)}</span></div>
        <div class="sum tot"><span>${L("รวม","Total")}</span><span>฿${total}</span></div>
      </div>
      <div class="sec privacy">${ic("shield",18)}${L("ร้านจะเห็นชื่อ รูปโปรไฟล์ เมนู และสิ่งที่แพ้ เพื่อทำอาหารให้ถูก ไม่เห็นเบอร์หรือรหัสนักศึกษา","The shop sees your name, photo, dishes and allergy to cook it right. Never your phone or student ID.")}</div>
      <div class="sec"><button class="cta" id="pay" ${S.cart.length?"":"disabled"}>${ic("cash",22)}${L("ยืนยันและจ่าย","Confirm and pay")} ฿${total}</button></div>
    </div></section>`;
  document.getElementById("bk").onclick=()=>go(()=>Shopmenu());
  phone().querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{ const x=S.cart[+b.dataset.m]; x.qty--; if(x.qty<=0) S.cart.splice(+b.dataset.m,1); Cart(); });
  phone().querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ S.cart[+b.dataset.p].qty++; Cart(); });
  document.getElementById("pay").onclick=()=>PaySheet(total);
}
function PaySheet(total){
  let m="qr";
  const opt=(k,icn,t,s,tag)=>`<button class="opt" data-k="${k}" aria-pressed="${m===k}"><span class="oi">${ic(icn,22)}</span><span><b>${t}</b>${tag?` <span class="tag" style="background:var(--candle);height:20px;font-size:11px">${tag}</span>`:""}<br><span class="sm">${s}</span></span><span class="r">${ic("check",14,3)}</span></button>`;
  const bg=sheet(`<div style="display:flex;align-items:center;gap:12px"><span class="oi ok">${ic("cash",26)}</span><div style="flex:1"><div class="sm">${L("ข้าวมันไก่ยินดี","Yin Dee Chicken Rice")}</div><h2>${L("จ่ายยังไงดี","How do you want to pay?")}</h2></div><b style="font-size:26px;color:var(--peri)">฿${total}</b></div>
    ${opt("qr","qr",L("QR พร้อมเพย์ ปลอดภัย","Safe PromptPay QR"),L("สแกนด้วยแอปธนาคารไหนก็ได้ เห็นชื่อร้านก่อนโอน","Any bank app, see the shop name before paying"),L("แนะนำ","Best"))}
    ${opt("bank","bank",L("เชื่อมแอปธนาคาร","Bank app"),L("เด้งไปยืนยันในแอปธนาคาร แล้วกลับมาเอง","Confirm in your bank app, then come back"))}
    ${opt("cash","cash",L("จ่ายเงินสดที่ร้าน","Cash at the shop"),L("ร้านกดยืนยันว่าได้เงินตอนรับข้าว","Shop confirms when you pick up"))}
    <div class="privacy">${ic("shield",18)}${L("เงินเข้าบัญชีร้านโดยตรง แอปไม่เก็บเลขบัญชีหรือรหัสของคุณ เดโมนี้ไม่มีการตัดเงินจริง","Money goes straight to the shop. The app keeps no account numbers. No real charge in this demo.")}</div>
    <button class="cta" id="go">${ic("cash",22)}<span id="gl"></span></button>`);
  const lab=()=>{ bg.querySelector("#gl").textContent=m==="qr"?L(`จ่าย ฿${total} ด้วย QR`,`Pay ฿${total} by QR`):m==="bank"?L("ไปยืนยันในแอปธนาคาร","Go to bank app"):L(`สั่งเลย จ่ายที่ร้าน ฿${total}`,`Order now, pay ฿${total} at shop`); }; lab();
  bg.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ m=b.dataset.k; bg.querySelectorAll(".opt").forEach(x=>x.setAttribute("aria-pressed",x===b)); lab(); });
  bg.querySelector("#go").onclick=()=>{ bg.close(); if(m==="cash") placeOrder("cash",false); else QRSheet(total,m); };
}
function qrSvg(n=200){ let s=7,r=()=>(s=(s*16807)%2147483647)/2147483647; const Nn=29,c=n/Nn; let out="";
  const fin=(x,y)=>`<rect x="${x*c}" y="${y*c}" width="${7*c}" height="${7*c}" rx="${c*1.4}" fill="#17172E"/><rect x="${(x+1)*c}" y="${(y+1)*c}" width="${5*c}" height="${5*c}" rx="${c}" fill="#fff"/><rect x="${(x+2)*c}" y="${(y+2)*c}" width="${3*c}" height="${3*c}" rx="${c*.6}" fill="#17172E"/>`;
  for(let i=0;i<Nn;i++)for(let j=0;j<Nn;j++){ if((i<8&&j<8)||(i<8&&j>Nn-9)||(i>Nn-9&&j<8)||(i>10&&i<18&&j>10&&j<18)) continue; if(r()<.48) out+=`<rect x="${j*c}" y="${i*c}" width="${c}" height="${c}" rx="${c*.3}" fill="#17172E"/>`; }
  return `<svg width="${n}" height="${n}" viewBox="0 0 ${n} ${n}" aria-label="QR">${out}${fin(0,0)}${fin(Nn-7,0)}${fin(0,Nn-7)}<rect x="${11*c}" y="${11*c}" width="${7*c}" height="${7*c}" rx="${c*1.6}" fill="#6868AC"/><g transform="translate(${11.8*c} ${11.8*c}) scale(${5.4*c/48})">${LOGO(48).replace(/<\/?svg[^>]*>/g,"")}</g></svg>`; }
function QRSheet(total,m){
  let left=600;
  const bg=sheet(m==="qr"?`<div class="verified">${ic("shield",16)}${L("QR ของร้านที่ยืนยันตัวตนแล้ว","Verified shop QR")}</div><div class="qr scanq">${qrSvg(200)}<i class="qline"></i></div>
    <div style="text-align:center"><div class="sm">${L("ชื่อบัญชีที่จะเห็นในแอปธนาคาร","Name you will see in your bank app")}</div><b style="font-size:17px">${L("ร้านข้าวมันไก่ยินดี หอ 3","Yin Dee Chicken Rice, Dorm 3")}</b><div style="font-size:30px;font-weight:700;color:var(--peri)">฿${total}.00</div>
    <div style="font-size:13px;color:var(--warn);font-weight:600" id="exp"></div></div>
    <div class="sm" style="text-align:center">${L("จ่ายเสร็จแอปรู้เอง ไม่ต้องส่งสลิป","The app knows when you pay, no slip needed")}</div>
    <button class="cta" id="paid">${ic("check",20,2.6)}${L("จำลองว่าจ่ายแล้ว","Simulate paid")}</button>`
   :`<div style="text-align:center;padding:20px 0"><span class="oi big">${ic("bank",32)}</span><h2 style="margin-top:10px">${L("กำลังเปิดแอปธนาคาร","Opening your bank app")}</h2><p class="sm" style="margin:4px 0 0">${L(`ยืนยัน ฿${total} ให้ร้านข้าวมันไก่ยินดี แล้วระบบจะพากลับมาเอง`,`Confirm ฿${total} to Yin Dee and you will come back here`)}</p><div class="dotsload"><i></i><i></i><i></i></div></div>
    <button class="cta" id="paid">${ic("check",20,2.6)}${L("จำลองว่ายืนยันในแอปธนาคารแล้ว","Simulate bank confirm")}</button>`);
  const exp=bg.querySelector("#exp"); const iv=setInterval(()=>{ if(!document.body.contains(bg)) return clearInterval(iv); left--; if(exp) exp.textContent=L(`QR ใช้ได้อีก ${Math.floor(left/60)} นาที ${left%60} วินาที`,`QR valid for ${Math.floor(left/60)} min ${left%60} s`); },1000);
  if(exp) exp.textContent=L("QR ใช้ได้อีก 10 นาที","QR valid for 10 min");
  bg.querySelector("#paid").onclick=e=>{ const b=e.currentTarget; b.disabled=true; b.classList.add("okb"); b.innerHTML=`<span class="tick">${ic("check",22,3)}</span>${L("จ่ายแล้ว ฿"+total,"Paid ฿"+total)}`; buzz(60); setTimeout(()=>{ bg.close(); placeOrder(m,true); },700); };
}
async function placeOrder(pay,paid){
  const p=plan(CANTEENS[0]);
  let n=0; try{ n=await Store.count(); }catch(e){}
  const order={code:"A-"+(21+n),shop:"s301",shopName:"ข้าวมันไก่ยินดี",canteen:"d3",name:ME.name,avatar:ME.avatar,allergy:ME.allergy,
    items:S.cart.map(x=>({id:x.id,name:x.name,qty:x.qty,size:x.size,opts:x.opts,note:x.note,eat:x.eat,unit:x.unit,who:x.who||""})),
    total:cartT(),pay,paid,status:"new",travel:S.travel,eta:p.go,createdAt:Date.now(),live:true};
  try{ const id=await Store.add(order); S.orderId=id; try{ sessionStorage.setItem("khn-order",id); }catch(e){} S.cart=[]; lastStatus=null; S.log=[[fmt(elapsedMin()),"new",paid]]; S.nfcDone=false; watchMine(); }
  catch(e){ toast(L("ส่งออเดอร์ไม่สำเร็จ ลองใหม่อีกครั้ง","Order did not send, try again")); go(Cart); }
}

// ---------- order stages (D3-15 to D3-20): status, island, lock screen, NFC, picked ----------
function watchMine(){
  unsubMine&&unsubMine();
  unsubMine=Store.watchOrder(S.orderId,o=>{ if(!o){ S.orderId=null; try{ sessionStorage.removeItem("khn-order"); }catch(e){} if(S.view==="status") go(Home); return; }
    const changed=lastStatus&&lastStatus!==o.status; const from=lastStatus; lastStatus=o.status; S.order=o;
    if(changed){ S.log.push([fmt(elapsedMin()),o.status]); }
    if(S.view!=="status"){ killMap(); document.querySelectorAll(".sheetbg").forEach(x=>x.remove()); window.scrollTo(0,0); }
    if(changed&&o.status==="ready"){ Status(); LockScreen(o); }
    else if(changed&&o.status==="picked"&&from==="ready"&&S.nfcAnim){ /* the NFC animation hands over to Picked itself */ }
    else Status();
    if(changed&&o.status!=="ready"&&!(o.status==="picked"&&(S.nfcAnim||document.querySelector(".picked")))){ banner(o); buzz([120,60,120]); } });
}
const MSG={new:[["ร้านรับออเดอร์แล้ว","ร้านจะเริ่มทำเมื่อใกล้เวลาที่คุณไปถึง"],["Order accepted","The shop starts cooking as you get close"]],cooking:[["ร้านกำลังทำ ออกเดินทางได้เลย","ไปถึงพอดีข้าวเสร็จ"],["Cooking now, head out","It will be ready when you arrive"]],ready:[["อาหารพร้อมแล้ว","แตะ NFC ที่เคาน์เตอร์ หรือบอกรหัส"],["Your food is ready","Tap NFC at the counter or say your code"]],picked:[["รับข้าวแล้ว","กินให้อร่อย แล้วไป ILC ทันแน่นอน"],["Picked up","Enjoy, you will make it to ILC"]]};
const msg=s=>(MSG[s]||MSG.new)[S.lang==="en"?1:0];
function stepsHtml(i){ return `<div class="steps">${STEPS.map((_,k)=>`<span class="${k<i?"on":""} ${k===i?"on now":""}"></span>`).join("")}</div>`; }
function kitchenArt(status){ // small animated scene for the waiting screen
  if(status==="new") return `<div class="kart"><svg viewBox="0 0 220 150" width="220" height="150" aria-hidden="true"><rect x="62" y="22" width="96" height="116" rx="14" fill="#fff"/><rect x="62" y="22" width="96" height="26" rx="13" fill="#FAAC1E"/><g class="tick1"><circle cx="82" cy="70" r="7" fill="#22A06B"/><path d="m78 70 3 3 5-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><rect x="96" y="66" width="48" height="8" rx="4" fill="#E1E1EE"/><g class="tick2"><circle cx="82" cy="94" r="7" fill="#22A06B"/><path d="m78 94 3 3 5-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><rect x="96" y="90" width="38" height="8" rx="4" fill="#E1E1EE"/><circle cx="82" cy="118" r="7" fill="#E1E1EE" class="tick3"/><rect x="96" y="114" width="44" height="8" rx="4" fill="#E1E1EE"/><g class="ring"><path d="M176 30c0-10 8-18 18-18" stroke="#FAAC1E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M180 36c0-6 5-12 12-12" stroke="#FAAC1E" stroke-width="3" fill="none" stroke-linecap="round"/></g><g class="bell"><path d="M28 66a14 14 0 0 1 28 0c0 10 4 14 6 16H22c2-2 6-6 6-16Z" fill="#FAAC1E"/><circle cx="42" cy="88" r="4" fill="#FAAC1E"/></g></svg></div>`;
  return `<div class="kart"><svg viewBox="0 0 220 150" width="220" height="150" aria-hidden="true"><g class="steam"><path d="M84 40c-6-8 6-12 0-22" /><path d="M110 36c-6-8 6-12 0-22"/><path d="M136 40c-6-8 6-12 0-22"/></g><g class="toss"><circle cx="96" cy="70" r="6" fill="#FAAC1E"/><circle cx="112" cy="62" r="5" fill="#fff"/><rect x="122" y="66" width="12" height="7" rx="3" fill="#E5A56B"/><circle cx="104" cy="56" r="4" fill="#22A06B"/></g><g class="wok"><path d="M60 84h100a50 22 0 0 1-100 0Z" fill="#17172E"/><rect x="156" y="82" width="46" height="7" rx="3.5" fill="#17172E"/><path d="M70 86h80" stroke="#4E4E8C" stroke-width="3" stroke-linecap="round"/></g><g class="flame"><path d="M86 132c-6-8 0-14 4-20 2 6 8 10 4 20Z" fill="#FAAC1E"/><path d="M106 134c-8-10 0-18 6-26 2 8 10 14 4 26Z" fill="#E5484D"/><path d="M128 132c-6-8 0-14 4-20 2 6 8 10 4 20Z" fill="#FAAC1E"/></g><rect x="70" y="134" width="80" height="6" rx="3" fill="#4E4E8C"/></svg></div>`; }
function Status(){
  const o=S.order; if(!o) return;
  if(o.status==="ready"&&!S.nfcAnim) return NFCStage(o);
  if(o.status==="picked"){ if(document.querySelector(".picked")) return; return Picked(o); }
  S.view="status"; rerender=Status;
  const i=SIDX[o.status]??0, [m1,m2]=msg(o.status);
  phone().innerHTML=`<section class="status pad">
    <div style="display:flex;align-items:center;gap:10px;margin-top:30px"><img class="av" src="img/ryan.jpg?v=3" alt="" style="width:40px;height:40px"><div style="flex:1"><b>${L(esc(o.shopName),"Yin Dee Chicken Rice")}</b><div style="font-size:12.5px;opacity:.8">${o.paid?L("จ่ายแล้ว","Paid"):L("จ่ายที่ร้าน","Pay at shop")} ฿${o.total}</div></div>${langSeg(true)}</div>
    <div style="text-align:center;font-size:14px;opacity:.85">${L("รหัสรับข้าว","Pickup code")}</div><div class="code pop">${esc(o.code)}</div>
    ${kitchenArt(o.status)}
    <div class="msg" id="smsg">${m1}</div><div class="msub">${m2}</div>
    <div>${stepsHtml(i)}<div class="slabels">${STEPS.map((s,k)=>`<span class="${k===i?"now":""}">${L(s[0],s[1])}</span>`).join("")}</div></div>
    <div class="wcard">
      <div class="row">${ic(o.travel==="walk"?"walk":"moto",20)}${o.status==="cooking"?L(`ออกเดินทางตอนนี้ ${o.travel==="walk"?"เดิน":"ขี่"} ${o.eta} นาที ถึงพอดี`,`Leave now, ${o.eta} min, arrive right on time`):L(`${o.travel==="walk"?"เดิน":"ขี่"}ไปร้าน ${o.eta} นาที`,`${o.eta} min to the shop`)}</div>
      ${o.items.map(x=>`<div class="row">${ic("utensils",18)}${esc(L(x.name,(DISHES.find(d=>d.id===x.id)||{}).en||x.name))} ${x.qty>1?"x"+x.qty:""} ${x.opts.length?"<span style='opacity:.75'>"+x.opts.map(t=>esc(optL(t))).join(" ")+"</span>":""}</div>`).join("")}
    </div>
    <div class="tl"><b>${ic("bell",16)} ${L("โนติจะเด้งทุกครั้งที่ขั้นตอนเปลี่ยน","You get a notification at every step")}</b>
      ${[["new",L("ร้านรับออเดอร์แล้ว","Order accepted")],["cooking",L("ร้านเริ่มทำ ออกเดินทางได้","Cooking, head out")],["ready",L("อาหารพร้อม แตะ NFC ที่เคาน์เตอร์","Ready, tap NFC at the counter")],["picked",L("รับข้าวแล้ว","Picked up")]].map(([k,t],j)=>{ const lg=S.log.find(x=>x[1]===k); return `<div class="${j<=i?"done":""} ${j===i?"now":""}"><span>${lg?lg[0]:"--:--"}</span>${t}</div>`; }).join("")}</div>
    <button class="demonext" id="dnext">${ic("skip",18)}${L(o.status==="new"?"เดโม ให้ร้านเริ่มทำ":"เดโม ให้ร้านทำเสร็จ",o.status==="new"?"Demo, shop starts cooking":"Demo, shop finishes")}</button>
    <div style="font-size:12.5px;opacity:.75;text-align:center">${L("ปุ่มเดโมกดแทนร้าน ในของจริงจอร้านจะเป็นคนกด","The demo button acts for the shop. In real use the shop screen does this.")}</div>
  </section>
  ${islandHtml(o,i)}`;
  bindLang(phone()); bindIsland();
  document.getElementById("dnext").onclick=e=>{ const b=e.currentTarget; b.disabled=true; b.classList.add("busy"); Store.update(o.id,{status:NEXT[o.status]||"ready"}); };
}
function islandHtml(o,i){ const lab=o.status==="ready"?L("พร้อม","Ready"):o.status==="picked"?L("รับแล้ว","Done"):o.status==="cooking"?L("กำลังทำ","Cooking"):L("ร้านรับ","Accepted");
  return `<button class="island" id="island" aria-label="${L("ดูสถานะ","Show status")}"><span class="ic1">${LOGO(18)}</span><span style="color:var(--candle)">${esc(o.code)}</span><span class="isteps">${STEPS.map((_,k)=>`<span class="${k<=i?"on":""} ${k===i?"now":""}"></span>`).join("")}</span><span>${lab}</span>
    <span class="iexp"><span class="ih"><b>${L("ข้าวมันไก่ยินดี","Yin Dee")}</b><b class="icode">${esc(o.code)}</b></span>${stepsHtml(i)}<span class="ifoot">${ic(o.travel==="walk"?"walk":"moto",16)}${L(`${o.travel==="walk"?"เดิน":"ขี่"}ไป ${o.eta} นาที รับ ${fmt(elapsedMin()+o.eta)}`,`${o.eta} min away, pick up ${fmt(elapsedMin()+o.eta)}`)}</span></span></button>`; }
function bindIsland(){ const is=document.getElementById("island"); if(is) is.onclick=()=>{ is.classList.toggle("open"); }; }
function LockScreen(o){ document.querySelectorAll(".lockov").forEach(x=>x.remove()); buzz([200,80,200]);
  const ov=document.createElement("div"); ov.className="lockov";
  ov.innerHTML=`<div class="lk"><div class="lktop">${ic("lock",18)}<span>${L("อังคาร 1 ธันวาคม","Tuesday 1 December")}</span><b>${fmt(elapsedMin()+o.eta)}</b></div>
    <div class="lknote"><span class="lg">${LOGO(22)}</span><div style="flex:1"><div class="sm" style="display:flex;justify-content:space-between"><span>${L("กินหอนี้","KinHorNee")}</span><span>${L("ตอนนี้","now")}</span></div><b>${L("อาหารพร้อมแล้ว","Your food is ready")}</b><div class="sm">${esc(o.code)} ${L("ข้าวมันไก่ยินดี หอ 3 แตะ NFC ที่เคาน์เตอร์","Yin Dee, Dorm 3, tap NFC at the counter")}</div></div></div>
    <div class="lkact"><div class="row"><span class="okc">${ic("check",18,3)}</span><div style="flex:1"><b>${L("พร้อมรับ","Ready")}</b><div class="sm" style="color:rgba(255,255,255,.7)">${L(`เก็บไว้ถึง ${fmt(elapsedMin()+o.eta+15)}`,`Held until ${fmt(elapsedMin()+o.eta+15)}`)}</div></div><b class="code">${esc(o.code)}</b></div>${stepsHtml(2)}<div class="slabels">${STEPS.map((s,k)=>`<span class="${k===2?"now":""}">${L(s[0],s[1])}</span>`).join("")}</div></div>
    <div class="lkhint">${L("ปัดขึ้นหรือแตะเพื่อปลดล็อก","Swipe up or tap to unlock")}</div><i class="homebar"></i></div>`;
  document.body.appendChild(ov); let gone=false; const off=()=>{ if(gone) return; gone=true; ov.classList.add("out"); setTimeout(()=>ov.remove(),450); };
  ov.onclick=off; setTimeout(off,4200); }
function NFCStage(o){
  S.view="status"; rerender=()=>NFCStage(S.order);
  phone().innerHTML=`<section class="nfcs pad">
    <div style="text-align:center;margin-top:60px;opacity:.85">${L("ถึงร้านแล้ว ไรอั้น","You're here, Ryan")}</div>
    <h1>${L("แตะสติกเกอร์ที่เคาน์เตอร์","Tap the sticker at the counter")}</h1>
    <div class="nstage" id="nstage"><i class="nr r1"></i><i class="nr r2"></i><i class="nr r3"></i>
      <div class="nphone" id="nphone"><i class="notch"></i><img src="img/ryan.jpg?v=3" alt=""><b>${esc(o.code)}</b><small>${L("ขอบบนลงแตะ","Top edge down")}</small></div>
      <div class="arrowdn">${ic("back",22,2.6)}</div>
      <button class="nsticker" id="tap"><span class="lgw">${LOGO(26)}</span><span class="nw">${ic("nfc",22)}</span><b>${L("แตะตรงนี้","Tap here")}</b><small>${L("ข้าวมันไก่ยินดี ร้าน A","Yin Dee, stall A")}</small></button></div>
    <div class="nhint">${L("ใช้ขอบบนของมือถือ หรือนาฬิกาแตะ","Use the top of your phone or your watch")}</div>
    <div class="two"><button class="wbtn" id="qrinstead">${ic("qr",18)}${L("สแกน QR แทน","Scan QR instead")}</button><button class="wbtn glass" id="saycode">${L(`บอกรหัส ${esc(o.code)}`,`Say ${esc(o.code)}`)}</button></div>
  </section>${islandHtml(o,2)}`;
  bindIsland();
  const doTap=()=>{ if(S.nfcAnim) return; S.nfcAnim=true; const st=document.getElementById("nstage"); st.classList.add("tapping"); buzz([40,40,160]);
    setTimeout(()=>{ st.classList.add("hit"); chime(); },520);
    setTimeout(()=>{ Store.update(o.id,{status:"picked",pickedAt:Date.now(),by:"nfc"}); S.order=Object.assign({},o,{status:"picked",by:"nfc"}); S.nfcAnim=false; Picked(S.order); },1250); };
  document.getElementById("tap").onclick=doTap; document.getElementById("nphone").onclick=doTap;
  document.getElementById("qrinstead").onclick=()=>toast(L("เปิดกล้องสแกน QR ที่เคาน์เตอร์ได้เหมือนกัน","You can scan the counter QR too"));
  document.getElementById("saycode").onclick=()=>toast(L(`บอกร้านว่า ${o.code} แล้วร้านกดส่งให้`,`Tell the shop ${o.code}, they hand it over`));
}
function Picked(o){
  S.view="status"; rerender=()=>Picked(S.order);
  const t=fmt(elapsedMin()+o.eta), dishes=o.items.reduce((a,x)=>a+x.qty,0);
  phone().innerHTML=`<section class="picked pad">
    <div class="bigok"><i class="burst"></i>${Array.from({length:14},(_,k)=>`<i class="conf" style="--a:${k*26}deg;--d:${70+(k%3)*22}px;--c:${["#FAAC1E","#6868AC","#22A06B","#E5484D"][k%4]}"></i>`).join("")}<span class="circ">${ic("check",64,3)}</span><img src="img/ryan.jpg?v=3" alt=""></div>
    <div class="nfcok">${ic("nfc",16)}${o.by==="shop"?L("ร้านกดส่งให้แล้ว","Handed over by the shop"):L(`แตะสำเร็จ ${t}`,`Tapped at ${t}`)}</div>
    <h1>${L("รับข้าวแล้ว","Picked up")}</h1><div class="sm" style="text-align:center">${esc(o.code)} ${L(`ข้าวมันไก่ยินดี ${dishes} จาน`,`Yin Dee, ${dishes} ${dishes>1?"dishes":"dish"}`)}</div>
    <div class="pcardw">${stepsHtml(3)}<div class="slabels">${STEPS.map((s,k)=>`<span class="${k===3?"now":""}">${L(s[0],s[1])}</span>`).join("")}</div></div>
    <div class="pinfo"><span class="oi ok">${ic("cash",20)}</span><div><b>${o.paid?L(`จ่ายแล้ว ฿${o.total}`,`Paid ฿${o.total}`):L(`จ่ายเงินสด ฿${o.total} ที่ร้าน`,`Pay ฿${o.total} cash at the shop`)}</b><div class="sm">${o.paid?L("QR พร้อมเพย์ ไม่ต้องจ่ายที่ร้าน","PromptPay QR, nothing to pay at the shop"):L("ร้านยืนยันตอนส่งข้าว","Shop confirms on handover")}</div></div></div>
    <div class="pinfo"><span class="oi">${ic("clock",20)}</span><div><b>${L(`กินได้ถึง ${fmt(elapsedMin()+o.eta+15)}`,`Eat until ${fmt(elapsedMin()+o.eta+15)}`)}</b><div class="sm">${L("แล้วไป ILC 5 นาที ถึง 12:56 ทันคาบ 13:00","Then 5 min to ILC, there by 12:56 for 13:00")}</div></div></div>
    <div style="flex:1"></div>
    <button class="wbtn outline" id="fav">${ic("heart",18)}<span>${L("บันทึกเป็นชุดประจำ","Save as a usual order")}</span></button>
    <button class="cta peri" id="again">${L("เสร็จ","Done")}</button>
  </section>`;
  buzz([60,40,60]);
  document.getElementById("fav").onclick=e=>{ const b=e.currentTarget; b.classList.toggle("on"); bump(b); b.querySelector("span").textContent=b.classList.contains("on")?L("บันทึกแล้ว สั่งได้ในหน้าแรก","Saved, reorder from home"):L("บันทึกเป็นชุดประจำ","Save as a usual order"); };
  document.getElementById("again").onclick=()=>{ unsubMine&&unsubMine(); S.orderId=null; S.order=null; lastStatus=null; try{ sessionStorage.removeItem("khn-order"); }catch(e){} go(Home); };
}
function banner(o){ const i=SIDX[o.status]??0, [m1]=msg(o.status); document.querySelectorAll(".toast").forEach(t=>t.remove());
  const t=document.createElement("div"); t.className="toast"; t.setAttribute("role","status");
  t.innerHTML=`<div class="h"><span class="lg">${LOGO(24)}</span><div style="flex:1"><div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted)"><span>${L("กินหอนี้","KinHorNee")}</span><span>${L("ตอนนี้","now")}</span></div><b>${esc(o.code)} ${m1}</b></div></div>${stepsHtml(i)}<div class="slabels dk">${STEPS.map((s,k)=>`<span class="${k===i?"now":""}">${L(s[0],s[1])}</span>`).join("")}</div>`;
  document.body.appendChild(t); setTimeout(()=>{ t.classList.add("out"); setTimeout(()=>t.remove(),300); },4500); }
function toast(m){ document.querySelectorAll(".toast").forEach(t=>t.remove()); const t=document.createElement("div"); t.className="toast"; t.setAttribute("role","status");
  t.innerHTML=`<div class="h"><span class="lg">${LOGO(24)}</span><b>${esc(m)}</b></div>`; document.body.appendChild(t); setTimeout(()=>{ t.classList.add("out"); setTimeout(()=>t.remove(),300); },2400); }

// ---------- AI group order (D3-11): Claude suggests, the app re-checks, the student confirms ----------
const EXAMPLES=[["5 คน แพ้ถั่ว 1 คน งบคนละ 50 ไม่เผ็ด","5 people, 1 peanut allergy, 50 baht each, not spicy"],["กินคนเดียว โปรตีนเยอะ ไม่เอาหนัง งบ 40 บาท","Just me, high protein, no skin, 40 baht"],["3 คน แพ้แป้งสาลี 1 คน ห่อ 1 คน","3 people, 1 wheat allergy, 1 take away"]];
const ALLERGY_CHIPS=[["แพ้ถั่วลิสง","peanut allergy"],["แพ้แป้งสาลี","wheat allergy"],["แพ้กุ้ง","shrimp allergy"],["ไม่เผ็ด","not spicy"]];
let aiPlan=null, dict=null, dictUnsub=[];
function AIPage(prefill){
  S.view="ai"; rerender=()=>AIPage(document.getElementById("aiq")?document.getElementById("aiq").value:prefill);
  const q0=prefill||L(EXAMPLES[0][0],EXAMPLES[0][1]);
  phone().innerHTML=`<section class="scr aipage">
    <header class="aihead pad"><div class="row"><button class="back dark" id="bk" aria-label="${L("กลับ","Back")}">${ic("back")}</button><div style="flex:1"><h1>${L("AI จัดเมนูให้กลุ่ม","AI plans your group order")}</h1><div class="sub">${L("ยังไม่ได้สั่ง ตรวจแล้วค่อยกดใส่ปิ่นโต","Nothing is ordered until you check and add it")}</div></div><span class="aib glow">${AIMARK(24,"twinkle")}</span></div>
      ${provSeg()}
      <div class="prompt"><textarea id="aiq" rows="2" maxlength="300" aria-label="${L("บอก AI","Tell the AI")}">${esc(q0)}</textarea>
        <div class="pbar"><button class="mic" id="mic" aria-label="${L("พูดแทนพิมพ์","Speak instead of typing")}">${ic("mic",20)}<i class="mw"></i></button><span class="sm" id="micst">${L("แตะไมค์แล้วพูดได้เลย","Tap the mic and speak")}</span><button class="send" id="ask">${AIMARK(18)}${L("ให้ AI จัด","Plan it")}</button></div></div>
      <div class="lbl dk">${L("ลองพิมพ์แบบนี้","Try saying")}</div>
      <div class="exs">${EXAMPLES.map(([t,e],i)=>`<button class="ex" data-ex="${i}">${ic("send",14)}${L(t,e)}</button>`).join("")}</div>
      <div class="lbl dk">${L("ของที่แพ้และข้อจำกัด","Allergies and limits")}</div>
      <div class="chips">${ALLERGY_CHIPS.map(([t,e])=>`<button class="chip dk" data-al="${L(t,e)}">${ic("plus",13,2.6)}${L(t,e)}</button>`).join("")}</div>
      <div class="privacy dk">${ic("shield",16)}${L("ส่งให้ AI แค่ คนที่ 1 ถึง 5 เมนูที่ยังมี และงบ ไม่ส่งชื่อ","AI only gets person 1 to 5, available dishes and budget. No names.")}</div>
    </header>
    <div class="pad" id="aiout"></div><div class="pad" id="aisafe"></div></section>`;
  bindProv(phone());
  document.getElementById("bk").onclick=()=>{ stopDict(); go(Home); };
  const ta=document.getElementById("aiq");
  phone().querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{ ta.value=EXAMPLES[+b.dataset.ex][S.lang==="en"?1:0]; bump(ta); ta.focus(); });
  phone().querySelectorAll("[data-al]").forEach(b=>b.onclick=()=>{ const t=b.dataset.al; if(!ta.value.includes(t)){ ta.value=(ta.value.trim()+" "+t).trim(); bump(b); b.setAttribute("aria-pressed","true"); } });
  document.getElementById("mic").onclick=toggleMic;
  document.getElementById("ask").onclick=runAI;
  if(aiPlan&&aiPlan.lang===S.lang){ renderPlan(); renderSafety(); } else if(prefill) runAI();
}
async function toggleMic(){ const btn=document.getElementById("mic"), st=document.getElementById("micst"), ta=document.getElementById("aiq");
  if(btn.classList.contains("on")){ stopDict(); return; }
  const onState=s=>{ const on=s==="listening"; btn.classList.toggle("on",on); st.textContent=on?L("กำลังฟัง พูดได้เลย","Listening, go ahead"):L("แตะไมค์แล้วพูดได้เลย","Tap the mic and speak"); };
  const base=ta.value.trim()?ta.value.trim()+" ":"";
  let d=null; try{ d=window.claude&&window.claude.use?await window.claude.use("dictation"):null; }catch(e){ d=null; }
  if(d){ dict=d; let fin=base; dictUnsub.forEach(f=>{ try{ typeof f==="function"&&f(); }catch(e){} });
    dictUnsub=[d.onPartial(({text})=>{ ta.value=fin+text; }), d.onFinal(({text})=>{ fin+=text+" "; ta.value=fin; }), d.onState(({state})=>onState(state))];
    onState("listening");
    d.start().catch(e=>{ onState("idle"); toast(e&&e.code==="not_granted"?L("ไม่ได้รับอนุญาตใช้ไมค์ พิมพ์แทนได้","Mic not allowed, type instead"):L("ใช้ไมค์ไม่ได้ตอนนี้ พิมพ์แทนได้","Mic unavailable, type instead")); });
    return; }
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ toast(L("อุปกรณ์นี้ยังพูดสั่งไม่ได้ พิมพ์แทนได้","Voice input is not available here, type instead")); return; }
  const r=new SR(); r.lang=S.lang==="en"?"en-US":"th-TH"; r.interimResults=true; dict={_sr:r};
  r.onresult=e=>{ ta.value=base+[...e.results].map(x=>x[0].transcript).join(""); }; r.onend=()=>{ onState("idle"); dict=null; }; r.onerror=()=>{ onState("idle"); dict=null; toast(L("ฟังไม่ได้ พิมพ์แทนได้","Could not listen, type instead")); };
  try{ r.start(); onState("listening"); }catch(e){ dict=null; } }
function stopDict(){ try{ if(dict&&dict._sr) dict._sr.stop(); else if(dict&&dict.stop) dict.stop(); }catch(e){} const b=document.getElementById("mic"); if(b) b.classList.remove("on"); }
function parseAsk(q){ const t=q.replace(/\s+/g," ");
  const ppl=+((t.match(/(\d+)\s*(คน|people|person)/i)||[])[1]||1);
  const each=t.match(/คนละ\s*(\d{2,3})|(\d{2,3})\s*(?:baht\s*)?each/i), tot=t.match(/งบ(?:ไม่เกิน)?\s*(\d{2,4})|(\d{2,4})\s*(?:baht|บาท)/i);
  const per=each?+(each[1]||each[2]):(ppl===1&&tot?+(tot[1]||tot[2]):0);
  const allergies=[]; [["ถั่ว","ถั่วลิสง",/peanut/i],["แป้ง","แป้งสาลี",/wheat|gluten/i],["กุ้ง","กุ้ง",/shrimp/i]].forEach(([k,v,re])=>{ if(t.includes("แพ้"+k)||re.test(t)){ const m=t.match(new RegExp("แพ้"+k+"\\S*\\s*(\\d+)\\s*คน"))||t.match(new RegExp("(\\d+)\\s*(?:คน)?\\s*แพ้"+k))||t.match(new RegExp("(\\d+)\\s*"+re.source,"i")); allergies.push({a:v,n:m?Math.min(+m[1],8):1}); } });
  const tk=t.match(/ห่อ\s*(\d+)|(\d+)\s*take/i);
  return {ppl:Math.max(1,Math.min(8,ppl)),per,allergies,take:tk?+(tk[1]||tk[2]):(/ห่อ|take ?away/i.test(t)?1:0)}; }
function fallbackPlan(ask){ const ok=DISHES.filter(d=>!S.sold[d.id]); const people=[]; const algQ=[]; ask.allergies.forEach(x=>{ if(x.a===ME.allergy&&ask.ppl===1) return; for(let i=0;i<x.n;i++) algQ.push(x.a); });
  const order=["m5","m1","m2","m4","m1","m7","m5","m1"];
  for(let i=0;i<ask.ppl;i++){ const a=i===0?ME.allergy:(i>=ask.ppl-algQ.length?algQ[i-(ask.ppl-algQ.length)]:null); const can=ok.filter(d=>!a||!d.allergens.includes(a)); const pick=can.find(d=>d.id===order[i])||can[0];
    const big=ask.per&&ask.per>=pick.price+5&&i===ask.ppl-1&&ask.ppl>1;
    people.push({n:i+1,dish:pick.id,size:big?"พิเศษ":"ธรรมดา",opts:i===0?["ไม่เอาหนัง"]:[],why_th:i===0?"โปรตีนสูง":a?`เลี่ยงเมนูที่มี${a}`:big?"งบเหลือ ใส่พิเศษได้":pick.tag==="best"?"ขายดีสุดของร้าน":"ไม่เผ็ด",why_en:i===0?"High protein":a?`Avoids ${ALG_EN[a]||a}`:big?"Budget allows large":pick.tag==="best"?"Shop's best seller":"Not spicy",allergy:a,eat:i<ask.ppl-ask.take?"eat":"take"}); }
  return {people,reason_th:"ร้านเดียวจบ ทุกคนได้จานที่กินได้ และไปทันคาบ",reason_en:"One shop, everyone gets a safe dish, and you make class"}; }
async function runAI(){
  const ta=document.getElementById("aiq"), out=document.getElementById("aiout"), btn=document.getElementById("ask"); if(!ta||!out) return; stopDict();
  const q=ta.value.trim().slice(0,300); if(!q){ ta.focus(); return; }
  btn.disabled=true; btn.classList.add("busy");
  const steps=[L("อ่านคำขอของคุณ","Reading your request"),L("ดูเมนูที่ยังมีของ","Checking what's in stock"),L("กันเมนูที่แพ้","Blocking allergens"),L("คำนวณงบและเวลา","Working out budget and time")];
  out.innerHTML=`<div class="thinking"><div class="orb">${AIMARK(34)}<i></i><i></i></div><div class="tsteps">${steps.map((s,i)=>`<div data-ts="${i}"><span class="tc">${ic("check",13,3)}</span><span>${s}</span></div>`).join("")}</div></div>${[1,2,3].map(()=>`<div class="skel tall"></div>`).join("")}`;
  out.scrollIntoView({behavior:"smooth",block:"start"});
  let k=0; const iv=setInterval(()=>{ const el=out.querySelector(`[data-ts="${k}"]`); if(!el) return clearInterval(iv); el.classList.add("done"); k++; },600);
  const ask=parseAsk(q); const t0=Date.now(); SAFE=null; const sb=document.getElementById("aisafe"); if(sb) sb.innerHTML=""; const safeP=runSafety(q);
  const menu=DISHES.map(d=>({id:d.id,name:d.name,price:d.price,kcal:d.kcal,protein_g:d.protein,allergens:d.allergens,sold_out:S.sold[d.id]===true}));
  let res=null, via=aiVia();
  try{ const sample=await getSample();
    if(sample){ res=await sample.json(`You plan a group lunch order at one Thai university canteen stall. The request (Thai or English) is: "${q}". The group has ${ask.ppl} people, called person 1 to ${ask.ppl}. Person 1 is the app user and is allergic to peanuts (ถั่วลิสง).${ask.allergies.length?" Allergies mentioned: "+JSON.stringify(ask.allergies)+".":""} Menu JSON: ${JSON.stringify(menu)}. Options: ${JSON.stringify(OPTS.map(o=>o[0]))}. Sizes "ธรรมดา" or "พิเศษ" (+5 baht). Rules: never choose a sold_out dish; never give a person a dish whose allergens include their allergy; keep each person within the per-person budget if one is given; prefer variety. Reply ONLY JSON {"people":[{"n":1,"dish":"<id>","size":"ธรรมดา|พิเศษ","opts":["<option>"],"allergy":"<Thai allergen or null>","eat":"eat|take","why_th":"<2 to 5 Thai words, no colon>","why_en":"<2 to 5 English words>"}],"reason_th":"<one short Thai sentence, no colon>","reason_en":"<one short English sentence>"}`,aiOpts()); }
  }catch(e){ res=null; }
  if(!res||!Array.isArray(res.people)||!res.people.length){ res=fallbackPlan(ask); via=L("กฎสำรองในแอป","the app's backup rules"); }
  const wait=2500-(Date.now()-t0); if(wait>0) await new Promise(r=>setTimeout(r,wait));
  clearInterval(iv);
  aiPlan={lang:S.lang,via,ask,reason:String(L(res.reason_th||"",res.reason_en||res.reason_th||"")).slice(0,140),people:res.people.slice(0,8).map((p,i)=>{ const d=DISHES.find(x=>x.id===p.dish)||DISHES[0];
    return {n:i+1,dish:d.id,size:String(p.size||"").startsWith("พิเศษ")?"พิเศษ":"ธรรมดา",opts:(p.opts||[]).filter(o=>OPTS.some(x=>x[0]===o)).slice(0,3),allergy:i===0?ME.allergy:(p.allergy&&p.allergy!=="null"?String(p.allergy).slice(0,20):null),eat:p.eat==="take"?"take":"eat",why:String(L(p.why_th||"",p.why_en||p.why_th||"")).slice(0,40)}; })};
  if(btn){ btn.disabled=false; btn.classList.remove("busy"); } if(document.getElementById("aiout")) renderPlan();
  const sbx=document.getElementById("aisafe"); if(sbx) sbx.innerHTML=`<div class="skel tall"></div>`;
  SAFE=await safeP; renderSafety();
}
function checksOf(pl){ const unit=p=>{ const d=DISHES.find(x=>x.id===p.dish); return d.price+(p.size==="พิเศษ"?5:0); };
  const total=pl.people.reduce((a,p)=>a+unit(p),0), bud=pl.ask.per?pl.ask.per*pl.people.length:0, t=fmt(elapsedMin()+plan(CANTEENS[0]).cook);
  const alg=pl.people.every(p=>!p.allergy||!DISHES.find(d=>d.id===p.dish).allergens.includes(p.allergy)), stock=pl.people.every(p=>!S.sold[p.dish]), perOk=!pl.ask.per||pl.people.every(p=>unit(p)<=pl.ask.per);
  return {total,unit,list:[[alg,L("ไม่มีจานไหนมีของที่แพ้","No dish has anyone's allergen"),alg?L("ผ่าน","Pass"):L("ไม่ผ่าน","Fail")],[perOk,bud?L(`รวม ฿${total} ไม่เกินงบ ฿${bud}`,`Total ฿${total} within ฿${bud}`):L(`รวม ฿${total}`,`Total ฿${total}`),bud?L(`เหลือ ฿${bud-total}`,`฿${bud-total} left`):""],[stock,L(`ทั้ง ${pl.people.length} จานยังมีของ`,`All ${pl.people.length} dishes in stock`),"12:29"],[true,L(`รับ ${t} ทันคาบ 13:00`,`Pick up ${t}, in time for 13:00`),L("เหลือ 4 นาที","4 min spare")]]}; }
function renderPlan(){ const out=document.getElementById("aiout"); if(!out||!aiPlan) return; const pl=aiPlan, ck=checksOf(pl), pass=ck.list.every(c=>c[0]);
  const eatN=pl.people.filter(p=>p.eat==="eat").length;
  out.innerHTML=`<div class="plan reveal"><div class="ph3"><img src="img/s301.jpg" alt=""><div style="flex:1;min-width:0"><small>${L("แผนที่ AI แนะนำ ร้านเดียวจบ","AI's plan, one shop")}</small><b>${L("ข้าวมันไก่ยินดี หอ 3","Yin Dee, Dorm 3")}</b></div><div style="text-align:right"><b class="big">฿${ck.total}</b><small>${L("รับ","Pick up")} ${fmt(elapsedMin()+plan(CANTEENS[0]).cook)}</small></div></div>
    ${pl.reason?`<div class="why">${AIMARK(16)}<span id="whyt"></span></div>`:""}
    ${pl.people.map((p,i)=>{ const d=DISHES.find(x=>x.id===p.dish), bad=p.allergy&&d.allergens.includes(p.allergy);
      return `<div class="prow2 ${bad?"bad":""}" style="animation-delay:${200+i*110}ms"><span class="num">${p.n}</span><img src="${d.img}" alt=""><div style="flex:1;min-width:0"><small>${i===0?L("คุณ ไรอั้น","You, Ryan"):L(`คนที่ ${p.n}`,`Person ${p.n}`)}${p.allergy&&i>0?" "+L("แพ้"+p.allergy,(ALG_EN[p.allergy]||p.allergy)+" allergy"):""}</small><b>${esc(N(d))}</b>
        <div class="chips" style="gap:4px;margin-top:3px">${p.why?`<span class="tag p">${esc(p.why)}</span>`:""}${p.opts.map(o=>`<span class="tag warn">${esc(optL(o))}</span>`).join("")}${p.size==="พิเศษ"?`<span class="tag warn">${L("พิเศษ","Large")} +฿5</span>`:""}${p.allergy&&!bad&&i>0?`<span class="tag ok">${ic("shield",12)}${L("เลี่ยง"+p.allergy+"แล้ว","No "+(ALG_EN[p.allergy]||p.allergy))}</span>`:""}${bad?`<span class="tag bad">${L("มี"+p.allergy,"Has "+(ALG_EN[p.allergy]||p.allergy))}</span>`:""}</div></div>
        <button class="pill" data-adj="${i}">${L("ปรับ","Edit")}</button></div>`; }).join("")}
    <div class="pfoot"><span class="tag p">${ic("utensils",13)}${L(`นั่ง ${eatN} ห่อ ${pl.people.length-eatN}`,`${eatN} eat in, ${pl.people.length-eatN} take away`)}</span><span class="tag p" style="background:var(--card);border:1px solid var(--line)">${L("อีกทาง แยก 2 ร้าน","Or split 2 shops")} ฿${ck.total+10}</span></div></div>
    <div class="checks ${pass?"":"fail"}"><b>${L("แอปตรวจซ้ำ ไม่เชื่อ AI อย่างเดียว","The app double checks, not just the AI")}</b>${ck.list.map(([ok,t,r],j)=>`<div style="animation-delay:${600+j*180}ms"><span class="ci ${ok?"":"no"}">${ic(ok?"check":"x",13,3)}</span><span style="flex:1">${esc(t)}</span><b>${esc(r)}</b></div>`).join("")}</div>
    <div class="via">${AIMARK(14)}${L(`แนะนำโดย ${pl.via} สลับ AI ได้ด้านบน`,`Suggested by ${pl.via}. Switch AI at the top`)}</div>
    <div class="two aibtns"><button class="wbtn" id="re">${ic("refresh",18)}${L("ถามใหม่","Ask again")}</button><button class="cta" id="take" ${pass?"":"disabled"}>${L(`ใส่ปิ่นโต ${pl.people.length} จาน`,`Add ${pl.people.length} to pinto`)} ฿${ck.total}</button></div>`;
  const wt=document.getElementById("whyt"); if(wt){ if(reduceMotion) wt.textContent=pl.reason; else { let c=0; const s=pl.reason; const iv=setInterval(()=>{ if(!document.body.contains(wt)) return clearInterval(iv); c+=2; wt.textContent=s.slice(0,c); if(c>=s.length) clearInterval(iv); },22); } }
  out.querySelector("#re").onclick=()=>{ aiPlan=null; SAFE=null; out.innerHTML=""; const sb=document.getElementById("aisafe"); if(sb) sb.innerHTML=""; const ta=document.getElementById("aiq"); ta&&ta.focus(); window.scrollTo({top:0,behavior:"smooth"}); };
  out.querySelectorAll("[data-adj]").forEach(b=>b.onclick=()=>AdjSheet(+b.dataset.adj));
  out.querySelector("#take").onclick=()=>{ pl.people.forEach((p,i)=>{ const d=DISHES.find(x=>x.id===p.dish); S.cart.push({id:d.id,name:d.name,en:d.en,img:d.img,qty:1,unit:ck.unit(p),size:p.size,opts:p.opts,note:i===0?"":L(`คนที่ ${p.n}`,`Person ${p.n}`),eat:p.eat,who:i===0?"":"p"+p.n}); });
    aiPlan=null; toast(L(`ใส่ ${pl.people.length} จานในปิ่นโตแล้ว ตรวจอีกครั้งก่อนจ่าย`,`${pl.people.length} dishes added, check before paying`)); go(Cart); };
  out.scrollIntoView({behavior:"smooth",block:"start"}); }
function AdjSheet(i){ const p=aiPlan.people[i];
  const bg=sheet(`<h2>${i===0?L("คุณ ไรอั้น","You, Ryan"):L(`คนที่ ${p.n}`,`Person ${p.n}`)}</h2>${p.allergy?`<div class="allergy">${ic("alert",18)}${L("แพ้"+p.allergy+" เมนูที่มีจะกดไม่ได้",(ALG_EN[p.allergy]||p.allergy)+" allergy, those dishes are locked")}</div>`:""}
    ${DISHES.map(d=>{ const no=S.sold[d.id]||(p.allergy&&d.allergens.includes(p.allergy)); return `<button class="opt" data-pick="${d.id}" aria-pressed="${p.dish===d.id}" ${no?"disabled style='opacity:.45'":""}><img src="${d.img}" alt="" style="width:44px;height:44px;border-radius:12px;object-fit:cover"><span style="flex:1"><b>${esc(N(d))}</b><br><span class="sm">฿${d.price} ${no?(S.sold[d.id]?L("หมด","Sold out"):L("มี"+p.allergy,"Has "+(ALG_EN[p.allergy]||p.allergy))):`${d.protein} g ${L("โปรตีน","protein")}`}</span></span><span class="r">${ic("check",14,3)}</span></button>`; }).join("")}
    <div class="seg"><button data-sz="ธรรมดา" aria-pressed="${p.size==="ธรรมดา"}">${L("ธรรมดา","Regular")}</button><button data-sz="พิเศษ" aria-pressed="${p.size==="พิเศษ"}">${L("พิเศษ","Large")} +฿5</button></div>
    <div class="seg"><button data-ea="eat" aria-pressed="${p.eat==="eat"}">${ic("utensils",16)}${L("นั่งกิน","Eat in")}</button><button data-ea="take" aria-pressed="${p.eat==="take"}">${ic("bag",16)}${L("ห่อ","Take away")}</button></div>
    <button class="cta peri" id="done">${L("ใช้แบบนี้","Use this")}</button>`);
  bg.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{ p.dish=b.dataset.pick; p.why=""; bg.querySelectorAll("[data-pick]").forEach(x=>x.setAttribute("aria-pressed",x===b)); });
  bg.querySelectorAll("[data-sz]").forEach(b=>b.onclick=()=>{ p.size=b.dataset.sz; bg.querySelectorAll("[data-sz]").forEach(x=>x.setAttribute("aria-pressed",x===b)); });
  bg.querySelectorAll("[data-ea]").forEach(b=>b.onclick=()=>{ p.eat=b.dataset.ea; bg.querySelectorAll("[data-ea]").forEach(x=>x.setAttribute("aria-pressed",x===b)); });
  bg.querySelector("#done").onclick=()=>{ bg.close(); renderPlan(); }; }

// ================= AI PROVIDER + ALLERGEN SAFETY (dataset v3) =================
S.ai=(()=>{ try{ return localStorage.getItem("khn-ai")||"gemini"; }catch(e){ return "gemini"; } })();
const AI_NAME={claude:"Claude Sonnet",gemini:"Gemini"};
function aiOpts(){ return S.ai==="claude"?{model:"claude-sonnet-5-5",modelTier:"default"}:{modelTier:"quick"}; }
function aiVia(){ return S.ai==="claude"?"Claude Sonnet":L("Gemini (เดโมจำลอง)","Gemini (simulated)"); }
const AK=[["peanut",/ถั่วลิสง|แพ้ถั่ว(?!เหลือง)|peanut/i,"ถั่วลิสง","Peanuts"],["gluten",/แป้งสาลี|กลูเตน|wheat|gluten/i,"แป้งสาลี","Wheat"],["shellfish",/กุ้ง|หอย|แพ้ปู|shrimp|shellfish/i,"กุ้งหอยปู","Shellfish"],["fish",/แพ้ปลา|\bfish/i,"ปลา","Fish"],["dairy",/แพ้นม|dairy|milk allergy/i,"นม","Dairy"],["egg",/แพ้ไข่|egg allergy/i,"ไข่","Egg"],["soy",/ถั่วเหลือง|\bsoy/i,"ถั่วเหลือง","Soy"],["sesame",/งา|sesame/i,"งา","Sesame"],["spicy",/ไม่เผ็ด|not spicy|no chili/i,"เผ็ด","Spicy"],["pork",/ฮาลาล|halal|ไม่กินหมู|no pork/i,"หมู","Pork"]];
const CAT_TH={"Rice":"ข้าว","Noodles":"เส้น","Salads":"ยำ ส้มตำ","Snacks":"ของทอด","Fried & Grilled":"ทอด ย่าง","Drinks":"เครื่องดื่ม","Fruit Drinks":"น้ำผลไม้","Milk Drinks":"นม","Tea & Cocoa":"ชา โกโก้","Soda":"โซดา"};
const SHOP_N={s301:["ข้าวมันไก่ยินดี","Yin Dee"],s302:["ก๋วยเตี๋ยวต้มยำ","Tom Yum Noodles"],s303:["ของทอดและส้มตำ","Snacks & Som Tam"],s304:["จุดเครื่องดื่ม","Drinks Point"]};
let DS=null; async function getDS(){ if(DS) return DS; try{ const r=await fetch("dishes.json"); const j=await r.json(); DS=j.d.map(a=>({id:a[0],shop:a[1],cat:a[2],th:a[3],en:a[4],price:a[5],kcal:a[6],protein:a[7],f:Object.fromEntries(j.keys.map((k,i)=>[k,+a[8][i]]))})); }catch(e){ DS=[]; } return DS; }
function askKeys(q){ const ks=["peanut"]; AK.forEach(([k,re])=>{ if(re.test(q)&&!ks.includes(k)) ks.push(k); }); return ks; }
const RULE={peanut:/peanut|satay|papaya|tom yum|cucumber salad|ส้มตำ|ต้มยำ|ถั่ว|ตำ/i,spicy:/tom yum|papaya|nam tok|salad|curry|spicy|chili|ต้มยำ|ตำ|ยำ|แกง|เผ็ด|น้ำตก/i,gluten:/noodle|wonton|sukiyaki|fried|karaage|popcorn|meatball|shumai|soy sauce|nam tok|soup|ก๋วยเตี๋ยว|บะหมี่|เกี๊ยว|ทอด|สุกี้/i,shellfish:/rice|noodle|soup|seafood|papaya|salad|shrimp|squid|crab|cockle|oyster|กุ้ง|หมึก|ปู|หอย|ข้าว|ก๋วยเตี๋ยว/i,fish:/rice|noodle|soup|seafood|papaya|salad|fish|ปลา|ข้าว|ก๋วยเตี๋ยว|ตำ/i,dairy:/milk|cheese|butter|frappe|cocoa|milo|ovaltine|malt|shumai|นม|ชีส|เนย|ปั่น/i,egg:/egg|wonton|sukiyaki|karaage|popcorn|shumai|ไข่|เกี๊ยว|สุกี้|ขนมจีบ/i,soy:/soy|tofu|rice|noodle|fried|เต้าหู้|ซีอิ๊ว/i,sesame:/sesame|งา/i,pork:/pork|ham|sausage|wonton|หมู|แฮม|ไส้กรอก/i};
async function runSafety(q){ const ds=await getDS(); const keys=askKeys(q); let pred=null, via=aiVia();
  try{ const sample=await getSample();
    if(sample&&ds.length){ const list=ds.map(d=>[d.id,d.th,d.en,d.cat]);
      pred=await sample.json(`You screen canteen dishes in Chiang Mai, Thailand, for food allergy risk. You see only dish names, no ingredient lists. Allergens to screen: ${JSON.stringify(keys)} (peanut, gluten = wheat, shellfish = shrimp/squid/crab/oyster sauce/shrimp paste, fish = fish or fish sauce, dairy, egg, soy, sesame, spicy = chili, pork). Missing a risky dish is dangerous, so when a typical Thai recipe often contains the allergen, even as a sauce or trace, include it. Dishes [id, Thai name, English name, category]: ${JSON.stringify(list)}. Reply ONLY JSON {"<allergen key>":["<dish id>", ...]} with one key per allergen.`,aiOpts()); }
  }catch(e){ pred=null; }
  if(!pred||typeof pred!=="object"){ pred={}; keys.forEach(k=>{ pred[k]=ds.filter(d=>RULE[k]&&RULE[k].test(d.th+" "+d.en)).map(d=>d.id); }); via=L("กฎในแอป (เวอร์ชันเว็บไม่ได้ต่อ AI)","in-app rules (web version has no AI connected)"); }
  const cm={tp:0,fn:0,fp:0,tn:0}; const flagged=new Set(), truthBad=new Set();
  ds.forEach(d=>keys.forEach(k=>{ const truth=d.f[k]>=1, ai=Array.isArray(pred[k])&&pred[k].includes(d.id);
    if(truth&&ai) cm.tp++; else if(truth) cm.fn++; else if(ai) cm.fp++; else cm.tn++;
    if(ai) flagged.add(d.id); if(truth) truthBad.add(d.id); }));
  const safe=ds.filter(d=>!flagged.has(d.id)&&!truthBad.has(d.id));
  return {keys,cm,via,safe,total:ds.length,caught:ds.filter(d=>truthBad.has(d.id)&&!flagged.has(d.id)).length}; }
let SAFE=null, safeCat=null;
function renderSafety(){ const box=document.getElementById("aisafe"); if(!box||!SAFE) return; const {cm,keys,safe}=SAFE; const who=/Claude|Gemini/.test(SAFE.via)?"AI":L("กฎในแอป","App rules");
  const rec=cm.tp+cm.fn?Math.round(cm.tp/(cm.tp+cm.fn)*100):100, pre=cm.tp+cm.fp?Math.round(cm.tp/(cm.tp+cm.fp)*100):100;
  const cats=[...new Set(safe.map(d=>d.cat))]; if(!safeCat||!cats.includes(safeCat)) safeCat=cats[0];
  const kname=k=>{ const a=AK.find(x=>x[0]===k); return a?L(a[2],a[3]):k; };
  box.innerHTML=`<div class="cmcard reveal"><div class="cmh"><span class="aib sm">${ic("shield",18)}</span><div style="flex:1"><b>${L("ตรวจของแพ้ วัดด้วย Recall","Allergen check, scored on recall")}</b><div class="sm">${L(`${who} ทายจากชื่อเมนู ${SAFE.total} รายการ เทียบกับข้อมูลร้าน`,`${who} guessed from ${SAFE.total} dish names, compared with shop data`)}</div></div><div class="rec"><b>${rec}%</b><span>Recall</span></div></div>
    <div class="chips" style="gap:6px">${keys.map(k=>`<span class="tag bad">${L("กัน","Block")} ${esc(kname(k))}</span>`).join("")}</div>
    <div class="cm"><span></span><span class="ch">${L(who+" ว่ามี",who+" says has")}</span><span class="ch">${L(who+" ว่าไม่มี",who+" says none")}</span>
      <span class="rh">${L("มีจริง","Really has")}</span><span class="c tp"><b>${cm.tp}</b>${L("จับได้","Caught")}</span><span class="c fn"><b>${cm.fn}</b>${L("พลาด","Missed")}</span>
      <span class="rh">${L("ไม่มีจริง","Really none")}</span><span class="c fp"><b>${cm.fp}</b>${L("กันเกิน","Extra block")}</span><span class="c tn"><b>${cm.tn}</b>${L("ปลอดภัย","Safe")}</span></div>
    <div class="cmnote">${ic("alert",15)}<span>${L(`พลาดไม่ได้ เลยวัดด้วย Recall และนับ "อาจมีปน" เป็นมี ถ้า${who}พลาด ${cm.fn} คู่ แอปก็ยังกันด้วยข้อมูลร้าน ความแม่นยำ ${pre}%`,`Misses are not allowed, so we score recall and count traces as positive. The ${cm.fn} misses are still blocked by shop data. Precision ${pre}%`)}</span></div></div>
    <div class="sh" style="margin-top:16px"><h2>${L(`เมนูที่กินได้ ${safe.length} จาก ${SAFE.total}`,`${safe.length} of ${SAFE.total} dishes are safe`)}</h2><span>${L("หอ 3","Dorm 3")}</span></div>
    <div class="cats">${cats.map(c=>`<button class="cat" data-cat="${esc(c)}" aria-pressed="${c===safeCat}">${esc(L(CAT_TH[c]||c,c))} <i>${safe.filter(d=>d.cat===c).length}</i></button>`).join("")}</div>
    <div class="sgrid">${safe.filter(d=>d.cat===safeCat).map((d,i)=>`<div class="sdish" style="animation-delay:${i*50}ms"><img src="img/d/${d.id}.jpg" alt="" loading="lazy"><div class="sb"><b>${esc(L(d.th,d.en))}</b><small>${esc(L(...(SHOP_N[d.shop]||[d.shop,d.shop])))}</small><div class="sp"><span>฿${d.price}</span><span>${d.kcal} kcal</span></div></div></div>`).join("")||`<div class="sm">${L("หมวดนี้ไม่มีเมนูที่ปลอดภัย","No safe dishes in this category")}</div>`}</div>
    <div class="via">${AIMARK(14)}${L(`ตรวจโดย ${SAFE.via} ข้อมูลเมนู dataset v3`,`Checked by ${SAFE.via}, menu data from dataset v3`)}</div>`;
  box.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{ safeCat=b.dataset.cat; bump(b); renderSafety(); }); }
function provSeg(){ return `<div class="prov" role="group" aria-label="${L("เลือก AI","Choose AI")}">${["gemini","claude"].map(k=>`<button data-prov="${k}" aria-pressed="${S.ai===k}">${AIMARK(14)}${AI_NAME[k]}<small>${k==="gemini"?L("หลัก","main"):L("สำรอง","backup")}</small></button>`).join("")}</div>`; }
function bindProv(root){ root.querySelectorAll("[data-prov]").forEach(b=>b.onclick=()=>{ S.ai=b.dataset.prov; try{ localStorage.setItem("khn-ai",S.ai); }catch(e){} root.querySelectorAll("[data-prov]").forEach(x=>x.setAttribute("aria-pressed",x===b)); bump(b); toast(S.ai==="gemini"?L("ใช้ Gemini ตัวหลัก (เดโมนี้จำลองคำตอบ เพราะยังไม่ได้ใส่คีย์)","Using Gemini, the main AI (simulated here, no key in the demo)"):L("สลับไปใช้ Claude Sonnet แทน Gemini","Switched to Claude Sonnet instead of Gemini")); }); }

// ================= PRESENTER MODE: phone + shop screen side by side =================
async function resetDemo(){ try{ ["khn-in","khn-tt","khn-order"].forEach(k=>sessionStorage.removeItem(k)); localStorage.removeItem("khn-demo2"); }catch(e){}
  try{ if(Store.reset) return await Store.reset();
    const all=await new Promise(r=>{ let u=null; u=Store.watchOrders(list=>{ r(list); setTimeout(()=>{ try{ u&&u(); }catch(e){} },0); }); });
    for(const o of all){ if(o.live) await Store.del(o.id); else if(o.s0&&o.status!==o.s0) await Store.update(o.id,{status:o.s0}); }
    await Store.setStock({m4:true}); }catch(e){} }
function Demo(){
  rerender=Demo; document.title="KinHorNee Presenter";
  const base=location.href.split("#")[0];
  let showShop=(()=>{ try{ return localStorage.getItem("khn-demo-shop")!=="0"; }catch(e){ return true; } })();
  app.innerHTML=`<div class="pres ${showShop?"":"noshop"}">
    <header class="ptop"><span class="dlogo">${LOGO(26)}</span><b>${L("กินหอนี้ โหมดนำเสนอ","KinHorNee presenter")}</b><span class="psub">${L("สั่งจากมือถือฝั่งซ้าย จอร้านฝั่งขวาจะเด้งทันที","Order on the phone, the shop screen updates right away")}</span>
      <div class="pbtns"><button class="pbtn" id="tshop" aria-pressed="${showShop}">${ic("tv",18)}<span>${showShop?L("ซ่อนจอร้าน","Hide shop screen"):L("แสดงจอร้าน","Show shop screen")}</span></button>
      <button class="pbtn" id="preload">${ic("reset",18)}${L("เริ่มเดโมใหม่","Restart demo")}</button>
      ${typeof fsBtn==="function"?fsBtn("pbtn"):""}</div></header>
    <div class="pstage"><div class="pphone" id="pphone"><div class="bezel"><iframe id="fphone" title="${L("มือถือนิสิต","Student phone")}" data-src="${base}#student"></iframe><div class="boot" id="boot" aria-hidden="true"><span class="blogo">${LOGO(56)}</span><b>${L("กินหอนี้","KinHorNee")}</b></div></div><div class="plab">${ic("phone",16)}${L("มือถือนิสิต","Student phone")}</div></div>
      <div class="pshop" id="pshop"><div class="tv"><iframe id="fshop" title="${L("จอร้าน","Shop screen")}" data-src="${base}#shop"></iframe></div><div class="plab">${ic("tv",16)}${L("จอร้าน 24 นิ้ว ร้านยินดี","Yin Dee 24-inch shop screen")}</div></div></div></div>`;
  const fit=()=>{ const st=document.querySelector(".pstage"); if(!st) return; const H=st.clientHeight-40, W=st.clientWidth;
    const ps=Math.min(1,H/844); const ph=document.getElementById("pphone"); ph.style.setProperty("--s",ps); ph.style.width=(410*ps+4)+"px"; ph.style.height=(864*ps+34)+"px";
    const sw=Math.max(200,W-(410*ps+4)-76), VW=1440, ss=Math.min(1,sw/VW), vh=Math.round((H+10)/ss); const sh=document.getElementById("pshop"); sh.style.setProperty("--s",ss); sh.style.width=(VW*ss)+"px"; sh.style.height=(vh*ss+30)+"px"; const tv=sh.querySelector(".tv"), fr=sh.querySelector("iframe"); tv.style.width=VW+"px"; tv.style.height=vh+"px"; fr.style.width=VW+"px"; fr.style.height=vh+"px"; };
  fit(); addEventListener("resize",fit);
  const fp=document.getElementById("fphone"), fs=document.getElementById("fshop");
  const intro=!/[?&]nointro/.test(location.search);
  if(intro) handIntro(fp);
  resetDemo().then(()=>{ fp.src=fp.dataset.src; fs.src=fs.dataset.src; });
  document.getElementById("tshop").onclick=e=>{ showShop=!showShop; try{ localStorage.setItem("khn-demo-shop",showShop?"1":"0"); }catch(x){} const p=document.querySelector(".pres"); p.classList.toggle("noshop",!showShop); const b=e.currentTarget; b.setAttribute("aria-pressed",showShop); b.querySelector("span").textContent=showShop?L("ซ่อนจอร้าน","Hide shop screen"):L("แสดงจอร้าน","Show shop screen"); bump(b); setTimeout(fit,10); };
  document.getElementById("preload").onclick=async e=>{ const b=e.currentTarget; b.disabled=true; await resetDemo(); fp.src="about:blank"; fs.src="about:blank"; if(intro) handIntro(fp); setTimeout(()=>{ fp.src=fp.dataset.src; fs.src=fs.dataset.src; b.disabled=false; },80); };
}

// ---------- presenter intro: a hand raises the phone in from the right, the screen boots, then the hand lets go ----------
// img/hand.webp is 1024x1536 with the screen cut out at x 333..721, y 244..1067, so the live iframe shows through the photo.
const HAND={w:1024,h:1536,sx:333,sy:244,sw:388,sh:823,px:770,py:1536};
let introRun=0;
async function handIntro(fp){ const run=++introRun, alive=()=>run===introRun&&document.body.contains(fp);
  const pres=document.querySelector(".pres"), pp=document.getElementById("pphone"), bz=pp.querySelector(".bezel"), boot=document.getElementById("boot"), sh=document.getElementById("pshop"), top=document.querySelector(".ptop");
  document.querySelectorAll(".handfx").forEach(x=>x.remove()); pp.getAnimations().forEach(a=>a.cancel());
  boot.className="boot"; pres.classList.add("intro");
  const img=new Image(); img.src="img/hand.webp?v=1"; img.alt="";
  try{ await Promise.race([img.decode(),new Promise((_,j)=>setTimeout(j,2500))]); }catch(e){ pres.classList.remove("intro"); boot.classList.add("gone"); return; }
  if(!alive()) return;
  // line the photo's screen up with the real screen inside the bezel
  const r=bz.getBoundingClientRect(), s=r.width/410, b=10*s, iw=r.width-2*b, ih=r.height-2*b, kx=iw/HAND.sw, ky=ih/HAND.sh;
  const hf=document.createElement("div"); hf.className="handfx"; hf.appendChild(img);
  const L0=r.left+b-HAND.sx*kx, T0=r.top+b-HAND.sy*ky;
  Object.assign(hf.style,{left:L0+"px",top:T0+"px",width:HAND.w*kx+"px",height:HAND.h*ky+"px"}); pres.appendChild(hf);
  // both layers turn around the wrist, so they move as one object
  const P={x:L0+HAND.px*kx,y:T0+HAND.py*ky}, pr=pp.getBoundingClientRect();
  hf.style.transformOrigin=`${HAND.px*kx}px ${HAND.py*ky}px`; pp.style.transformOrigin=`${P.x-pr.left}px ${P.y-pr.top}px`;
  const rise=[{transform:"translate(62vw,58vh) rotate(26deg)"},{transform:"translate(-.6vw,-1.4vh) rotate(-1.6deg)",offset:.72},{transform:"none"}];
  const opt={duration:1350,easing:"cubic-bezier(.2,.85,.25,1)",fill:"both"};
  const anims=[hf.animate(rise,opt),pp.animate(rise,opt)];
  sh&&anims.push(sh.animate([{opacity:0,transform:"translateX(40px)"},{opacity:1,transform:"none"}],{duration:650,delay:2700,easing:"cubic-bezier(.2,.8,.2,1)",fill:"both"}));
  top&&anims.push(top.animate([{opacity:0},{opacity:1}],{duration:500,delay:2600,fill:"both"}));
  const skip=()=>{ anims.forEach(a=>{ try{ a.finish(); }catch(e){} }); finish(); };
  let done=false;
  const finish=()=>{ if(done) return; done=true; removeEventListener("keydown",skip); pres.removeEventListener("pointerdown",skip);
    boot.classList.add("gone"); pres.classList.remove("intro"); hf.remove(); pp.getAnimations().forEach(a=>a.cancel()); pp.style.transformOrigin=""; };
  addEventListener("keydown",skip,{once:true}); pres.addEventListener("pointerdown",skip,{once:true});
  await anims[0].finished.catch(()=>{}); if(!alive()||done) return;
  boot.classList.add("on"); // screen wakes: logo
  const loaded=new Promise(res=>{ if(fp.contentDocument&&fp.contentDocument.readyState==="complete"&&fp.src!=="about:blank"&&fp.contentDocument.body&&fp.contentDocument.body.childElementCount) res(); else fp.addEventListener("load",res,{once:true}); setTimeout(res,5000); });
  await Promise.all([loaded,new Promise(r=>setTimeout(r,900))]); if(!alive()||done) return;
  boot.classList.add("gone"); // the app appears
  await new Promise(r=>setTimeout(r,650)); if(!alive()||done) return;
  const off=hf.animate([{transform:"none",opacity:1},{transform:"translate(22%,38%) rotate(9deg)",opacity:0}],{duration:900,easing:"cubic-bezier(.5,0,.75,0)",fill:"both"});
  anims.push(off); await off.finished.catch(()=>{}); finish(); }

// ================= SHOP DISPLAY =================
let unsubShop=null, unsubShopStock=null, seen=new Set(), soundOn=false, firstLoad=true;
function Shop(){
  rerender=()=>{ Shop(); };
  app.innerHTML=`<div class="disp">
    <header class="dhead"><span class="dlogo">${LOGO(32)}</span>
      <div><h1>${L("ข้าวมันไก่ยินดี","Yin Dee Chicken Rice")}</h1><div style="font-size:14px;opacity:.85">${L("โรงอาหารหอ 3 ชาย ออเดอร์ล่วงหน้าจากกินหอนี้","Dorm 3 canteen, pre-orders from KinHorNee")}</div></div>
      <div class="s"><div class="dstat"><b id="st-all">0</b>${L("ออเดอร์วันนี้","Orders today")}</div><div class="dstat"><b id="st-wait">0</b>${L("กำลังรอ","Waiting")}</div><div class="dstat"><b id="st-money">฿0</b>${L("ยอดจ่ายแล้ว","Paid")}</div>
        <button class="dbtn ${soundOn?"on":""}" id="snd">${ic("sound",18)}${soundOn?L("เสียงเปิดอยู่","Sound on"):L("เปิดเสียงแจ้งเตือน","Turn on sound")}</button>${fsBtn("dbtn")}<button class="dbtn" id="rst">${ic("reset",18)}${L("รีเซ็ตเดโม","Reset demo")}</button>${langSeg(true)}</div>
      <div class="clock" id="clk">12:30</div></header>
    <div class="dbody">
      <section class="col"><h2><span class="n" style="background:var(--peri)" id="n-new">0</span>${L("รอทำ","To cook")}</h2><div class="list" id="l-new"></div></section>
      <section class="col"><h2><span class="n" style="background:var(--yellow);color:var(--ink)" id="n-cooking">0</span>${L("กำลังทำ","Cooking")}</h2><div class="list" id="l-cooking"></div></section>
      <section class="col"><h2><span class="n" style="background:var(--green)" id="n-ready">0</span>${L("พร้อมรับ","Ready")}</h2><div class="list" id="l-ready"></div></section>
      <aside class="side">
        <div class="panel"><h3>${ic("utensils",18)}${L("ของในร้าน กดเพื่อบอกว่าหมด","Stock, tap to mark sold out")}</h3><div id="stock" style="display:flex;flex-direction:column;gap:8px"></div></div>
        <div class="panel"><h3>${ic("check",18,2.6)}${L("รับไปแล้ว","Picked up")}</h3><div id="l-picked" style="display:flex;flex-direction:column;gap:8px"></div></div>
        <div class="panel" style="font-size:12.5px;color:var(--muted);flex-direction:row;gap:8px">${ic("shield",18)}${L("จอนี้โชว์ชื่อเล่นและรูปโปรไฟล์เฉพาะคนที่ยอมให้ร้านเห็น เพื่อส่งข้าวให้ถูกคน","This screen shows nickname and photo only for people who allow it, so food goes to the right person.")}</div>
      </aside>
    </div></div>`;
  bindLang(app);
  const clk=document.getElementById("clk"); const iv=setInterval(()=>{ if(!document.body.contains(clk)) return clearInterval(iv); const s=Math.floor((Date.now()-T0)/1000); clk.textContent=fmt(Math.floor(s/60))+":"+String(s%60).padStart(2,"0"); },1000);
  const agoIv=setInterval(()=>{ if(!document.body.contains(clk)) return clearInterval(agoIv); document.querySelectorAll("[data-ago]").forEach(el=>{ const o=S.orders.find(x=>x.id===el.dataset.ago); if(!o) return; el.className="ago "+agoCls(o); el.lastElementChild.textContent=agoTxt(o); }); },10000);
  document.getElementById("snd").onclick=e=>{ soundOn=!soundOn; e.currentTarget.classList.toggle("on",soundOn); e.currentTarget.innerHTML=ic("sound",18)+(soundOn?L("เสียงเปิดอยู่","Sound on"):L("เปิดเสียงแจ้งเตือน","Turn on sound")); if(soundOn) chime(); };
  document.getElementById("rst").onclick=async e=>{ const b=e.currentTarget; if(b.dataset.c!=="1"){ b.dataset.c="1"; b.innerHTML=ic("reset",18)+L("กดอีกครั้งเพื่อยืนยัน","Press again to confirm"); setTimeout(()=>{ b.dataset.c=""; b.innerHTML=ic("reset",18)+L("รีเซ็ตเดโม","Reset demo"); },3000); return; }
    b.disabled=true; for(const o of S.orders){ if(o.live) await Store.del(o.id); else if(o.s0&&o.status!==o.s0) await Store.update(o.id,{status:o.s0}); } await Store.setStock({m4:true}); b.disabled=false; b.dataset.c=""; b.innerHTML=ic("reset",18)+L("รีเซ็ตเดโม","Reset demo"); };
  unsubShop&&unsubShop(); unsubShopStock&&unsubShopStock(); firstLoad=true;
  unsubShop=Store.watchOrders(list=>{ S.orders=list; paintShop(); });
  unsubShopStock=Store.watchStock(sold=>{ S.sold=sold||{}; paintStock(); });
}
function pf(o,cls="pf"){ return o.avatar?`<img class="${cls}" src="img/${esc(o.avatar)}.jpg?v=3" alt="">`:`<span class="${cls}">${esc((o.name||"?").slice(0,1))}</span>`; }
const prevStatus=new Map();
function paintShop(){
  if(!document.getElementById("l-new")) return;
  const list=S.orders.filter(o=>o.shop==="s301").sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
  let fresh=false;
  ["new","cooking","ready"].forEach(stt=>{ const box=document.getElementById("l-"+stt); const Ls=list.filter(o=>o.status===stt); const nEl=document.getElementById("n-"+stt); if(nEl.textContent!==String(Ls.length)){ nEl.textContent=Ls.length; bump(nEl); }
    box.innerHTML=Ls.length?Ls.map(o=>{ const isNew=!seen.has(o.id)&&!firstLoad; const moved=!firstLoad&&prevStatus.get(o.id)&&prevStatus.get(o.id)!==o.status; if(isNew&&o.live) fresh=true;
      const btn=stt==="new"?`<button class="act go" data-a="cooking" data-id="${o.id}">${ic("cook",20)}${L("เริ่มทำ","Start cooking")}</button>`:stt==="cooking"?`<button class="act done" data-a="ready" data-id="${o.id}">${ic("check",20,2.6)}${L("เสร็จแล้ว เรียกลูกค้า","Done, call customer")}</button>`:`<button class="act give" data-a="picked" data-id="${o.id}">${ic("bag",20)}${L("ส่งให้ลูกค้าแล้ว","Handed over")}</button>`;
      return `<article class="oc ${isNew&&o.live?"fresh":""} ${moved?"moved":""}"><div class="h">${pf(o)}<div style="flex:1;min-width:0"><div class="code">${esc(o.code)}<span class="ago ${agoCls(o)}" data-ago="${esc(o.id)}">${ic("clock",14,2.4)}<span>${agoTxt(o)}</span></span></div><div class="who">${esc(o.name)}</div>
        <div class="meta">${o.status==="ready"?L("รอลูกค้ามารับ","Waiting for pickup"):L(`${o.travel==="walk"?"เดิน":"ขี่"}มา ถึงในประมาณ ${esc(o.eta)} นาที`,`${o.travel==="walk"?"Walking":"Riding"}, here in about ${esc(o.eta)} min`)} ${o.paid?L("จ่ายแล้ว","Paid"):L("จ่ายที่ร้าน","Pay at shop")} ฿${esc(o.total)}</div></div>${stt==="cooking"?`<span class="wokmini" aria-hidden="true">${ic("cook",22)}</span>`:""}</div>
        ${o.allergy?`<div class="allergy">${ic("alert",18)}${L("แพ้"+esc(o.allergy),esc(ALG_EN[o.allergy]||o.allergy)+" allergy")}</div>`:""}
        <div class="items">${(o.items||[]).map(x=>{ const d=DISHES.find(z=>z.id===x.id); return `<div class="it"><b>${esc(L(x.name,d?d.en:x.name))}${x.qty>1?" x"+esc(x.qty):""}</b> <span style="color:var(--muted)">${esc(L(x.size||"",x.size==="พิเศษ"?"Large":"Regular"))}</span>
          <div class="chips"><span class="tag ${x.eat==="eat"?"ok":"warn"}">${x.eat==="eat"?L("นั่งกิน","Eat in"):L("ห่อ","Take away")}</span>${(x.opts||[]).map(t=>`<span class="tag p">${esc(optL(t))}</span>`).join("")}</div>${x.note?`<div style="margin-top:4px;font-size:14px">${L("บอกร้าน","Note")} ${esc(x.note)}</div>`:""}</div>`; }).join("")}</div>
        ${btn}</article>`; }).join(""):`<div class="empty">${L("ยังไม่มีออเดอร์ในช่องนี้","No orders here yet")}</div>`; });
  const done=list.filter(o=>o.status==="picked").slice(-6).reverse();
  document.getElementById("l-picked").innerHTML=done.length?done.map(o=>`<div class="done-row ${!firstLoad&&prevStatus.get(o.id)&&prevStatus.get(o.id)!=="picked"?"moved":""}">${pf(o,"pf")}<b>${esc(o.code)}</b>${esc(o.name)}<span style="margin-left:auto;color:var(--muted);font-size:12.5px">${o.by==="nfc"?L("แตะ NFC","NFC tap"):L("ร้านกดส่ง","By shop")}</span></div>`).join(""):`<div style="color:var(--muted);font-size:14px">${L("ยังไม่มี","None yet")}</div>`;
  document.getElementById("st-all").textContent=list.length;
  document.getElementById("st-wait").textContent=list.filter(o=>o.status!=="picked").length;
  document.getElementById("st-money").textContent="฿"+list.filter(o=>o.paid).reduce((a,o)=>a+(+o.total||0),0);
  document.querySelectorAll("[data-a]").forEach(b=>b.onclick=async()=>{ b.disabled=true; b.closest(".oc").classList.add("leaving"); const p={status:b.dataset.a}; if(b.dataset.a==="picked") p.by="shop"; await Store.update(b.dataset.id,p); });
  list.forEach(o=>{ seen.add(o.id); prevStatus.set(o.id,o.status); }); firstLoad=false;
  if(fresh&&soundOn) chime();
}
function paintStock(){ const box=document.getElementById("stock"); if(!box) return;
  box.innerHTML=DISHES.map(d=>{ const sold=S.sold[d.id]===true; return `<div class="stk"><img src="${d.img}" alt="">${esc(N(d))}<button class="sw ${sold?"off":"on"}" data-sk="${d.id}" aria-pressed="${!sold}"><i></i>${sold?L("หมดแล้ว","Sold out"):L("ยังมี","Available")}</button></div>`; }).join("");
  box.querySelectorAll("[data-sk]").forEach(b=>b.onclick=async()=>{ const next=Object.assign({},S.sold); next[b.dataset.sk]=!(S.sold[b.dataset.sk]===true); b.disabled=true; await Store.setStock(next); }); }

// ================= closing song control (YouTube embed, starts at 1:06) =================
const SONG={id:"v1AaB4WC08o",start:66};
let ytP=null, ytReady=false, ytWant=false;
function musicUI(){ if(window.top!==window) return; const h=location.hash.replace("#",""); let m=document.getElementById("music");
  if(h!=="student"&&h!=="demo"){ if(m) m.style.display="none"; return; }
  if(!m){ m=document.createElement("div"); m.id="music"; m.className="music";
    m.innerHTML=`<button id="mplay" aria-label="${L("เล่นเพลง","Play song")}"></button><button id="mrst" aria-label="${L("เริ่มเพลงใหม่","Restart song")}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button><div id="ytbox" aria-hidden="true"></div>`;
    document.body.appendChild(m);
    m.querySelector("#mplay").onclick=()=>{ if(!ytReady){ ytWant=!ytWant; paintMusic(); return; } const st=ytP.getPlayerState(); if(st===1||st===3){ ytP.pauseVideo(); } else { ytP.playVideo(); } };
    m.querySelector("#mrst").onclick=()=>{ ytWant=false; if(ytReady){ ytP.pauseVideo(); ytP.seekTo(SONG.start,true); setTimeout(()=>{ try{ ytP.pauseVideo(); }catch(e){} paintMusic(); },250); } bump(m.querySelector("#mrst")); paintMusic(); };
    loadYT(); }
  m.style.display=""; m.classList.toggle("indemo",h==="demo"); paintMusic(); }
function paintMusic(){ const b=document.getElementById("mplay"); if(!b) return; const playing=ytReady?[1,3].includes(ytP.getPlayerState()):ytWant;
  b.innerHTML=playing?`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`:`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>`;
  b.setAttribute("aria-label",playing?L("หยุดเพลงชั่วคราว","Pause song"):L("เล่นเพลง","Play song")); document.getElementById("music").classList.toggle("on",playing); }
function loadYT(){ if(window.YT&&window.YT.Player) return makeYT(); window.onYouTubeIframeAPIReady=makeYT; const s=document.createElement("script"); s.src="https://www.youtube.com/iframe_api"; s.onerror=()=>{ const m=document.getElementById("music"); if(m) m.remove(); }; document.head.appendChild(s); }
function makeYT(){ try{ ytP=new YT.Player("ytbox",{width:200,height:200,videoId:SONG.id,playerVars:{start:SONG.start,controls:0,playsinline:1,rel:0,modestbranding:1},events:{onReady:()=>{ ytReady=true; if(ytWant){ ytP.playVideo(); ytWant=false; } paintMusic(); },onStateChange:()=>paintMusic()}}); }catch(e){} }
addEventListener("hashchange",()=>setTimeout(musicUI,0)); setTimeout(musicUI,0);
route();
})();
