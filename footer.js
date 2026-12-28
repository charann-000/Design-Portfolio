const foot=$('footer');
const icons={Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.5" r=".7"/>',Behance:'<path d="M2 5h5a3.5 3.5 0 010 7H2h6a3.5 3.5 0 010 7H2ZM15 6h6M22 15h-8c0-7 8-7 8 0M14 15q0 7 8 3"/>',LinkedIn:'<path stroke-width="3.4" d="M4 9v12M10 9v12M10 15c0-7 10-8 10-1v7"/><circle cx="4" cy="4" r="1"/>'};
const networks={Instagram:"https://www.instagram.com/",Behance:"https://www.behance.net/",LinkedIn:"https://www.linkedin.com/"};
foot.innerHTML='<div class="frow"><div class="ficons">'+Object.entries(p.socials).filter(([k,v])=>v).map(([k,v])=>'<a href="'+(v||networks[k])+'" target="_blank" rel="noopener" aria-label="'+k+'" title="'+k+(v?'':' (placeholder)')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'+icons[k]+'</svg></a>').join('')+'</div></div><div class="signature" aria-label="'+p.name+'"></div><div class="frow fbottom"><span>© 2027 Sri Charan Design Portfolio</span><a href="mailto:'+p.email+'">'+p.email+'</a><button type="button">Back to top ↑</button></div>';
const sig=$('.signature'),chars=[...p.name],ctx=document.createElement('canvas').getContext('2d');
ctx.font='bold 200px D, Arial';
const ribbon='<svg class="ribbon" aria-hidden="true" viewBox="0 0 1000 370" preserveAspectRatio="none"><g fill="none" stroke="#ff6b00" stroke-width="9" stroke-linecap="round"><path pathLength="1" d="M26 218Q152 125 193 220T337 232C393 182 246 67 348 85S455 209 391 201S293 113 400 166S663 259 592 138S699 11 720 116S548 124 613 183S925 146 831 246Q792 277 789 207T888 232Q913 268 974 209"/></g></svg>';
sig.innerHTML=ribbon;
const strand=sig.querySelector('path');
function flow(t){
 const wave=reduce.matches?0:Math.sin(t*.002)*8;
 const y=i=>letters[i].y, x=i=>letters[i].x;
 strand.setAttribute('d',`M24 ${211+wave} C83 143 142 137 ${198+x(1)} ${222+y(1)} S301 285 ${321+x(2)} ${169+y(2)*.6} C341 ${40-wave} 451 ${28+wave} ${493+x(5)} ${149+y(5)} S552 ${272+y(6)} ${599+x(6)} ${217+y(6)} C${649+x(6)} ${158+y(6)} 659 ${64-wave} 705 ${102-wave} S716 ${164+y(8)} ${749+x(8)} ${207+y(8)} C827 ${310+wave} 879 135 976 ${201-wave}`);
}
let letters=chars.map((c,i)=>{let el=document.createElement('span');el.textContent=c;el.setAttribute('aria-hidden','true');sig.append(el);return {el,c,i,x:0,vx:0,y:0,v:0,angle:0}});
function arrange(){let widths=chars.map(c=>ctx.measureText(c).width/200-.032),total=widths.reduce((a,b)=>a+b,0),size=Math.min(272,770/total),x=(1000-total*size)/2;
letters.forEach((a,i)=>{a.el.style.left=x/10+'%';a.el.style.fontSize=size/10+'cqw';x+=widths[i]*size})}
document.fonts.ready.then(arrange);arrange();
let running=false,start=0,px=-2,py=0;
let drag=null,lastFrame=0;
for(const a of letters){
 if(!a.c.trim())continue;
 const el=a.el;
 el.classList.add('draggable');
 el.onpointerdown=e=>{
  if(drag||e.button!==0)return;
  e.preventDefault();
  el.setPointerCapture(e.pointerId);
  drag={a,id:e.pointerId,x:e.clientX,y:e.clientY,left:a.x,top:a.y,scale:1000/sig.getBoundingClientRect().width};
  a.v=a.vx=0;
  px=-2;
  el.classList.add('held');
  wake();
 };
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
  if(drag?.id!==e.pointerId)return;
  el.classList.remove('held');
  drag=null;
  px=-2;
  if(reduce.matches)a.x=a.y=0;
  wake();
 };
}
function frame(t){
 const age=t-start,dt=Math.min(3,(t-lastFrame)*.06);
 lastFrame=t;
 for(const a of letters){
 const u=(age-a.i*62)/1000,dx=(parseFloat(a.el.style.left)/100+.04-px)*1000;
 const power=reduce.matches||drag?0:Math.max(0,1-Math.hypot(dx,py)/180);
 const goal=power*(py<0?52:-52);
 if(drag?.a!==a){
  if(reduce.matches)a.x=a.y=a.v=a.vx=0;
  for(let remaining=dt;remaining>0;remaining-=.5){
   const h=Math.min(.5,remaining), damping=Math.exp(-.36*h);
   a.vx=(a.vx-a.x*.105*h)*damping;
   a.v=(a.v+(goal-a.y)*.105*h)*damping;
   a.x+=a.vx*h;
   a.y+=a.v*h;
  }
  if(Math.hypot(a.x,a.y-goal,a.vx,a.v)<.02){a.x=a.vx=a.v=0;a.y=goal}
 }
let entry=reduce.matches?0:Math.exp(-5*Math.max(0,u))*Math.cos(10*Math.max(0,u));
a.angle=reduce.matches?0:[-10,8,-5,14,-8,6,-12,7,-6][a.i%9];
a.el.style.transform='translate('+a.x/10+'cqw, '+([0,-12,10,-6,7,-5,12,-10][a.i%8]+a.y-125*entry)/10+'cqw) rotate('+(a.angle+entry*28+power*dx*.18)+'deg)';
a.el.style.opacity=reduce.matches?1:Math.min(1,Math.max(0,u*6));}
flow(t);running=!reduce.matches&&sig.classList.contains("entered");if(running)requestAnimationFrame(frame)}
function wake(){if(!running){running=true;requestAnimationFrame(frame)}}
new IntersectionObserver(([e])=>{if(e.isIntersecting){start=performance.now();sig.classList.add('entered');wake()}else sig.classList.remove('entered')},{threshold:.25}).observe(sig);
sig.onpointermove=e=>{
 if(drag){
  if(e.pointerId!==drag.id)return;
  const {a,x,y,left,top,scale}=drag;
  const origin=parseFloat(a.el.style.left)*10;
  a.x=Math.max(-origin,Math.min(1000-origin-a.el.offsetWidth*scale,left+(e.clientX-x)*scale));
  a.y=Math.max(-108,Math.min(108,top+(e.clientY-y)*scale));
  wake();
  return;
 }
 if(reduce.matches||e.pointerType==='touch')return;let r=sig.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=((e.clientY-r.top)/r.height-.5)*370;wake()};
sig.onpointerleave=()=>{px=-2;wake()};$('.fbottom button').onclick=()=>scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'});



const homeNav=document.querySelector('nav');function syncHomeNav(){homeNav.hidden=foot.getBoundingClientRect().top<innerHeight-1}addEventListener('scroll',syncHomeNav,{passive:true});addEventListener('resize',syncHomeNav);syncHomeNav();
