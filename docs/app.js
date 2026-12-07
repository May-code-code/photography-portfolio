import{wrap,frameLayout,limitOverlap}from './layout.mjs?v=smooth-1';
import{advanceStrip,easeBloom,wheelDistance}from './motion.mjs?v=speed-25';
const photos=window.PHOTOS||[],canvas=document.querySelector('#gallery'),ctx=canvas.getContext('2d'),cursor=document.querySelector('#cursor'),viewer=document.querySelector('#viewer'),image=document.querySelector('#viewer-image'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let width=innerWidth,height=innerHeight,offset=0,focus=width*.46,target=focus,pointer=null,hovering=false,drag=null,velocity=0,scrollRemaining=0,active=0,hover=null,page='index',open=-1,explosion=0,last=performance.now(),elapsed=0,items=[],keyboard=false,caption=-1,returnFocus;
const bloomState=new Map(),positionState=new Map();
const cache=new Map(),photoAt=i=>photos[wrap(i,photos.length)];
function getImage(i,full=false){const p=photoAt(i),url=full?p.src:p.thumb;if(!cache.has(url)){const img=new Image();img.onload=()=>document.querySelector('#loading').hidden=true;img.onerror=()=>{document.querySelector('#loading').textContent='部分照片加载失败，请刷新重试';document.querySelector('#loading').hidden=false};img.src=url;cache.set(url,img)}return cache.get(url)}
function resize(){width=innerWidth;height=innerHeight;const ratio=Math.min(devicePixelRatio,1.5);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);target=Math.min(width,target)}
function stepSize(){return Math.max(10,Math.min(26,width*.013))*1.11}
function updateCaption(i){i=wrap(i,photos.length);if(caption===i)return;caption=i;const p=photos[i];document.querySelector('#counter').textContent=`Nº ${String(i+1).padStart(2,'0')} / ${photos.length}`;document.querySelector('#photo-title').textContent=p.title;document.querySelector('#collection').textContent=p.collection;document.querySelector('#travel-progress').style.width=`${(i+1)/photos.length*100}%`}
function draw(now){requestAnimationFrame(draw);const dt=Math.min(.05,(now-last)/1000);last=now;if(page!=='index'||document.hidden)return;elapsed+=dt;explosion+=((open>=0?1:0)-explosion)*(1-Math.exp(-dt*5));
 if(open<0){
  ({offset,velocity,scrollRemaining}=advanceStrip({offset,velocity,scrollRemaining,hovering,dragging:!!drag,paused:keyboard,reduced},dt));
  if(!keyboard){target=pointer?pointer.x:width*(.5+.2*Math.sin(elapsed*.31)+.06*Math.sin(elapsed*.83));}
  focus+=(target-focus)*(reduced?1:1-Math.exp(-dt*(pointer?2.4:1)));
 }
 ctx.clearRect(0,0,width,height);
 const visible=new Set();
 if(open<0){
  const step=stepSize(),start=Math.floor((offset-500)/step),end=Math.ceil((offset+width+500)/step);items=[];
  for(let i=start;i<=end;i++){
   const ideal=frameLayout(i,offset,width,height,focus,photoAt(i));
   const influence=easeBloom(bloomState.get(i)??0,ideal.influence,dt,reduced);
   bloomState.set(i,influence);visible.add(i);
   items.push(frameLayout(i,offset,width,height,focus,photoAt(i),1,influence));
  }
  for(const key of bloomState.keys())if(!visible.has(key))bloomState.delete(key);
 }
 limitOverlap(items);
 const blend=reduced?1:1-Math.exp(-dt*8);
 for(const f of items){const previous=positionState.get(f.index);if(previous){f.x=previous.x+(f.x-previous.x)*blend;f.y=previous.y+(f.y-previous.y)*blend;f.w=previous.w+(f.w-previous.w)*blend;f.h=previous.h+(f.h-previous.h)*blend;}positionState.set(f.index,{x:f.x,y:f.y,w:f.w,h:f.h});}
 for(const key of positionState.keys())if(!visible.has(key))positionState.delete(key);
 items.sort((a,b)=>a.z-b.z);const priorHover=hover;hover=null;let best=items[0];
 for(const f of items){if(f.influence>best.influence)best=f;const img=getImage(f.index);let x=f.x,y=f.y,w=f.w,h=f.h;
 if(explosion>.001){const angle=Math.atan2(y-height/2,x-focus);x+=Math.cos(angle)*width*.28*explosion;y+=Math.sin(angle)*height*.28*explosion;w*=1-.3*explosion;h*=1-.3*explosion}
 ctx.globalAlpha=(.78+.22*Math.min(1,f.influence*1.6))*(1-.55*explosion);if(img.complete&&img.naturalWidth)ctx.drawImage(img,x-w/2,y-h/2,w,h);
 
 }ctx.globalAlpha=1;
 if(pointer&&!drag){const hits=items.filter(f=>f.influence>.08&&Math.abs(pointer.x-f.x)<Math.max(12,f.w/2)&&Math.abs(pointer.y-f.y)<Math.max(12,f.h/2));hits.sort((a,b)=>Math.hypot((pointer.x-a.x)/Math.max(12,a.w/2),(pointer.y-a.y)/Math.max(12,a.h/2))-Math.hypot((pointer.x-b.x)/Math.max(12,b.w/2),(pointer.y-b.y)/Math.max(12,b.h/2)));const retained=hits.find(f=>f.index===priorHover);hover=(retained??hits[0])?.index??null;}
 const selected=open<0&&!drag?items.find(f=>f.index===hover):null;
 if(selected){
  ctx.fillStyle='rgba(0,0,0,.48)';ctx.fillRect(0,0,width,height);
  const img=getImage(selected.index);const w=selected.w*1.18,h=selected.h*1.18;
  ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=30;
  if(img.complete&&img.naturalWidth)ctx.drawImage(img,selected.x-w/2,selected.y-h/2,w,h);
  ctx.restore();
 }
 active=hover!==null?hover:best.index;if(open<0)updateCaption(active);updateHover();if(cache.size>220){const needed=new Set(items.map(f=>photoAt(f.index).thumb));for(const key of cache.keys())if(!needed.has(key)&&cache.size>160)cache.delete(key)}
}
function updateHover(){
 const selected=pointer&&!drag&&open<0?items.find(f=>f.index===hover):null;
 cursor.classList.toggle('over',!!selected);
 cursor.classList.toggle('dragging',!!drag);



}
canvas.addEventListener('pointerenter',e=>{hovering=e.pointerType==='mouse';});
canvas.addEventListener('pointermove',e=>{hovering=e.pointerType==='mouse';pointer={x:e.clientX,y:e.clientY};target=e.clientX;keyboard=false;cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.style.opacity=e.pointerType==='mouse'?'1':'0';if(drag){const dx=e.clientX-drag.last;offset-=dx*1.4;const now=performance.now();velocity=-dx*1.4/Math.max(.008,(now-drag.time)/1000)*.5;drag.time=now;drag.distance+=Math.abs(dx);drag.last=e.clientX}});
canvas.addEventListener('pointerleave',()=>{hovering=false;pointer=null;cursor.style.opacity=0;});canvas.addEventListener('pointerdown',e=>{scrollRemaining=0;velocity=0;drag={last:e.clientX,distance:0,time:performance.now(),selected:hover};canvas.setPointerCapture(e.pointerId);target=e.clientX;pointer={x:e.clientX,y:e.clientY};keyboard=false});
canvas.addEventListener('pointerup',e=>{if(drag?.distance<7){const hit=items.find(f=>f.index===drag.selected);if(hit)openPhoto(hit.index);else{target=e.clientX;keyboard=true}}drag=null;if(e.pointerType!=='mouse')pointer=null});canvas.addEventListener('pointercancel',()=>{drag=null;pointer=null;hovering=false;velocity=0;scrollRemaining=0});

