let initializedSection = null;
let cleanupSection = null;
let generation = 0;
let landData = null;

async function initGlobe() {
  const section = document.querySelector('.rl-global');
  if (!section || section === initializedSection) return;
  initializedSection = section;
  if (cleanupSection) cleanupSection();
  cleanupSection = null;
  const currentGeneration = ++generation;
  try {
    if (!landData) {
      const response = await fetch('/repeatless-import/assets/global-land.geojson');
      if (!response.ok) throw new Error('Could not load globe map');
      landData = await response.json();
    }
    if (currentGeneration !== generation || !section.isConnected) return;
    cleanupSection = createGlobalExperience(section, landData);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  } catch (error) {
    console.error('Could not initialize the global globe:', error);
    initializedSection = null;
  }
}

function createGlobalExperience(section, land) {
const cv = section.querySelector('.rl-global__canvas');
const ctx = cv.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const TAU = Math.PI*2, deg = Math.PI/180;
const vector = (lon,lat) => [Math.cos(lat*deg)*Math.sin(lon*deg),Math.sin(lat*deg),Math.cos(lat*deg)*Math.cos(lon*deg)];
const cities = [
  {name:'Toronto',country:'Canada',lon:-79.38,lat:43.65},
  {name:'New York',country:'United States',lon:-74.01,lat:40.71},
  {name:'London',country:'United Kingdom',lon:-0.13,lat:51.51,label:[-18,-23]},
  {name:'Dubai',country:'United Arab Emirates',lon:55.27,lat:25.2,label:[-23,30]},
  {name:'Bengaluru',country:'India',lon:77.59,lat:12.97,label:[25,25]},
  {name:'Sydney',country:'Australia',lon:151.21,lat:-33.87,label:[-15,24]}
].map(city=>({...city,point:vector(city.lon,city.lat)}));
const hub = cities[4];
const landCanvas = document.createElement('canvas');
landCanvas.width = 720;landCanvas.height = 360;
const map = landCanvas.getContext('2d');
const mapPath = new Path2D();
const continents=[];
for(const {geometry} of land.features){
  const polygons=geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates;
  for(const polygon of polygons) for(const ring of polygon){
    ring.forEach(([lon,lat],i)=>mapPath[i?'lineTo':'moveTo']((lon+180)*2,(90-lat)*2));
    mapPath.closePath();
    continents.push(ring.map(([lon,lat])=>vector(lon,lat)));
  }
}
map.fill(mapPath,'evenodd');
const rgba=map.getImageData(0,0,720,360).data;
const dots=[];
for(let lat=-82;lat<=83;lat+=1.22){
  const step=1.22/Math.cos(lat*deg);
  for(let lon=-180+((lat+82)%2)*.5;lon<180;lon+=step){
    const index=(Math.floor((90-lat)*2)*720+Math.floor((lon+180)*2))*4+3;
    if(rgba[index]>160) dots.push(vector(lon,lat));
  }
}
const grids=[];
for(let lat=-60;lat<=60;lat+=20) grids.push(Array.from({length:121},(_,i)=>vector(i*3-180,lat)));
for(let lon=-180;lon<180;lon+=20) grids.push(Array.from({length:61},(_,i)=>vector(lon,i*3-90)));
for(const city of cities){
  const a=hub.point,b=city.point;
  if(city===hub) continue;
  const angle=Math.acos(a.reduce((sum,v,i)=>sum+v*b[i],0));
  city.arc=Array.from({length:101},(_,i)=>{
    const t=i/100,k=1+Math.sin(t*Math.PI)*(.15+.105*angle);
    const factorA=Math.sin((1-t)*angle)/Math.sin(angle), factorB=Math.sin(t*angle)/Math.sin(angle);
    return a.map((v,j)=>k*(v*factorA+b[j]*factorB));
  });
}
let width=0,height=0,cx=0,cy=0,radius=0,dpr=1,compact=false;
let lon=50,lat=21,toLon=50,toLat=21,vx=0,vy=0,selected=null,hovered=null,drag=null,started=performance.now(),playing=false,lastTour=0,tourIndex=0,headings=[];
let cosLon,sinLon,cosLat,sinLat;
let userPaused=motion.matches, resumeAt=0, tourStarted=false;
const trace=section.querySelector('.rl-global__status');
const tour=section.querySelector('.rl-global__tour');
const tourLabel=tour.querySelector('span:last-child');
const tourIcon=tour.querySelector('span:first-child');
const controls=section.querySelector('.rl-global__cities');
const buttons=cities.map(city=>{
  const el=document.createElement('button');
  el.className='rl-global__city';el.type='button';el.setAttribute('aria-pressed','false');
  el.innerHTML='<strong>'+city.name+'</strong><small>'+city.country+'</small><span class="rl-global__city-arrow" aria-hidden="true">↗</span>';
  el.addEventListener('click',()=>{pauseForInteraction();choose(selected===city?null:city);});
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovered=city;});
  el.addEventListener('pointerleave',()=>{hovered=null;});
  controls.append(el);
  return el;
});
function choose(city){
  selected=city;
  vx=0;vy=0;started=performance.now();lastInteraction=started;
  const goal=city ? city.lon*.76+hub.lon*.24 : 50;
  toLon=lon+((goal-lon+540)%360+360)%360-180;
  toLat=city?Math.max(-19,Math.min(48,city.lat*.72+hub.lat*.28)):21;
  if(motion.matches){lon=toLon;lat=toLat;}
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(city===cities[i])));
  trace.textContent=!city?'6 cities · 6 countries':city===hub?'Cypher Ai · Bengaluru':'Cypher Ai → '+city.name;
  if(city) tourIndex=cities.indexOf(city);
}
function stopTour(){
  playing=false;
  section.classList.remove('rl-global--touring');
  tour.setAttribute('aria-pressed','false');
  tourLabel.textContent='Play network tour';
  tourIcon.textContent='▶';
  trace.setAttribute('aria-live','polite');
}
function startTour(){
  playing=true;
  resumeAt=0;
  lastTour=performance.now();
  section.classList.add('rl-global--touring');
  tour.setAttribute('aria-pressed','true');
  tourLabel.textContent='Pause network tour';
  tourIcon.textContent='Ⅱ';
  trace.setAttribute('aria-live','off');
  choose(cities[tourIndex]);
}
function pauseForInteraction(){
  stopTour();
  if(!userPaused && !motion.matches) resumeAt=performance.now()+6500;
}
tour.addEventListener('click',()=>{
  if(playing){ userPaused=true; resumeAt=0; stopTour(); return; }
  userPaused=false;
  tourStarted=true;
  startTour();
});
section.querySelector('.rl-global__next').addEventListener('click',()=>{
  pauseForInteraction();
  choose(cities[(tourIndex+1)%cities.length]);
});
section.querySelector('.rl-global__reset').addEventListener('click',()=>{
  pauseForInteraction();
  hovered=null;
  choose(null);
});
function size(){
  const rect=cv.getBoundingClientRect();
  width=rect.width;height=rect.height;compact=width<550;
  dpr=Math.min(devicePixelRatio,2);cv.width=Math.round(width*dpr);cv.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  cx=width*(compact?.50:.53);cy=height*(compact?.47:.50);
  radius=Math.min(width*(compact?.377:.358),height*(compact?.409:.417));
}
const resizeObserver=new ResizeObserver(size);
resizeObserver.observe(cv);size();
function projection([x,y,z]){
  const east=x*cosLon-z*sinLon;
  const forward=z*cosLon+x*sinLon;
  const north=y*cosLat-forward*sinLat;
  const depth=forward*cosLat+y*sinLat;
  return [cx+radius*east,cy-radius*north,depth,east,north];
}
function pathOnGlobe(points,stroke,lineWidth,raised=false,bounds=[0,points.length]){
  let pen=false;
  ctx.beginPath();
  for(let i=bounds[0];i<bounds[1];i++){
    const p=projection(points[i]);
    const visible=p[2]>=0 || (raised&&p[3]*p[3]+p[4]*p[4]>1.004);
    if(!visible){pen=false;continue;}
    if(pen)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);
    pen=true;
  }
  ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke();
}
function circle(x,y,r,fill,stroke=undefined,lineWidth=1){
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke();}
}
function drawGlobe(now){
  ctx.clearRect(0,0,width,height);
  cosLon=Math.cos(lon*deg);sinLon=Math.sin(lon*deg);cosLat=Math.cos(lat*deg);sinLat=Math.sin(lat*deg);
  const wash=ctx.createRadialGradient(cx,cy,radius*.88,cx,cy,radius*1.5);
  wash.addColorStop(0,'rgba(192,150,122,.18)');wash.addColorStop(1,'rgba(192,150,122,0)');
  circle(cx,cy,radius*1.5,wash);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-.26);
  ctx.setLineDash([1,5]);ctx.beginPath();ctx.ellipse(0,0,radius*1.27,radius*1.055,0,0,TAU);
  ctx.strokeStyle='#ae9984';ctx.stroke();ctx.setLineDash([]);ctx.restore();
  const lighting=ctx.createRadialGradient(cx-radius*.30,cy-radius*.42,radius*.03,cx-radius*.04,cy-radius*.07,radius*1.12);
  lighting.addColorStop(0,'#504237');lighting.addColorStop(.50,'#342922');lighting.addColorStop(.84,'#251e19');lighting.addColorStop(1,'#161310');
  circle(cx,cy,radius,lighting,'#45362c');
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,radius,0,TAU);ctx.clip();
  for(const grid of grids) pathOnGlobe(grid,'rgba(219,184,146,.145)',.64);
  for(const coast of continents) pathOnGlobe(coast,'rgba(232,191,156,.22)',.62);
  ctx.fillStyle='#d5ad88';
  const step=compact?1:1.42;
  for(const point of dots){
    const [x,y,z,e,n]=projection(point);
    if(z<.018)continue;
    ctx.globalAlpha=Math.max(.11,.29+.30*z-.12*e+.13*n);
    const s=step*(.55+.45*z);
    ctx.fillRect(x-s/2,y-s/2,s,s);
  }
  ctx.restore();
  const rim=ctx.createLinearGradient(cx-radius,cy-radius,cx+radius,cy+radius);
  rim.addColorStop(0,'#cead92');rim.addColorStop(.55,'#594032');rim.addColorStop(1,'#261c17');
  circle(cx,cy,radius+.2,null,rim,.85);
  const emphasis=hovered||selected;
  const paths=cities.filter(city=>city.arc&&city!==emphasis);
  if(emphasis?.arc)paths.push(emphasis);
  for(const city of paths){
    const highlighted=!emphasis||emphasis===hub||emphasis===city;
    const elapsed=now-started;
    const limit=!motion.matches&&selected===city?Math.round(Math.min(1,Math.max(.04,elapsed/960))*100)+1:101;
    ctx.shadowColor='#ff5128';ctx.shadowBlur=highlighted?9:0;
    pathOnGlobe(city.arc,highlighted?'#ff7046':'rgba(255,139,99,.24)',highlighted?1.7:.9,true,[0,limit]);
    ctx.shadowBlur=0;
    if(highlighted&&!motion.matches){
      const t=Math.floor((now*.034+cities.indexOf(city)*27)%112);
      pathOnGlobe(city.arc,'#ffd2a7',2.55,true,[Math.max(0,t-13),Math.min(limit,t+1)]);
      if(t<limit){
        const p=projection(city.arc[t]);
        if(p[2]>=0||p[3]*p[3]+p[4]*p[4]>1.004)circle(p[0],p[1],2.4,'#ffe6bc');
      }
    }
  }
  headings=[];
  for(const city of cities){
    const [x,y,z]=projection(city.point);
    if(z<.045)continue;
    const isHub=city===hub,active=isHub||city===emphasis||!emphasis;
    headings.push({city,x,y});
    if(active){
      const wave=motion.matches?.42:((now/2100+cities.indexOf(city)*.12)%1);
      circle(x,y,(isHub?11:5)+wave*(isHub?17:8),null,'rgba(255,124,80,'+(.7*(1-wave))+')');
    }
    circle(x,y,isHub?9:5,'#6b321d',active?'#ff986f':'#bd7855');
    circle(x,y,isHub?4:2.5,'#ffdeaf');
    if(!(isHub||city===emphasis||(!compact&&!selected&&city.label)))continue;
    const title=isHub?'Cypher Ai · Bengaluru':city.name;
    const [dx,dy]=city.label||[16,-26];
    ctx.font=(isHub?'800 ':'700 ')+(compact?'11px':'13px')+' RL Manrope,system-ui,sans-serif';
    const boxWidth=ctx.measureText(title).width+17,boxHeight=compact?22:25;
    const px=Math.min(width-boxWidth-5,Math.max(5,x+dx-(dx<0?boxWidth:0)));
    const py=y+dy-boxHeight/2;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(dx<0?px+boxWidth:px,py+boxHeight/2);
    ctx.strokeStyle='#ef9572';ctx.lineWidth=.8;ctx.stroke();
    ctx.beginPath();ctx.roundRect(px,py,boxWidth,boxHeight,4);
    ctx.fillStyle=isHub?'#fbecdc':'#2e221b';ctx.fill();ctx.strokeStyle=isHub?'#f5b791':'#81624c';ctx.stroke();
    ctx.textBaseline='middle';ctx.fillStyle=isHub?'#5b2715':'#fff0df';ctx.fillText(title,px+8,py+boxHeight/2);
  }
}
let last=0, animationFrame=0, visible=false, lastInteraction=performance.now();
function tick(now){
  const delta=Math.min(32,now-last)||16;
  last=now;
  if(playing && now-lastTour>4500){
    tourIndex=(tourIndex+1)%cities.length;
    choose(cities[tourIndex]);
    lastTour=now;
  }
  if(!playing && resumeAt && now>=resumeAt && !drag && !userPaused){
    startTour();
  }
  if(!drag){
    if(!motion.matches){
      if(!playing && now-lastInteraction>3500) toLon+=delta*.003;
      if(Math.abs(vx)+Math.abs(vy)>.005){toLon+=vx;toLat=Math.max(-75,Math.min(75,toLat+vy));vx*=.92;vy*=.92;}
      const ease=1-Math.exp(-delta*.008);
      lon+=(toLon-lon)*ease;lat+=(toLat-lat)*ease;
    } else {lon=toLon;lat=toLat;}
  }
  drawGlobe(now);
  if(visible && section.isConnected) animationFrame=requestAnimationFrame(tick);
}
const hit=(x,y)=>headings.find(h=>Math.hypot(h.x-x,h.y-y)<16)?.city;
cv.addEventListener('pointerdown',event=>{
  if(event.button!==0)return;
  const box=cv.getBoundingClientRect();
  drag={x:event.clientX,y:event.clientY,id:event.pointerId,moved:false,city:hit(event.clientX-box.left,event.clientY-box.top),touch:event.pointerType==='touch'};
  vx=0;vy=0;lastInteraction=performance.now();
  if(!drag.touch)cv.setPointerCapture(event.pointerId);
});
cv.addEventListener('pointermove',event=>{
  if(!drag){
    const box=cv.getBoundingClientRect();
    hovered=hit(event.clientX-box.left,event.clientY-box.top)||null;
    cv.toggleAttribute('data-over-marker',!!hovered);
    return;
  }
  if(drag.id!==event.pointerId)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(!drag.moved){
    if(Math.hypot(dx,dy)<5)return;
    if(drag.touch&&Math.abs(dy)>Math.abs(dx)){drag=null;return;}
    drag.moved=true;pauseForInteraction();hovered=null;cv.setPointerCapture(event.pointerId);cv.setAttribute('data-dragging','');
  }
  lon-=dx*.28;lat=Math.max(-75,Math.min(75,lat+dy*.24));toLon=lon;toLat=lat;
  if(!motion.matches){vx=-dx*.12;vy=dy*.10;}
  drag.x=event.clientX;drag.y=event.clientY;
});
function release(event){
  if(!drag||drag.id!==event.pointerId)return;
  if(!drag.moved&&drag.city&&event.type==='pointerup'){pauseForInteraction();choose(drag.city);}
  lastInteraction=performance.now();drag=null;cv.removeAttribute('data-dragging');
}
cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);
cv.addEventListener('pointerleave',()=>{if(!drag)hovered=null;});
cv.addEventListener('keydown',event=>{
  const offsets={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,12],ArrowDown:[0,-12]};
  if(!offsets[event.key])return;
  event.preventDefault();pauseForInteraction();lastInteraction=performance.now();
  toLon+=offsets[event.key][0];toLat=Math.max(-75,Math.min(75,toLat+offsets[event.key][1]));
});

