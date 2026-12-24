(function(){
var $=function(s){return document.querySelector(s)},P=window.P,PRIX=window.PRIX,mem={};
function lire(k){try{return localStorage.getItem(k)}catch(e){return mem[k]||null}}
function ecrire(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}}
var pan;try{pan=JSON.parse(lire('lce-panier'))||{}}catch(e){pan={}}
var eur=function(x){return (x%1?x.toFixed(2).replace('.',','):x)+' €'};
var tiroir=$('#tiroir'),age=$('#age');
function dessine(){
  var ids=Object.keys(pan).filter(function(i){return P[i]&&pan[i]>0}),n=0;
  $('#lignes').innerHTML=ids.map(function(i){n+=pan[i];return '<div class="ligne"><img src="img/'+i+'-p.webp" alt=""><div><b>'+P[i].n+'</b><small>'+P[i].g+', '+eur(PRIX)+'</small></div><div class="qte"><button data-q="-1" data-i="'+i+'" aria-label="Retirer un '+P[i].n+'">−</button><span>'+pan[i]+'</span><button data-q="1" data-i="'+i+'" aria-label="Ajouter un '+P[i].n+'">+</button></div></div>'}).join('')||'<p class="note">Votre panier est vide. Choisissez un parfum pour commencer.</p>';
  $('#t-bas').innerHTML=n?(n>=10?'<div class="rem"><span>Offre 10 flacons à 75 €</span><b>−'+eur(Math.floor(n/10)*25)+'</b></div>':'<p class="note">Encore '+(10-n)+' pour profiter des 10 flacons à 75 €.</p>')+'<div class="rem"><span>Frais d’envoi</span><span>à définir avec vous</span></div><div class="total"><span>Total</span><span class="prix">'+eur(n*PRIX-Math.floor(n/10)*25)+'</span></div><button class="btn" id="cmd">Commander</button><p class="note" id="cmd-note" role="status"></p>':'';
  $('.nb').textContent=n;ecrire('lce-panier',JSON.stringify(pan));
}
document.addEventListener('click',function(e){
  var b=e.target.closest('button');
  if(e.target===tiroir&&e.clientX<tiroir.getBoundingClientRect().left)return tiroir.close();
  if(!b)return;
  if(b.dataset.add){pan[b.dataset.add]=(pan[b.dataset.add]||0)+1;dessine();tiroir.showModal()}
  else if('panier' in b.dataset){dessine();tiroir.showModal()}
  else if(b.className==='fermer')tiroir.close();
  else if(b.dataset.q){pan[b.dataset.i]+=+b.dataset.q;dessine()}
  else if(b.id==='cmd')$('#cmd-note').textContent='Ceci est un aperçu : sur le vrai site, la commande arrive directement chez LCE.';
  else if(b.id==='oui'){ecrire('lce-age','1');age.close()}
  else if(b.dataset.choix)choisir(b.dataset.choix);
});
function choisir(i){
  var p=P[i],h=$('#hero'),v=$('.vedette');h.style.setProperty('--c',p.c);h.style.setProperty('--f',p.f);
  $('#h-g').textContent=p.g;$('#h-n').textContent=p.n;$('#h-a').textContent=p.g==='Vape City'?'50 ml, sans nicotine':p.a;$('#h-t').textContent=p.t;
  h.querySelector('h1').className=p.n.length>12?'long':'';$('#h-add').dataset.add=i;$('#h-l').href=i+'.html';
  v.src='img/'+i+'.webp';v.alt='Flacon '+p.n+', '+p.a.toLowerCase();v.classList.remove('entre');void v.offsetWidth;v.classList.add('entre');
  document.querySelectorAll('[data-choix]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.choix===i)});
}
var f=$('#form');if(f)f.addEventListener('submit',function(e){e.preventDefault();$('#merci').hidden=false});
dessine();
if(!lire('lce-age')){age.addEventListener('cancel',function(e){e.preventDefault()});age.showModal()}
})();
