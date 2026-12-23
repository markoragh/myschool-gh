import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, setDoc } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { getMessaging, getToken, onMessage } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js';
const app = initializeApp({apiKey:"AIzaSyAUW_rh8i0ooozMA0r3ytT3OOLcxq4TKGk",authDomain:"my-school-gh.firebaseapp.com",projectId:"my-school-gh",storageBucket:"my-school-gh.firebasestorage.app",messagingSenderId:"55882318848",appId:"1:55882318848:web:4a547059980b98ac1544e5"});
const auth=getAuth(app); const db=getFirestore(app); const messaging=getMessaging(app);
onMessage(messaging,p=>{alert((p.notification?.title||'MySchool GH')+'\n'+(p.notification?.body||''));});
let currentUser=null; onAuthStateChanged(auth,u=>{currentUser=u;});
async function registerPush(){try{
if(!('serviceWorker' in navigator)||!('Notification' in window))return;
const perm=await Notification.requestPermission(); if(perm!=='granted')return;
const reg=await navigator.serviceWorker.register('firebase-messaging-sw.js');
const token=await getToken(messaging,{vapidKey:'BKyb7pamn9KqO5KVvLNsGKYgWOhDBqkUHd30SG8HYIDlOYMNuKWpSXqLga7iAw35YOd_jBItjCGBYdmUO6wACHk',serviceWorkerRegistration:reg});
if(token){localStorage.setItem('fcmToken',token);
await setDoc(doc(db,'fcmTokens',token.slice(-24)),{fcmToken:token,pushUpdated:Date.now()},{merge:true});/*if(currentUser)await setDoc(doc(db,'users',currentUser.uid),{fcmToken:token,pushUpdated:Date.now()},{merge:true});
*/alert('Push notifications ON ✅');}else{alert('No push token')}
}catch(e){alert('Push error',e);}}
document.addEventListener('click',function once(){document.removeEventListener('click',once);setTimeout(registerPush,1000);});
const b=document.createElement('button');b.textContent='🔔 Enable Notifications';b.style.cssText='position:fixed;bottom:90px;right:16px;z-index:99999;padding:14px;background:#f59e0b;color:#fff;border:0;border-radius:30px;font-weight:bold';b.onclick=()=>{if(!(currentUser=auth.currentUser)){alert('Login first');return}b.remove();registerPush()};if(!('Notification' in window)||Notification.permission!=='granted')document.body.appendChild(b);A
