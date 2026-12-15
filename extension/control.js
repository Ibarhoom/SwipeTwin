// SPDX-License-Identifier: GPL-3.0-only
const stage=document.querySelector('main'), line=document.querySelector('#line')
const attached=new Set()
const send=(i,method,params)=>chrome.debugger.sendCommand({tabId:ids[i]},method,params)
function disconnect(){
  for(const tabId of attached) chrome.debugger.detach({tabId}).catch(()=>{})
  attached.clear()
}
chrome.debugger.onDetach.addListener(({tabId})=>{
  if(attached.has(tabId)&&!stopped)stop('انقطع التحكم. أغلق المقارنة واختر التبويبين مجددًا.')
})
// Keep the original tab visible even when the browser cannot provide a media stream.
async function frames(i){
  const img=new Image()
  videos[i].srcObject?.getTracks().forEach(t=>t.stop())
  videos[i].replaceWith(img)
  videos[i]=img
  render()
  while(!stopped){
    const {data}=await send(i,'Page.captureScreenshot',{format:'jpeg',quality:90})
    img.src='data:image/jpeg;base64,'+data
    await new Promise(r=>setTimeout(r,85))
  }
}
async function start(){
  const token=location.hash.slice(1)
  ids=(await chrome.storage.session.get(token))[token]
  if(!Array.isArray(ids)||ids.length!==2)throw Error('Expired selection')
  await chrome.storage.session.remove(token)
  for(const tabId of ids){
    await chrome.debugger.attach({tabId},'1.3')
    attached.add(tabId)
    if(stopped)return disconnect()
  }
  ids.forEach((id,i)=>connect(id,i).catch(()=>frames(i)).catch(()=>{
    if(!stopped)stop('تعذّر عرض الصفحة. أعد اختيار التبويبين.')
  }))
  tick()
}
start().catch(()=>stop('تعذّر الاتصال. أغلق أدوات المطوّر وأعد اختيار التبويبين من أيقونة الإضافة.'))

let focusTab=null, pressed=null, sliding=null
function focusSource(i){
  focusTab=i
  document.querySelectorAll('nav span').forEach((el,n)=>el.classList.toggle('active',i===(n?1-left:left)))
}
line.onpointerdown=e=>{
  if(e.button!==0)return
  e.preventDefault()
  sliding=e.pointerId
  line.setPointerCapture(sliding)
  range.focus()
  focusSource(null)
}
line.onpointermove=e=>{
  if(sliding!==e.pointerId)return
  range.value=e.clientX/innerWidth*100
  render()
}
line.onlostpointercapture=()=>sliding=null
line.ondblclick=()=>{range.value=50;render()}
document.querySelector('nav').addEventListener('click',()=>focusSource(null))
const modifiers=e=>Number(e.altKey)+2*e.ctrlKey+4*e.metaKey+8*e.shiftKey
function input(i,method,params){
  if(!stopped)send(i,'Input.'+method,params).catch(()=>{
    if(!stopped)stop('انقطع التحكم. اختر التبويبين من جديد.')
  })
}
function mouse(e,type){
  if(stopped||sliding!==null||e.target.closest('#line')||!previous.length)return
  const i=pressed??(e.clientX<innerWidth*range.value/100?left:1-left)
  const point=sourcePoint(videos[i],previous[i],e)
  if(!point||(pressed===null&&!point.inside))return
  const {x,y}=point
  if(type==='mousePressed'){
    if(e.button!==0)return
    e.preventDefault()
    pressed=i
    stage.focus()
    stage.setPointerCapture(e.pointerId)
    focusSource(i)
  }
  if(type==='mouseReleased'){
    if(pressed===null)return
    pressed=null
  }
  input(i,'dispatchMouseEvent',{type,x,y,button:type==='mouseMoved'&&!e.buttons?'none':'left',
    buttons:e.buttons&1,clickCount:type==='mouseMoved'?0:1,modifiers:modifiers(e)})
}
stage.onpointerdown=e=>mouse(e,'mousePressed')
stage.onpointermove=e=>mouse(e,'mouseMoved')
stage.onpointerup=stage.onpointercancel=e=>mouse(e,'mouseReleased')
function keyboard(e){
  if(e.target!==stage||focusTab===null||stopped||e.isComposing||e.metaKey||e.altKey)return
  if(e.ctrlKey&&!['KeyA','KeyZ','KeyY'].includes(e.code))return
  e.preventDefault()
  const down=e.type==='keydown'
  const text=e.key==='Enter'?'\r':e.key.length===1?e.key:''
  input(focusTab,'dispatchKeyEvent',{type:down?'keyDown':'keyUp',key:e.key,code:e.code,
    windowsVirtualKeyCode:e.keyCode,modifiers:modifiers(e),text:down&&!e.ctrlKey?text:''})
}
stage.onkeydown=stage.onkeyup=keyboard
stage.onpaste=e=>{
  if(e.target!==stage||focusTab===null)return
  e.preventDefault()
  input(focusTab,'insertText',{text:e.clipboardData.getData('text/plain')})
}
