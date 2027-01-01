// Indépendant de la largeur de la fenêtre du PC et de la rotation du téléphone.
// Le même test d'agent est inclus dans le service worker par l'assembleur.
const telephoneAlgo=(()=>{
 if(typeof window==='undefined'&&new URL(self.location.href).searchParams.get('telephone')==='1')return true;
 const ua=navigator.userAgent||'';
 if(/iPad|Tablet|PlayBook|Silk\//i.test(ua))return false;
 if(navigator.userAgentData?.mobile||/iPhone|iPod|Windows Phone|Android.+Mobile|Opera Mini|IEMobile|Mobi\b/i.test(ua))return true;
 return typeof window!=='undefined'&&matchMedia('(pointer: coarse)').matches&&
   Math.min(screen.width,screen.height)>0&&Math.min(screen.width,screen.height)<600;
})();
if(telephoneAlgo&&typeof document!=='undefined')document.documentElement.classList.add('sur-telephone');
