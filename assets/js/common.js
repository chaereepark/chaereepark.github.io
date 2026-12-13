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
document.querySelectorAll('.site-nav a').forEach(link => {
  link.addEventListener('click', () => { document.getElementById('nav-trigger').checked = false })
})
