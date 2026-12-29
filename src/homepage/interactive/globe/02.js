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
