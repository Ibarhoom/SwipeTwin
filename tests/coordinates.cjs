// SPDX-License-Identifier: GPL-3.0-only
const assert=require('node:assert/strict')
const point=require('../extension/coordinates.js')
for(const [w,h] of [[1920,1080],[1200,1200],[900,1600]]){
 const media={videoWidth:w,videoHeight:h,getBoundingClientRect:()=>({left:50,top:60,width:800,height:600})}
 const viewport={width:1600,height:900}
 const width=Math.min(800,600*w/h,800*h/w*16/9,600*16/9)
 for(const p of [.01,.5,.99]){
 const hit=point(media,viewport,{clientX:450+(p-.5)*width,clientY:360+(p-.5)*width*9/16})
 assert(hit.inside&&Math.abs(hit.x-1600*p)<.001&&Math.abs(hit.y-900*p)<.001)
 }
 assert(!point(media,viewport,{clientX:450,clientY:62}).inside)
}
console.log('nested margins pass')
