// SPDX-License-Identifier: GPL-3.0-only
async function mark(first){
  await chrome.storage.session.set({first})
  await chrome.action.setBadgeBackgroundColor({color:'#156446'})
  await chrome.action.setBadgeText({text:first?'A':''})
  await chrome.action.setTitle({title:first?'اختر التبويب الثاني أو اضغط هنا للإلغاء':'SwipeTwin · اختر التبويب الأول'})
}
chrome.tabs.onRemoved.addListener(async id=>{
  if((await chrome.storage.session.get('first')).first===id) await mark(null)
})
chrome.action.onClicked.addListener(async tab=>{
  if(!/^https?:/.test(tab.url||'')){
    await chrome.action.setBadgeText({tabId:tab.id,text:'!'})
    await chrome.action.setTitle({tabId:tab.id,title:'اختر صفحة ويب عادية'})
    return
  }
  const {first}=await chrome.storage.session.get('first')
  if(!first) return mark(tab.id)
  await mark(null)
  if(first===tab.id)return
  const token=crypto.randomUUID()
  await chrome.storage.session.set({[token]:[first,tab.id]})
  await chrome.tabs.create({url:chrome.runtime.getURL('compare.html#'+token)})
})
