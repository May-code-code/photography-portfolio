// Hover stops passive movement; explicit wheel input still moves the strip.
export function advanceStrip({offset,velocity,scrollRemaining=0,hovering=false,dragging=false,paused=false,reduced=false},dt){
 if(dragging||paused)return {offset,velocity,scrollRemaining};
 const decay=Math.exp(-3*dt);
 if(hovering)velocity=0;
 const wheelStep=reduced||Math.abs(scrollRemaining)<.1?scrollRemaining:scrollRemaining*(1-Math.exp(-12*dt));
 return {offset:offset+(reduced||hovering?0:25*dt)+velocity*(1-decay)/3+wheelStep,velocity:velocity*decay,scrollRemaining:scrollRemaining-wheelStep};
}
export function wheelDistance({deltaX=0,deltaY=0,deltaMode=0},height){
 const delta=Math.abs(deltaX)>Math.abs(deltaY)?deltaX:deltaY;
 return Math.max(-280,Math.min(280,delta*(deltaMode===1?16:deltaMode===2?height:1)))*.75;
}
export const easeBloom=(current,target,dt,reduced=false)=>reduced?target:current+(target-current)*(1-Math.exp(-4*dt));

