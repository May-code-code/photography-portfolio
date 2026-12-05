export const wrap=(n,total)=>((n%total)+total)%total;
export function frameLayout(index,offset,width,height,focus,photo,energy=1,smoothedInfluence=null){
 const thumb=Math.max(10,Math.min(26,width*.013)),step=thumb*1.11;
 const baseX=index*step-offset,radius=Math.max(110,width*.12),distance=(baseX-focus)/radius,influence=smoothedInfluence??Math.exp(-distance*distance)*energy;
 const random=seed=>{const v=Math.sin(seed*93.13+17.7)*43758.5453;return v-Math.floor(v)};
 const a=random(index),b=random(index+91),h=thumb*(1+(12*(.72+.28*a)-1)*influence);
 const spread=(baseX-focus)*1.45*influence;
 const lane=(index%5)-2;
 return {index,x:baseX+spread,y:height/2+(lane*.18+(b-.5)*.055)*Math.min(height*.64,thumb*20)*influence,w:h*photo.width/photo.height,h,z:influence*10+a,influence};
}
