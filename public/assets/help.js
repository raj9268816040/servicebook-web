(function(){
  document.querySelectorAll('.vbox[data-yt]').forEach(function(b){
    b.addEventListener('click',function(){
      var id=b.getAttribute('data-yt');
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
      f.title=b.getAttribute('aria-label')||'Service Book video';
      f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen=true;
      b.innerHTML='';
      b.appendChild(f);
      b.style.cursor='default';
    },{once:true});
  });
})();
