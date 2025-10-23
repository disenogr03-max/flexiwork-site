// FlexiWork small JS for interactions
document.addEventListener('DOMContentLoaded', function(){
  // smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      const tgt = document.querySelector(this.getAttribute('href'));
      if(tgt) tgt.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
});
