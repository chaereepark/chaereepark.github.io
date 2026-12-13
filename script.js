document.querySelectorAll('[data-preview]').forEach(img=>{
  function fallback(){
    if(img.dataset.backup){const url=img.dataset.backup;delete img.dataset.backup;img.src=url}
    else{(img.closest("figure") || img.closest(".media") || img).hidden=true}
  }
  img.onerror=fallback
  if(img.complete&&!img.naturalWidth)fallback()
})
