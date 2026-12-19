/* Conquer Store — shared config (Firebase web config for the conquer-store project) */
window.CONQUER_CONFIG = {
  apiKey: "AIzaSyAigusITTYQJOF9Tr2r2_L--7qelt1Ga18",
  authDomain: "conquer-store.firebaseapp.com",
  databaseURL: "https://conquer-store-default-rtdb.firebaseio.com",
  projectId: "conquer-store",
  whatsapp: "201069548709",
  maps: "https://maps.app.goo.gl/d24np6Qs7HU52e8F7"
};
/* Keep the admin sign-in card out of the way once the shop is signed in.
   (The panel is the only page with #panelWrap, so this does nothing in the store.) */
document.addEventListener('DOMContentLoaded', function () {
  var pw = document.getElementById('panelWrap');
  if (!pw) return;
  var sync = function () {
    if (pw.hidden) return;
    var lw = document.getElementById('loginWrap');
    if (lw) { lw.hidden = true; lw.style.display = 'none'; }
  };
  new MutationObserver(sync).observe(pw, { attributes: true, attributeFilter: ['hidden'] });
  sync();
});
