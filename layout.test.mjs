import assert from 'node:assert/strict';
import {wrap,frameLayout} from './docs/layout.mjs';
const p={width:4000,height:6000};
for(const w of [390,1440,1920]){
 const frames=Array.from({length:250},(_,i)=>frameLayout(i,0,w,900,w/2,p));
 const enlarged=frames.filter(f=>f.influence>.5);
 assert(enlarged.length>=10);
 assert(enlarged.some((a,i)=>enlarged.slice(i+1).some(b=>Math.abs(a.x-b.x)<(a.w+b.w)/2&&Math.abs(a.y-b.y)<(a.h+b.h)/2)));
 frames.forEach(f=>assert(Math.abs(f.w/f.h-2/3)<1e-9));
}
assert.equal(wrap(-1,97),96);assert.equal(wrap(97,97),0);
// The expanded cluster should remain connected, without detached photos.
for(const width of [390,1124,1920])for(const offset of [0,250,900]){
 const cluster=Array.from({length:300},(_,i)=>frameLayout(i,offset,width,686,width*.5,{width:i%2?4000:6000,height:i%2?6000:4000})).filter(f=>f.influence>.5);
 const seen=new Set([0]);let changed=true;
 while(changed){changed=false;cluster.forEach((b,j)=>{if(seen.has(j))return;for(const i of seen){const a=cluster[i];if(Math.abs(a.x-b.x)<(a.w+b.w)/2&&Math.abs(a.y-b.y)<(a.h+b.h)/2){seen.add(j);changed=true;break}}})}
 assert.equal(seen.size,cluster.length,`Disconnected cluster at ${width}/${offset}`);
}
console.log('PASS: nearby group expands, overlaps, preserves aspect ratios; archive wraps correctly');

