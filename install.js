let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;document.getElementById('pwaInstallButton').hidden=false;});
window.addEventListener('appinstalled',()=>{installPrompt=null;document.getElementById('pwaInstallButton').hidden=true;});
const installButton=document.createElement('button');installButton.id='pwaInstallButton';installButton.hidden=true;installButton.textContent='تثبيت التطبيق';installButton.className='w-full py-3 rounded-xl bg-emerald-800 text-white font-bold mb-3';
installButton.onclick=async()=>{if(!installPrompt)return;const prompt=installPrompt;installPrompt=null;installButton.hidden=true;await prompt.prompt();};
document.querySelector('#installModal .sheet-panel').prepend(installButton);
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{}));
