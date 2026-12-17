document.querySelector('.burger')?.addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
function setupFilters(){
 const q=document.getElementById('q'); if(!q) return;
 const sels=[...document.querySelectorAll('[data-filter]')];
 const cards=[...document.querySelectorAll('.item')];
 const count=document.getElementById('count');
 function run(){
  let n=0;
  cards.forEach(c=>{
   let ok=c.textContent.toLowerCase().includes(q.value.toLowerCase());
   sels.forEach(s=>{ if(s.value && c.dataset[s.dataset.filter]!==s.value) ok=false; });
   c.classList.toggle('hidden',!ok); if(ok)n++;
  });
  if(count) count.textContent=n+' résultat(s) — exemples de démonstration';
 }
 q.addEventListener('input',run); sels.forEach(s=>s.addEventListener('change',run)); run();
}
setupFilters();
document.querySelectorAll('form.demo').forEach(f=>f.addEventListener('submit',e=>{
 e.preventDefault();
 const m=f.querySelector('.msg'); if(m){m.classList.remove('hidden');m.textContent='Démonstration : vos informations restent dans votre navigateur, rien n’est envoyé à un serveur. Dans la version réelle, ce formulaire créerait votre compte Sellink.';}
}));
const calc=document.getElementById('calc');
if(calc){const out=document.getElementById('calc-out');const f=()=>{const v=+calc.value||0;out.textContent='Vente confirmée : '+v.toLocaleString('fr-FR')+' DH · Commission Sellink proposée (10 %, à valider) : '+(v*.10).toLocaleString('fr-FR')+' DH · Sans vente : 0 DH';};calc.addEventListener('input',f);f();}