const visibilityObserver = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible) {
    last = 0;
    if(!tourStarted && !motion.matches){
      tourStarted=true;
      userPaused=false;
      startTour();
    } else if(playing) {
      lastTour=performance.now();
    }
    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(tick);
  } else {
    cancelAnimationFrame(animationFrame);
    last = 0;
  }
}, { rootMargin: '80px' });
visibilityObserver.observe(section);
let scrollAnimation = null;
if (!motion.matches && window.gsap && window.ScrollTrigger) {
  const gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);
  scrollAnimation = gsap.context(() => {
    gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 18%', scrub: 0.7, invalidateOnRefresh: true }
    })
      .fromTo(section.querySelector('.rl-global__stage'), { y: 80, scale: .88, opacity: .1 }, { y: 0, scale: 1, opacity: 1, duration: 1, ease: 'none' }, 0)
      .fromTo(section.querySelector('.rl-global__intro'), { y: 48, opacity: .15 }, { y: 0, opacity: 1, duration: .7, ease: 'none' }, .12)
      .fromTo(section.querySelector('.rl-global__explore'), { y: 35, opacity: .2 }, { y: 0, opacity: 1, duration: .55, ease: 'none' }, .4);
  }, section);
}
return () => {
  visible = false;
  cancelAnimationFrame(animationFrame);
  visibilityObserver.disconnect();
  resizeObserver.disconnect();
  if (scrollAnimation) scrollAnimation.revert();
};

}


window.__rlInitGlobe = initGlobe;
initGlobe();
