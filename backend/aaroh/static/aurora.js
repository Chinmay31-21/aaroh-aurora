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
    if (value != null && !['listening','hearing','speaking'].includes(body.dataset.voice)) return
    orb.style.setProperty('--lvl',value == null ? '0' : Math.min(1,value*8).toFixed(3))
  }
  const observe = (ids,fn) => { const o = new MutationObserver(fn); for (const id of ids) o.observe(el(id),{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']}); fn() }
  // Reply language badge mirrors the existing #language output.
  const names = {'hi-IN':'हिन्दी','mr-IN':'मराठी','en-IN':'English'}
  observe(['language'],() => {
    const value = el('language').textContent.trim(), badge = el('orbLang')
    badge.textContent = names[value] || value
    badge.hidden = !value || value === '—'
  })
  // Viva steps come only from the real counts in #score and the delivered #question.
  observe(['score','question','feedback','modeStatus'],() => {
    const m = /Independent (\d+) · Assisted (\d+) · Unresolved (\d+) · Ungraded (\d+)/.exec(el('score').textContent)
    const asked = !el('question').hidden, viva = el('mode').value === 'viva'
    el('vivaProgress').hidden = !viva || (!m && !asked)
    const steps = el('vivaSteps'), tally = el('vivaTally')
    steps.replaceChildren(); tally.replaceChildren()
    if (!m) { if (asked) tally.textContent = 'Result counts unavailable'; return }
    const kinds = ['independent','assisted','unresolved','ungraded'], counts = m.slice(1).map(Number)
    const total = counts.reduce((a,b) => a+b,0), first = Math.max(1,total-7)
    for (let n = first; n <= total; n++) {
      const li = document.createElement('li'); li.className = 'done'; li.textContent = n; li.setAttribute('aria-label','Question '+n+' resolved'); steps.append(li)
    }
    if (asked) {
      const awaiting = /Awaiting answer/.test(el('feedback').textContent), li = document.createElement('li')
      li.className = 'current'; li.setAttribute('aria-current','step')
      li.textContent = awaiting ? 'Q'+(total+1) : 'Now'
      li.setAttribute('aria-label',awaiting ? 'Current question '+(total+1) : 'Current question')
      steps.append(li)
    }
    kinds.forEach((kind,i) => { const chip = document.createElement('span'); chip.className = 'tally '+kind; chip.textContent = kind[0].toUpperCase()+kind.slice(1)+' '+counts[i]; tally.append(chip) })
  })
  // Full view of the lesson card (Fullscreen API, with an overlay fallback).
  const lesson = el('lesson'), expand = el('lessonExpand')
  const setExpanded = on => { expand.setAttribute('aria-pressed',String(on)); expand.textContent = on ? 'Exit full view' : 'Full view' }
  expand.onclick = () => {
    if (document.fullscreenElement) return document.exitFullscreen()
    if (lesson.classList.contains('is-expanded')) { lesson.classList.remove('is-expanded'); return setExpanded(false) }
    if (lesson.requestFullscreen) lesson.requestFullscreen().catch(() => { lesson.classList.add('is-expanded'); setExpanded(true) })
    else { lesson.classList.add('is-expanded'); setExpanded(true) }
  }
  document.addEventListener('fullscreenchange',() => setExpanded(document.fullscreenElement === lesson))
  document.addEventListener('keydown',e => { if (e.key === 'Escape' && lesson.classList.contains('is-expanded')) { lesson.classList.remove('is-expanded'); setExpanded(false) } })
  // Mobile stats toggle and dock height for bottom spacing.
  const dock = document.querySelector('.session-dock'), toggle = el('hudToggle')
  toggle.onclick = () => toggle.setAttribute('aria-expanded',String(dock.classList.toggle('hud-open')))
  new ResizeObserver(() => document.documentElement.style.setProperty('--dock-h',dock.offsetHeight+'px')).observe(dock)
  // Flowing cursor light: eased toward the pointer, transform only, idle when the pointer rests.
  const glow = el('cursorGlow'), fine = matchMedia('(pointer: fine)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (fine && !calm) {
    let x = innerWidth/2, y = innerHeight/2, tx = x, ty = y, frame = 0
    const step = () => {
      x += (tx-x)*.12; y += (ty-y)*.12
      glow.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
      frame = Math.abs(tx-x) + Math.abs(ty-y) > .5 ? requestAnimationFrame(step) : 0
    }
    addEventListener('pointermove',e => { tx = e.clientX; ty = e.clientY; body.classList.add('pointer-in'); if (!frame) frame = requestAnimationFrame(step) },{passive:true})
    document.addEventListener('pointerleave',() => body.classList.remove('pointer-in'))
  }
  // Scroll blur: fade content under the top edge once a region is scrolled.
  for (const id of ['log','lesson']) el(id).addEventListener('scroll',e => e.target.classList.toggle('is-scrolled',e.target.scrollTop > 4),{passive:true})
  addEventListener('scroll',() => body.classList.toggle('page-scrolled',scrollY > 8),{passive:true})
  for (const link of document.querySelectorAll('.nav-link')) link.addEventListener('click',e => {
    if (link.dataset.proxy) { e.preventDefault(); el(link.dataset.proxy).click(); return }
    if (link.hasAttribute('data-home')) return
    for (const other of document.querySelectorAll('.nav-link[href]:not([data-home])')) other.removeAttribute('aria-current')
    link.setAttribute('aria-current','true')
  })
})()
