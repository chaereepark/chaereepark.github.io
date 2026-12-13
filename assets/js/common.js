document.querySelectorAll('a.abstract').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault()
    const box = document.querySelector(link.hash)
    link.setAttribute('aria-expanded', String(box.classList.toggle('open')))
  })
})
const menu = document.querySelector('label[for="nav-trigger"]')
menu.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    menu.click()
  }
})
const toggle = document.getElementById('nav-trigger')
function syncMenu() {
  menu.setAttribute('aria-expanded', String(toggle.checked))
}
function closeMenu() {
  toggle.checked = false
  syncMenu()
}
toggle.addEventListener('change', syncMenu)
window.addEventListener('pageshow', syncMenu)
document.querySelectorAll('.site-nav a').forEach(link => link.addEventListener('click', closeMenu))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.checked) {
    closeMenu()
    menu.focus()
  }
})

// Keep replay controls separate from project links and preserve the original GIF.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('img[src$=".gif"]').forEach(img => {
  const host = img.closest('.study, .work-list li')
  if (!host) return
  function setup() {
    if (!img.naturalWidth) return
    const still = document.createElement('canvas')
    const context = still.getContext('2d')
    if (!context) return
    still.width = img.naturalWidth
    still.height = img.naturalHeight
    still.setAttribute('role', 'img')
    still.setAttribute('aria-label', img.alt)
    img.after(still)
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'motion'
    host.append(button)
    function pause(stop) {
      if (stop) context.drawImage(img, 0, 0)
      img.hidden = stop
      still.hidden = !stop
      button.textContent = stop ? 'Play replay' : 'Show still frame'
      button.setAttribute('aria-label', button.textContent + ' — ' + img.alt)
    }
    pause(reduced.matches)
    button.addEventListener('click', () => pause(!img.hidden))
    reduced.addEventListener?.('change', event => pause(event.matches))
  }
  if (img.complete) setup()
  else img.addEventListener('load', setup, { once: true })
})