canvas.addEventListener('wheel',e=>{if(e.ctrlKey||drag||open>=0)return;e.preventDefault();keyboard=false;velocity=0;scrollRemaining+=wheelDistance(e,height);target=e.clientX;},{passive:false});
canvas.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();keyboard=true;velocity=0;scrollRemaining=0;let next=active+(e.key==='ArrowLeft'?-1:1);if(e.key==='Home')next=0;if(e.key==='End')next=photos.length-1;target=width/2;focus=target;offset=next*stepSize()-target;pointer=null}else if(e.key==='Enter'||e.key===' '){e.preventDefault();openPhoto(active)}});
function showPhoto(){const p=photos[open];image.src=p.src;image.alt=p.title;document.querySelector('#viewer-featured').textContent=p.featured?'精选照片':'非精选照片';document.querySelector('#viewer-counter').textContent=`Nº ${String(open+1).padStart(2,'0')} / ${photos.length}`;document.querySelector('#viewer-name').textContent=p.title;updateCaption(open);getImage(open+1,true);getImage(open-1,true)}
function openPhoto(i){wheelDelta=0;wheelTime=0;scrollRemaining=0;velocity=0;returnFocus=document.activeElement;open=wrap(i,photos.length);showPhoto();viewer.showModal();cursor.style.opacity=0;document.body.style.overflow='hidden'}
function nextPhoto(d){open=wrap(open+d,photos.length);showPhoto()}
document.querySelector('#close-viewer').onclick=()=>viewer.close();document.querySelector('#previous').onclick=()=>nextPhoto(-1);document.querySelector('#next').onclick=()=>nextPhoto(1);viewer.addEventListener('close',()=>{open=-1;pointer=null;hovering=false;cursor.style.opacity=0;wheelDelta=0;document.body.style.overflow='';returnFocus?.focus({preventScroll:true})});
viewer.addEventListener('click',e=>{if(e.target===viewer||e.target===image)viewer.close()});viewer.addEventListener('keydown',e=>{if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();nextPhoto(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)}});let wheelTime=0,wheelDelta=0;viewer.addEventListener('wheel',e=>{
 e.preventDefault();
 const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(!delta)return;
 if(Math.sign(delta)!==Math.sign(wheelDelta))wheelDelta=0;
 wheelDelta+=delta*(e.deltaMode===1?16:e.deltaMode===2?height:1);
 if(Math.abs(wheelDelta)>40&&performance.now()-wheelTime>450){nextPhoto(Math.sign(wheelDelta));wheelDelta=0;wheelTime=performance.now()}
},{passive:false});let touch;viewer.addEventListener('touchstart',e=>touch={x:e.touches[0].clientX,y:e.touches[0].clientY},{passive:true});viewer.addEventListener('touchend',e=>{if(!touch)return;const x=e.changedTouches[0].clientX-touch.x,y=e.changedTouches[0].clientY-touch.y;if(Math.max(Math.abs(x),Math.abs(y))>50)nextPhoto((Math.abs(x)>Math.abs(y)?x:y)<0?1:-1);touch=null},{passive:true});
const grid=document.querySelector('#grid'),filter=document.querySelector('#collection-filter');let filtered=[],loaded=0;
function loadMore(){filtered.slice(loaded,loaded+60).forEach(i=>{const p=photos[i],b=document.createElement('button');b.className='grid-item';b.setAttribute('aria-label',`查看 ${p.title}`);const box=document.createElement('div');box.className='grid-image';const img=document.createElement('img');img.src=p.thumb;img.alt=p.title;img.loading='lazy';box.append(img);const caption=document.createElement('span');caption.textContent=p.title;b.append(box,caption);b.onclick=()=>openPhoto(i);grid.append(b)});loaded=Math.min(loaded+60,filtered.length);document.querySelector('#load-more').hidden=loaded>=filtered.length}
function populate(){filtered=photos.map((_,i)=>i).filter(i=>filter.value==='全部'||photos[i].collection===filter.value);loaded=0;grid.replaceChildren();document.querySelector('#archive-count').textContent=`${filtered.length} FRAMES`;loadMore()}
[...new Set(photos.map(p=>p.collection))].forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;filter.append(o)});filter.onchange=populate;document.querySelector('#load-more').onclick=loadMore;
function navigate(name){page=['index','archive','about'].includes(name)?name:'index';document.querySelectorAll('main,body>section').forEach(el=>el.hidden=el.id!==page);document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));cursor.style.opacity=0;hovering=false;pointer=null;if(page==='archive'&&!grid.children.length)populate();scrollTo(0,0)}
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.page;navigate(b.dataset.page)});addEventListener('hashchange',()=>navigate(location.hash.slice(1)));addEventListener('resize',resize);document.querySelector('#total').textContent=photos.length;if(photos.length){resize();navigate(location.hash.slice(1));requestAnimationFrame(draw)}else document.querySelector('#loading').textContent='照片目录尚未生成。';

