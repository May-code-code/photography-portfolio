export const wrap=(n,total)=>((n%total)+total)%total;
export function frameLayout(index,offset,width,height,focus,photo,energy=1,smoothedInfluence=null){
 const thumb=Math.max(10,Math.min(26,width*.013)),step=thumb*1.11;
 const baseX=index*step-offset,radius=Math.max(80,width*.075),distance=(baseX-focus)/radius,influence=smoothedInfluence??Math.exp(-distance*distance)*energy;
 const random=seed=>{const v=Math.sin(seed*93.13+17.7)*43758.5453;return v-Math.floor(v)};
 const a=random(index),b=random(index+91),h=thumb*(1+(14*(.64+.36*a)-1)*influence);
 const spread=(baseX-focus)*.8*influence;
 return {index,x:baseX+spread+(random(index+7)*2-1)*width*.018*influence,y:height/2+(b*2-1)*Math.min(height*.27,thumb*14)*influence,w:h*photo.width/photo.height,h,z:influence*10+a,influence};
}

export function overlapRatio(a,b){
 const x=Math.max(0,Math.min(a.x+a.w/2,b.x+b.w/2)-Math.max(a.x-a.w/2,b.x-b.w/2));
 const y=Math.max(0,Math.min(a.y+a.h/2,b.y+b.h/2)-Math.max(a.y-a.h/2,b.y-b.h/2));
 return x*y/Math.min(a.w*a.h,b.w*b.h);
}
export function limitOverlap(frames,maxRatio=.6){
 const expanded=frames.filter(f=>f.influence>.18).sort((a,b)=>b.influence-a.influence);
 const placed=[];
 for(const frame of expanded){
  for(let n=0;n<500;n++){
   const blocker=placed.find(other=>overlapRatio(frame,other)>maxRatio+1e-6);
   if(!blocker)break;
   const dx=frame.x-blocker.x,dy=frame.y-blocker.y;
   const angle=Math.atan2(dy||Math.sin(frame.index*7.31)*20,dx||Math.cos(frame.index*5.17)*20);
   if(n>80){frame.x+=(frame.index<blocker.index?-1:1)*Math.max(5,frame.w*.12);frame.y+=(frame.y<blocker.y?-1:1)*Math.max(3,frame.h*.045);continue;}
   frame.x+=Math.cos(angle)*Math.max(3,frame.w*.045);
   frame.y+=Math.sin(angle)*Math.max(3,frame.h*.045);
  }
  placed.push(frame);
 }
 return frames;
}


