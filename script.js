document.querySelectorAll('[data-toggle]').forEach(button=>{
  const figure=button.closest('figure')
  const setPaused=paused=>{
    figure.classList.toggle('paused',paused)
    figure.classList.toggle('playing',!paused)
    button.textContent=paused?'Play illustration':'Pause illustration'
  }
  setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches)
  button.onclick=()=>setPaused(!figure.classList.contains('paused'))
})
document.querySelectorAll('[data-preview]').forEach(img=>{
  function fallback(){
    if(img.dataset.backup){const url=img.dataset.backup;delete img.dataset.backup;img.src=url}
    else{img.remove()}
  }
  img.onerror=fallback
  if(img.complete&&!img.naturalWidth)fallback()
})
