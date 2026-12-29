// Validation côté navigateur pour un profil strictement local.
// Si un service distant est ajouté, il devra vérifier lui-même l'identité.
import {createRemoteJWKSet,jwtVerify} from 'jose';
const cles=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'),{timeoutDuration:8500});
export async function verifier(credential,client,nonce){
 if(typeof credential!=='string'||!nonce||!client)throw Error();
 const {payload:p}=await jwtVerify(credential,cles,{
  algorithms:['RS256'],issuer:['https://accounts.google.com','accounts.google.com'],
  audience:client,requiredClaims:['exp','iat','sub','nonce'],maxTokenAge:600,clockTolerance:30
 });
 if(p.nonce!==nonce||p.aud!==client||p.azp&&p.azp!==client||p.email_verified!==true||
    typeof p.sub!=='string'||!/^\d{8,40}$/.test(p.sub)||
    typeof p.email!=='string'||p.email.length>254||!p.email.includes('@'))throw Error();
 const fin=Math.min(p.exp*1000,Date.now()+3600000);
 if(!Number.isSafeInteger(fin)||fin<=Date.now())throw Error();
 // Ne pas conserver le jeton, la photo ou l'ensemble des attributs Google.
 return {id:p.sub,email:p.email,prenom:typeof p.given_name==='string'?p.given_name.slice(0,35):'',fin};
}
