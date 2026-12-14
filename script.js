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

/* captura de leads e avisos (v5) */
(function(){
var EP='https://script.google.com/macros/s/AKfycbxESHwbyz2O0c1wc5bxY_MEAhH7j2uRRjaGCtSAIBVP0kgWekeAriPKt31xHZWC9qbJ/exec';
function disp(){try{return matchMedia('(pointer:coarse)').matches?'celular':'pc';}catch(e){return '';}}
function post(o){try{fetch(EP,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(o)});}catch(e){}}
function ev(n){post({tipo:'evento',evento:n,disp:disp()});}
var f=document.getElementById('f'),p2=document.getElementById('passo2'),cont=document.getElementById('cont'),ok=document.getElementById('ok'),er=document.getElementById('erro1');
if(!f||!cont)return;
var done=false;
function val(id){return document.getElementById(id).value;}
function lead(etapa){post({nome:val('nome'),telefone:val('tel'),consentimento:'sim',etapa:etapa,produto:val('prod'),mensagem:val('msg'),pagina:location.pathname,website:val('website')});}
function erro(t){er.textContent=t;er.hidden=false;}
cont.addEventListener('click',function(){
  var nome=val('nome').trim(),tel=val('tel').replace(/\D/g,'');
  if(nome.length<3){erro('Informe seu nome.');document.getElementById('nome').focus();return;}
  if(tel.length<10||tel.length>13){erro('Informe seu WhatsApp com DDD.');document.getElementById('tel').focus();return;}
  if(!ok.checked){erro('Marque a caixa para eu poder falar com você.');ok.focus();return;}
  er.hidden=true;lead('1');ev('passo1_ok');done=true;
  cont.hidden=true;p2.hidden=false;
  var s=document.getElementById('prod');if(s)s.focus();
});
document.getElementById('send').addEventListener('click',function(){if(done){lead('2');}ev('whatsapp_clicou');});
var fab=document.querySelector('.fab');if(fab)fab.addEventListener('click',function(){ev('whatsapp_flutuante');});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){ev('formulario_visivel');io.disconnect();}},{threshold:.4});io.observe(f);}
var nu=document.getElementById('nudge'),shown=false,t0=Date.now();
function can(){try{return !sessionStorage.getItem('nudge');}catch(e){return true;}}
function showN(){if(shown||done||!nu||!can())return;if(f.contains(document.activeElement))return;shown=true;nu.hidden=false;try{sessionStorage.setItem('nudge','1');}catch(e){}ev('aviso_saida_mostrado');}
document.addEventListener('mouseout',function(e){if(!e.relatedTarget&&e.clientY<=0&&Date.now()-t0>8000)showN();});
setTimeout(function(){if(disp()==='celular'&&window.scrollY>400)showN();},45000);
if(nu){document.getElementById('nudge-x').addEventListener('click',function(){nu.hidden=true;});document.getElementById('nudge-a').addEventListener('click',function(){ev('aviso_saida_clicou');nu.hidden=true;});}
})();
