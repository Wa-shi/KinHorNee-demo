// KinHorNee 3D campus map (real CMU buildings from OpenStreetMap), queue rings per canteen
(function(){
const LAT0=18.8, LON0=98.953, KX=111320*Math.cos(LAT0*Math.PI/180), KZ=110540;
const ll=(lat,lon)=>[(lon-LON0)*KX, -(lat-LAT0)*KZ];
const LV={calm:0x22A06B,mid:0xF5A400,busy:0xE5484D};
const level=q=>q>=12?"busy":q>=6?"mid":"calm";
const radius=q=>22+Math.min(q,40)*2.8;
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));

function KMap(host, data, canteens, opts={}){
  const W=()=>host.clientWidth||300, H=()=>host.clientHeight||300;
  canteens.forEach(c=>{ c.at = c.id==="d3" ? data.places.d3 : ll(c.ll[0],c.ll[1]); });
  const renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(W(),H());
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.setClearColor(0xEEF0F3);
  renderer.domElement.style.display="block";
  host.appendChild(renderer.domElement);
  const labels=document.createElement("div"); labels.className="kmap-labels"; host.appendChild(labels);
  const scene=new THREE.Scene(); scene.fog=new THREE.Fog(0xEEF0F3,1500,3400);
  const camera=new THREE.PerspectiveCamera(34,W()/H(),5,6000);
  const controls=new THREE.OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true; controls.dampingFactor=.08; controls.maxPolarAngle=1.25; controls.minDistance=150; controls.maxDistance=2600; controls.screenSpacePanning=false;
  scene.add(new THREE.HemisphereLight(0xffffff,0xC9C9E6,.78));
  const sun=new THREE.DirectionalLight(0xffffff,.62); sun.position.set(-500,900,420); sun.castShadow=true;
  sun.shadow.mapSize.set(1536,1536); Object.assign(sun.shadow.camera,{left:-1300,right:1300,top:1300,bottom:-1300,near:10,far:3000}); sun.shadow.bias=-0.0006; scene.add(sun);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000),new THREE.MeshLambertMaterial({color:0xEEF0F3})); ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);

  function merge(list){ let n=0; list.forEach(g=>n+=g.attributes.position.count); const P=new Float32Array(n*3),N=new Float32Array(n*3); let o=0;
    list.forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose();});
    const m=new THREE.BufferGeometry(); m.setAttribute("position",new THREE.BufferAttribute(P,3)); m.setAttribute("normal",new THREE.BufferAttribute(N,3)); return m; }
  const flat=g=>g.index?g.toNonIndexed():g;
  function areas(rings,y){ const out=[]; rings.forEach(f=>{ if(f.length<6) return; const s=new THREE.Shape(); for(let i=0;i<f.length;i+=2) i?s.lineTo(f[i],-f[i+1]):s.moveTo(f[i],-f[i+1]);
    const g=new THREE.ShapeGeometry(s); g.rotateX(-Math.PI/2); g.translate(0,y,0); out.push(flat(g)); }); return out; }
  function addFlat(list,color){ if(!list.length) return; const m=new THREE.Mesh(merge(list),new THREE.MeshLambertMaterial({color,side:THREE.DoubleSide})); m.receiveShadow=true; scene.add(m); }
  function ribbon(pts,w,y){ const pos=[],idx=[]; const n=pts.length/2;
    for(let i=0;i<n;i++){ const x=pts[2*i],z=pts[2*i+1]; const a=Math.max(0,i-1),b=Math.min(n-1,i+1);
      let dx=pts[2*b]-pts[2*a], dz=pts[2*b+1]-pts[2*a+1]; const L=Math.hypot(dx,dz)||1; dx/=L; dz/=L;
      pos.push(x-dz*w/2,y,z+dx*w/2, x+dz*w/2,y,z-dx*w/2); if(i){const k=2*i; idx.push(k-2,k-1,k, k-1,k+1,k);} }
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; }

  addFlat(areas(data.u||[],.04),0xE6E5F4);
  addFlat(areas(data.k||[],.08),0xE0E1E9);
  const G=[null,0xD5EBC6,0xC6E5B3,0xB9DFA6,0xA9D494];
  [1,2,3,4].forEach(k=>addFlat(areas((data.g||[]).filter(x=>x[0]===k).map(x=>x[1]),.1+k*.01),G[k]));
  addFlat(areas(data.w,.18),0xA8C8F0);
  const roads=data.r.filter(([w,p])=>p.length>=4);
  addFlat(roads.map(([w,p])=>flat(ribbon(p,w+2.6,.3))),0xC4C6D4);
  addFlat(roads.map(([w,p])=>flat(ribbon(p,w,.36))),0xFFFFFF);
  addFlat((data.f||[]).filter(p=>p.length>=4).map(p=>flat(ribbon(p,2.4,.42))),0xE7A36B);
  (data.fence||[]).forEach(p=>{ const pos=[]; for(let i=0;i<p.length/2-1;i++){ const x1=p[2*i],z1=p[2*i+1],x2=p[2*i+2],z2=p[2*i+3];
      pos.push(x1,0,z1, x2,0,z2, x2,5,z2, x1,0,z1, x2,5,z2, x1,5,z1); }
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.computeVertexNormals();
    const wall=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x6868AC,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false})); wall.renderOrder=1; scene.add(wall);
    scene.add(new THREE.Mesh(ribbon(p,4,.5),new THREE.MeshBasicMaterial({color:0x6868AC,side:THREE.DoubleSide}))); });

  function inside(pt,poly){ let c=false; for(let i=0,j=poly.length/2-1;i<poly.length/2;j=i++){ const xi=poly[2*i],zi=poly[2*i+1],xj=poly[2*j],zj=poly[2*j+1];
    if(((zi>pt[1])!=(zj>pt[1]))&&(pt[0]<(xj-xi)*(pt[1]-zi)/(zj-zi)+xi)) c=!c; } return c; }
  function cdist(pt,poly){ let x=0,z=0,n=poly.length/2; for(let i=0;i<n;i++){x+=poly[2*i];z+=poly[2*i+1];} return Math.hypot(x/n-pt[0],z/n-pt[1]); }
  function pick(pt){ let best=-1,bd=1e9; data.b.forEach((b,i)=>{ if(inside(pt,b.p)){bd=-1;best=i;} else if(bd>=0){const d=cdist(pt,b.p); if(d<bd&&d<45){bd=d;best=i;}} }); return best; }
  const role=new Map();
  canteens.forEach(c=>{ const i=pick(c.at); if(i>=0){ role.set(i,"canteen"); c.h=data.b[i].h; c.bi=i; } else c.h=8; });
  const rbI=pick(data.places.rb3); if(rbI>=0) role.set(rbI,"place");
  const groups={base:[],place:[]}; const cGeo=new Map();
  data.b.forEach((b,i)=>{ const s=new THREE.Shape(); const p=b.p; for(let k=0;k<p.length;k+=2) k?s.lineTo(p[k],-p[k+1]):s.moveTo(p[k],-p[k+1]);
    const g=new THREE.ExtrudeGeometry(s,{depth:b.h,bevelEnabled:false}); g.rotateX(-Math.PI/2);
    if(role.get(i)==="canteen") cGeo.set(i,g); else groups[role.get(i)||"base"].push(flat(g)); });
  const MATS={base:new THREE.MeshLambertMaterial({color:0xFFFFFF}),place:new THREE.MeshLambertMaterial({color:0x8484C0})};
  for(const k in groups){ if(!groups[k].length) continue; const geo=merge(groups[k]); const m=new THREE.Mesh(geo,MATS[k]); m.castShadow=true; m.receiveShadow=true; scene.add(m);
    if(k==="base") scene.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,25),new THREE.LineBasicMaterial({color:0xA9ABC0,transparent:true,opacity:.7}))); }

  // route RB3 -> dorm 3 canteen, moving dashes
  let routeTex=null, routeMesh=null;
  if(data.route&&data.route.length>=4){
    const c=document.createElement("canvas"); c.width=64; c.height=8; const x=c.getContext("2d");
    x.fillStyle="#6868AC"; x.fillRect(0,0,64,8); x.fillStyle="#FAAC1E"; x.fillRect(36,1,20,6);
    routeTex=new THREE.CanvasTexture(c); routeTex.wrapS=THREE.RepeatWrapping;
    const g=ribbon(data.route,7,.6); let L=0; const uv=[]; for(let i=0;i<data.route.length/2;i++){ if(i) L+=Math.hypot(data.route[2*i]-data.route[2*i-2],data.route[2*i+1]-data.route[2*i-1]); uv.push(L/22,0,L/22,1); }
    g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
    routeMesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:routeTex,side:THREE.DoubleSide})); routeMesh.renderOrder=2; routeMesh.visible=!!opts.route; scene.add(routeMesh);
  }

  const radial=(()=>{ const c=document.createElement("canvas"); c.width=c.height=256; const x=c.getContext("2d"); const g=x.createRadialGradient(128,128,0,128,128,128);
    g.addColorStop(0,"rgba(255,255,255,0.9)"); g.addColorStop(.55,"rgba(255,255,255,0.45)"); g.addColorStop(1,"rgba(255,255,255,0)"); x.fillStyle=g; x.fillRect(0,0,256,256); return new THREE.CanvasTexture(c); })();
  canteens.forEach(c=>{
    if(c.bi!==undefined){ c.mesh=new THREE.Mesh(cGeo.get(c.bi),new THREE.MeshLambertMaterial({color:0x22A06B})); c.mesh.castShadow=true; scene.add(c.mesh); }
    const mk=(geo,o,y)=>{ const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial(Object.assign({transparent:true,depthWrite:false,side:THREE.DoubleSide},o))); m.rotation.x=-Math.PI/2; m.position.set(c.at[0],y,c.at[1]); m.renderOrder=3; scene.add(m); return m; };
    c.disc=mk(new THREE.PlaneGeometry(1,1),{map:radial,opacity:.24},.8);
    c.ring=mk(new THREE.RingGeometry(.9,1,72),{opacity:.85},.9);
    c.wave=mk(new THREE.RingGeometry(.94,1,72),{opacity:0},.95);
    c.R=radius(c.q);
  });

  const pins=[];
  function addPin(cls,pos,y,onClick){ const b=document.createElement(onClick?"button":"div"); b.className="kpin "+cls; labels.appendChild(b);
    if(onClick) b.addEventListener("click",onClick); pins.push({el:b,v:new THREE.Vector3(pos[0],y,pos[1])}); return b; }
  function paint(c){ const lv=level(c.q); const col=LV[lv];
    [c.disc,c.ring,c.wave].forEach(m=>m.material.color.setHex(col)); if(c.mesh) c.mesh.material.color.setHex(col);
    c.pin.className="kpin "+lv; c.pin.innerHTML=`<span class="q">${c.q}</span>${esc(c.short)}`; }
  canteens.forEach(c=>{ c.pin=addPin("",c.at,c.h+6,()=>opts.onSelect&&opts.onSelect(c)); c.pin.setAttribute("aria-label",c.name); paint(c); });
  const rbPin=addPin("place",data.places.rb3,(rbI>=0?data.b[rbI].h:12)+70); rbPin.textContent="คุณอยู่ RB3";

  const HOME={t:new THREE.Vector3(),p:new THREE.Vector3()};
  function home(){ const a=data.places.rb3,b=data.places.d3; const k=W()<H()?1.5:(W()<600?1.25:1);
    HOME.t.set((a[0]+b[0])/2-40,0,(a[1]+b[1])/2+40); HOME.p.set(HOME.t.x-420*k,640*k,HOME.t.z+820*k); }
  home(); camera.position.copy(HOME.p); controls.target.copy(HOME.t);
  let fly=null;
  function flyTo(t,p){ fly={t0:controls.target.clone(),p0:camera.position.clone(),t1:t,p1:p,s:performance.now()}; }
  const v=new THREE.Vector3();
  function place(el,vec){ v.copy(vec).project(camera); const vis=v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1; el.hidden=!vis;
    if(vis) el.style.transform=`translate(${(v.x*.5+.5)*W()}px,${(-v.y*.5+.5)*H()}px) translate(-50%,-100%)`; }
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let alive=true, lastW=0, lastH=0;
  function frame(now){
    if(!alive) return;
    if(W()!==lastW||H()!==lastH){ lastW=W(); lastH=H(); camera.aspect=lastW/lastH; camera.updateProjectionMatrix(); renderer.setSize(lastW,lastH); }
    if(fly){ const k=Math.min(1,(now-fly.s)/900), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      controls.target.lerpVectors(fly.t0,fly.t1,e); camera.position.lerpVectors(fly.p0,fly.p1,e); if(k>=1) fly=null; }
    controls.update();
    const t=now/1000;
    canteens.forEach(c=>{ const lv=level(c.q); c.R+=(radius(c.q)-c.R)*.08; c.disc.scale.set(c.R*2,c.R*2,1); c.ring.scale.set(c.R,c.R,1);
      c.disc.material.opacity=.16+Math.min(c.q,30)/30*.22;
      const ph=reduce?0:((t*(lv==="busy"?.7:.4)+c.at[0]*.013)%1); c.wave.scale.set(c.R*(1+ph*.6),c.R*(1+ph*.6),1); c.wave.material.opacity=reduce?0:(lv==="calm"?.35:.7)*(1-ph); });
    if(routeTex&&!reduce) routeTex.offset.x=-t*.8;
    renderer.render(scene,camera);
    pins.forEach(p=>place(p.el,p.v));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return {
    setQ(id,q){ const c=canteens.find(x=>x.id===id); if(!c||c.q===q) return; c.q=q; paint(c); },
    focus(id,dist){ const c=canteens.find(x=>x.id===id); if(!c) return; const t=new THREE.Vector3(c.at[0],0,c.at[1]); flyTo(t,t.clone().add(camera.position.clone().sub(controls.target).setLength(dist||520))); },
    home(){ home(); flyTo(HOME.t.clone(),HOME.p.clone()); },
    route(on){ if(routeMesh) routeMesh.visible=on; },
    stop(){ alive=false; },
  };
}
window.KMap=KMap; window.KLevel=level;
})();
