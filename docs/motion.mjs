// Continuous drift remains active under the mouse, as in the reference gallery.
export function advanceStrip({offset,velocity,dragging=false,paused=false,reduced=false},dt){
 if(dragging||paused)return {offset,velocity};
 const decay=Math.exp(-3*dt);
 return {offset:offset+(reduced?0:36*dt)+velocity*(1-decay)/3,velocity:velocity*decay};
}
export const easeBloom=(current,target,dt,reduced=false)=>reduced?target:current+(target-current)*(1-Math.exp(-4*dt));
