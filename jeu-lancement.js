// Les URL ne deviennent des sources de scripts qu'après le contrôle de l'appareil.
// Les téléchargements sont simultanés mais les scripts s'exécutent dans l'ordre.
(()=>{
 if(telephoneAlgo){
  document.getElementById('aventure').remove();
  return;
 }
 document.getElementById('surPC').remove();
 for(const ref of document.querySelectorAll('script[data-jeu]')){
  const script=document.createElement('script');
  script.async=false;
  script.src=ref.dataset.jeu;
  script.onerror=()=>{
   const message=document.querySelector('#chargement p');
   if(message)message.textContent='Jeu incomplet. Reconnecte-toi puis recharge la page.';
  };
  document.body.append(script);
 }
})();
