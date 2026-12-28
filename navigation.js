(()=>{
 const menu=document.getElementById('menuSite'),nav=document.getElementById('navigation');
 const fermer=()=>menu.setAttribute('aria-expanded','false');
 menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true');
 document.addEventListener('click',e=>{if(!menu.contains(e.target))fermer()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){fermer();menu.focus()}
 });
 document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&e.target!==menu)fermer()});
 const page=document.body.dataset.page;
 if(page)document.getElementById(page)?.setAttribute('aria-current','page');
})();
function dessinPage(nom){
 if(nom==='code')return '<img class="art-page" src="illustration.svg" alt="">';
 return `<svg class="art-page" viewBox="0 0 360 224" aria-hidden="true"><use href="univers.svg#${nom}"/></svg>`;
}
