export const wrap=(n,total)=>((n%total)+total)%total;
export function frameLayout(index,offset,width,height,focus,photo,energy=1,smoothedInfluence=null){
 const thumb=Math.max(10,Math.min(26,width*.013)),step=thumb*1.11;
 const baseX=index*step-offset,radius=Math.max(92,width*.095),distance=(baseX-focus)/radius,influence=smoothedInfluence??Math.exp(-distance*distance)*energy;
 const random=seed=>{const v=Math.sin(seed*93.13+17.7)*43758.5453;return v-Math.floor(v)};
 const a=random(index),b=random(index+91),h=thumb*(1+(13*(.72+.28*a)-1)*influence);
 const spread=(baseX-focus)*.52*influence;
 return {index,x:baseX+spread+(random(index+7)*2-1)*width*.012*influence,y:height/2+(b*2-1)*Math.min(height*.245,thumb*13)*influence,w:h*photo.width/photo.height,h,z:a,influence};
}

export function overlapRatio(a,b){
 const x=Math.max(0,Math.min(a.x+a.w/2,b.x+b.w/2)-Math.max(a.x-a.w/2,b.x-b.w/2));
 const y=Math.max(0,Math.min(a.y+a.h/2,b.y+b.h/2)-Math.max(a.y-a.h/2,b.y-b.h/2));
 return x*y/Math.min(a.w*a.h,b.w*b.h);
}
