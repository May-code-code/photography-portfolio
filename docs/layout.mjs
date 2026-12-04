export const wrap=(n,total)=>((n%total)+total)%total;
export function frameLayout(index,offset,width,height,focus,photo,energy=1,smoothedInfluence=null){
 const thumb=Math.max(10,Math.min(26,width*.013)),step=thumb*1.11;
 const baseX=index*step-offset,radius=Math.max(110,width*.12),distance=(baseX-focus)/radius,influence=smoothedInfluence??Math.exp(-distance*distance)*energy;
 const random=seed=>{const v=Math.sin(seed*93.13+17.7)*43758.5453;return v-Math.floor(v)};
 const a=random(index),b=random(index+91),c=random(index+7),h=thumb*(1+(15*(.60+.40*a)-1)*influence);
 return {index,x:baseX+(c*2-1)*width*.026*influence,y:height/2+(b*2-1)*Math.min(height*.26,thumb*14)*influence,w:h*photo.width/photo.height,h,z:influence*10+a,influence};
}

