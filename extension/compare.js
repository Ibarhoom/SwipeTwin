// SPDX-License-Identifier: GPL-3.0-only
let ids
const videos=[...document.querySelectorAll('video')]
const range=document.querySelector('input'), statusBox=document.querySelector('aside')
const syncButton=document.querySelector('#sync')
let left=0, sync=true, stopped=false, delta=0
function render(){
  document.body.style.setProperty('--cut',range.value+'%')
  videos.forEach((video,i)=>video.classList.toggle('top',i===left))
  document.querySelectorAll('span').forEach((el,i)=>el.textContent=i===left?'A':'B')
}
range.oninput=render
range.ondblclick=()=>{range.value=50;render()}
document.querySelector('#swap').onclick=()=>{left=1-left;render()}
syncButton.onclick=()=>syncButton.setAttribute('aria-pressed',sync=!sync)
document.querySelector('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.querySelector('#closeView').onclick=()=>window.close()
render()
function stop(message){
  stopped=true
  disconnect()
  for(const video of videos) video.srcObject?.getTracks().forEach(t=>t.stop())
  statusBox.textContent=message
  statusBox.hidden=false
}
window.onpagehide=()=>stop('')
async function connect(targetTabId,i){
  const id=await chrome.tabCapture.getMediaStreamId({targetTabId})
  const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{mandatory:{
    chromeMediaSource:'tab',chromeMediaSourceId:id,maxWidth:4096,maxHeight:2304,maxFrameRate:60
  }}})
  if(stopped) return stream.getTracks().forEach(t=>t.stop())
  stream.getVideoTracks()[0].onended=()=>stop('توقف البث. اختر التبويبين من جديد.')
  videos[i].srcObject=stream
  await videos[i].play()
}
// Runs in each source's isolated world. Cache the largest scrollable panel.
function scrollPage(ratio,pixels){
  const root=document.scrollingElement
  let el=window.__lensPanel
  if(!el?.isConnected || !el.clientHeight || Date.now()>window.__lensExpiry){
    el=root
    let best=root.scrollHeight>root.clientHeight+2?innerWidth*innerHeight:0
    if(!best){
      for(const item of document.querySelectorAll('body *')){
        const area=item.clientWidth*item.clientHeight
        if(area>best && item.scrollHeight>item.clientHeight+2 && /auto|scroll/.test(getComputedStyle(item).overflowY)){
          best=area
          el=item
        }
      }
    }
    window.__lensPanel=el
    window.__lensExpiry=Date.now()+2000
  }
  const max=el.scrollHeight-el.clientHeight
  if(ratio!==null || pixels) el.scrollTo({top:ratio===null?el.scrollTop+pixels:max*ratio,behavior:'instant'})
  return {width:innerWidth,height:innerHeight,y:el.scrollTop,ratio:max?el.scrollTop/max:0}
}
async function read(i,ratio=null,pixels=0){
  const [frame]=await chrome.scripting.executeScript({target:{tabId:ids[i]},func:scrollPage,args:[ratio,pixels]})
  return frame.result
}
let side=0,previous=[],failures=0
window.addEventListener('wheel',e=>{
  if(e.ctrlKey)return
  e.preventDefault()
  side=e.clientX<innerWidth*range.value/100?left:1-left
  delta+=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1)
},{passive:false})
async function tick(){
  if(stopped)return
  try{
    const pixels=delta, source=side
    delta=0
    const current=await Promise.all(ids.map((_,i)=>read(i,null,i===source?pixels:0)))
    const changed=pixels?source:current.findIndex((v,i)=>v.y!==previous[i]?.y)
    if(sync && changed>=0) current[1-changed]=await read(1-changed,current[changed].ratio)
    previous=current
    failures=0
    if(!stopped)statusBox.hidden=true
  }catch{
    if(++failures>10&&!stopped){
      statusBox.hidden=false
      statusBox.textContent='تعذّرت مزامنة التمرير. أعد اختيار الصفحتين بعد اكتمال التحميل.'
    }
  }
  setTimeout(tick,delta?8:45)
}
