
(()=> {
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let off=reduced.matches;
reduced.addEventListener('change',e=>{off=e.matches;});
const hero=document.querySelector('.hero#home');
if(hero){
 const c=document.createElement('canvas');c.className='network-canvas';c.setAttribute('aria-hidden','true');hero.prepend(c);
 const ctx=c.getContext('2d');let w=0,h=0,pts=[],mouse=null;
 function resize(){w=hero.clientWidth;h=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0);pts=Array.from({length:Math.min(65,Math.max(32,Math.floor(w/15)))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45}));}
 if(!ctx)return; resize();if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(hero);else window.addEventListener('resize',resize);
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};});hero.addEventListener('pointerleave',()=>mouse=null);
 function draw(){requestAnimationFrame(draw);if(off||document.hidden||!ctx)return;ctx.clearRect(0,0,w,h);
 for(let i=0;i<pts.length;i++){const p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
 for(const q of pts.slice(i+1).concat(mouse?[mouse]:[])){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<150){ctx.strokeStyle=`rgba(215,182,109,${.65*(1-d/150)})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
 ctx.fillStyle='#d7b66d';ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,Math.PI*2);ctx.fill();}}
 draw();
}
})();
