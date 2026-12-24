// Runs before first paint (loaded synchronously in <head>). Kept as an external file because the
// CSP forbids inline scripts. Marks the page as JS-enabled so the reveal animations and the
// splash screen only apply when ap-app.js can actually run.
document.documentElement.classList.add('js')
// The welcome splash is shown once per browser tab session; later page loads in the same tab skip straight to the site.
try{if(sessionStorage.getItem('ap-splash-seen')==='1')document.documentElement.classList.add('no-splash')}catch(e){}
