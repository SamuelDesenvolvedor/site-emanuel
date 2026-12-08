document.querySelectorAll('[data-p]').forEach(function(a){a.addEventListener('click',function(){document.getElementById('prod').value=a.dataset.p;});});
function build(){

var t='Olá! Quero uma cotação.\nSeguro: '+document.getElementById('prod').value+'\nNome: '+document.getElementById('nome').value+'\nWhatsApp: '+document.getElementById('tel').value;
var m=document.getElementById('msg').value.trim();if(m)t+='\nObservações: '+m;
document.getElementById('send').href='https://wa.me/5511960649191?text='+encodeURIComponent(t);
}
['prod','nome','tel','msg'].forEach(function(i){var el=document.getElementById(i);el.addEventListener('input',build);el.addEventListener('change',build);});
document.getElementById('send').addEventListener('click',function(e){build();if(!document.getElementById('f').reportValidity()){e.preventDefault();}});
build();

var mt=document.querySelector('.menu-toggle'),nv=document.querySelector('header nav');
function fechaMenu(){nv.classList.remove('open');mt.setAttribute('aria-expanded','false');mt.setAttribute('aria-label','Abrir menu');mt.textContent='☰';}
if(mt&&nv){mt.addEventListener('click',function(){var aberto=nv.classList.toggle('open');mt.setAttribute('aria-expanded',aberto?'true':'false');mt.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');mt.textContent=aberto?'✕':'☰';});nv.addEventListener('click',function(e){if(e.target.tagName==='A'){fechaMenu();}});}
