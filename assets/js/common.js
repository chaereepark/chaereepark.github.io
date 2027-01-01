const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('img[src$=".gif"]').forEach(img => {
  const host = img.closest('.study, .project-list > li')
  if (!host) return
  const hero = host.matches('main.detail > h1 + figure')
  function setup() {
    if (!img.naturalWidth) return
    const still = document.createElement('canvas')
    const context = still.getContext('2d')
    if (!context) return
    still.width = img.naturalWidth
    still.height = img.naturalHeight
    still.setAttribute('role', 'img')
    still.setAttribute('aria-label', img.alt)
    still.className = img.className
    still.style.cssText = img.style.cssText
    img.after(still)
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'motion'
    host.append(button)
    function updateLabel(stop) {
      const korean = document.documentElement.lang === 'ko'
      still.setAttribute('aria-label', img.alt)
      button.textContent = korean ? (stop ? '다시 재생' : '정지 화면 보기') : (stop ? 'Play animation' : 'Show still frame')
      button.setAttribute('aria-label', button.textContent + ' — ' + img.alt)
    }
    function pause(stop) {
      if (stop) context.drawImage(img, 0, 0)
      img.hidden = stop
      still.hidden = !stop
      updateLabel(stop)
    }
    document.addEventListener('portfolio-language', () => updateLabel(img.hidden))
    pause(!hero && reduced.matches)
    button.addEventListener('click', () => pause(!img.hidden))
    if (!hero) reduced.addEventListener?.('change', event => pause(event.matches))
  }
  if (img.complete) setup()
  else img.addEventListener('load', setup, { once: true })
})
