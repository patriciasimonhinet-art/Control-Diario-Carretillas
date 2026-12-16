const welcome = document.querySelector('.welcome');
const login = document.getElementById('login');
document.getElementById('enter').addEventListener('click',()=>{welcome.classList.add('hidden');login.classList.remove('hidden')});
document.getElementById('back').addEventListener('click',()=>{login.classList.add('hidden');welcome.classList.remove('hidden')});
document.getElementById('demo-login').addEventListener('click',()=>{
  document.getElementById('message').textContent='La conexión segura con Google Apps Script está pendiente. Esta versión solo permite revisar la interfaz.';
});
document.getElementById('pin').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,4)});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
