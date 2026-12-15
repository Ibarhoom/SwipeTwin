// SPDX-License-Identifier: GPL-3.0-only
// Fit the captured viewport inside the video frame, then the frame inside
// its DOM box. Both steps may introduce centered margins.
function sourcePoint(media, viewport, event){
  const rect=media.getBoundingClientRect()
  const frameW=media.videoWidth||media.naturalWidth||viewport.width
  const frameH=media.videoHeight||media.naturalHeight||viewport.height
  if(!frameW||!frameH||!rect.width||!rect.height)return null
  const {width,height}=viewport
  const fit=Math.min(rect.width/frameW,rect.height/frameH)
  const scale=fit*Math.min(frameW/width,frameH/height)
  const x=(event.clientX-rect.left-rect.width/2)/scale+width/2
  const y=(event.clientY-rect.top-rect.height/2)/scale+height/2
  return {x,y,inside:x>=0&&y>=0&&x<width&&y<height}
}

if(typeof module !== "undefined") module.exports = sourcePoint
