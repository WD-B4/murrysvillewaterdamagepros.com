(function(){
var t=document.querySelector('.menu-toggle'),m=document.getElementById('mobile-menu');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?'Close':'Menu';});}
document.querySelectorAll('.navlinks .navbtn').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode;var was=li.classList.contains('open');document.querySelectorAll('.navlinks li.open').forEach(function(x){x.classList.remove('open');});if(!was){li.classList.add('open');}});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.navlinks li.open').forEach(function(x){x.classList.remove('open');});}});
})();
