// Mobile menu
var mb=document.querySelector('.menu-btn'),nl=document.querySelector('.nav-links');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o)});}
// Reveal on scroll
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(el){io.observe(el)});
}else{els.forEach(function(el){el.classList.add('in')})}
// Year
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
// Contact form -> WhatsApp
var f=document.getElementById('wa-form');
if(f){f.addEventListener('submit',function(e){
  e.preventDefault();
  var d=new FormData(f);
  var t='Hello Kona Consultants,\n'
   +'Name: '+(d.get('name')||'')+'\n'
   +'Business: '+(d.get('business')||'')+'\n'
   +'I need: '+(d.get('need')||'')+'\n'
   +'Message: '+(d.get('message')||'');
  window.open('https://wa.me/27614861737?text='+encodeURIComponent(t),'_blank','noopener');
});}
