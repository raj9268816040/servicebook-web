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
(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('mnav');
  if(!b||!m)return;
  function set(o){b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Menu band karein':'Menu kholein');if(o){m.removeAttribute('hidden')}else{m.setAttribute('hidden','')}}
  b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
  m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();
