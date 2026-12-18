'use strict'
// Presentation only: mirrors existing status text into a visual state. Never touches audio or the socket.
;(() => {
  const body = document.body, orb = el('orb')
  const failure = /denied|not found|no microphone|fail|error|unable|set sarvam|check the|suspended|closed|disconnected|invalid|use localhost/i
  const labels = {offline:'Offline',connecting:'Connecting',listening:'Listening',hearing:'Hearing you',thinking:'Thinking',
    speaking:'Speaking',interrupted:'Interrupted',reconnecting:'Reconnecting',muted:'Muted',error:'Error',replay:'Replay',live:'Live'}
  function derive() {
    const status = el('status').textContent.trim(), activity = el('activity').textContent.trim()
    if (/^Reconnecting/.test(status)) return 'reconnecting'
    if (/^Connecting/.test(status)) return 'connecting'
    if (status === 'Failed') return 'error'
    if (status === 'Muted') return 'muted'
    if (status === 'Live' || status === 'Replay') {
      if (/interrupted/i.test(activity)) return 'interrupted'
      if (/^Thinking/.test(activity)) return 'thinking'
      if (/^(Speaking|Reply started)/.test(activity)) return 'speaking'
      if (el('vad').textContent === 'Speech') return 'hearing'
      if (/Listening|restored/.test(activity)) return 'listening'
      if (failure.test(activity)) return 'error'
      return status === 'Replay' ? 'replay' : 'live'
    }
    return failure.test(activity) ? 'error' : 'offline'
  }
  function update() {
    const state = derive()
    if (body.dataset.voice === state) return
    body.dataset.voice = state
    el('orbStateText').textContent = labels[state]
    if (!['listening','hearing','speaking'].includes(state)) orb.style.setProperty('--lvl','0')
  }
  const watch = new MutationObserver(update)
  for (const id of ['status','activity','vad']) watch.observe(el(id),{childList:true,characterData:true,subtree:true})
  update()
  // Real input/output RMS already sent to the level canvas also drives the orb scale.
  const level = HUD.level
  HUD.level = value => {
    level(value)
    orb.style.setProperty('--lvl',value == null ? '0' : Math.min(1,value*8).toFixed(3))
  }
  for (const link of document.querySelectorAll('.nav-link')) link.addEventListener('click',e => {
    if (link.dataset.proxy) { e.preventDefault(); el(link.dataset.proxy).click(); return }
    for (const other of document.querySelectorAll('.nav-link[href]')) other.removeAttribute('aria-current')
    link.setAttribute('aria-current','true')
  })
})()
