(function () {
  if (/screen-preview/.test(location.search)) return;
  var base = './Asset/dist/';
  var html =
    '<style>#aurex{padding:90px 6%;border-top:1px solid #222}#aurex .k{color:#999;font-size:12px;letter-spacing:2px}' +
    '#aurex h2{font:400 clamp(40px,6vw,76px)/1.05 Anton,Impact,sans-serif;margin:12px 0}#aurex h2 span{color:#e52e40}' +
    '#aurex ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0 30px;padding:0;margin:26px 0}' +
    '#aurex li{list-style:none;border-bottom:1px solid #2a2a2a;padding:14px 0}' +
    '#aurex .shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px;margin:26px 0}' +
    '#aurex .shots img{width:100%;border-radius:16px;border:1px solid #2a2a2a;display:block}' +
    '#aurex .go{display:inline-block;background:#e52e40;color:#fff;padding:16px 30px;font-weight:700;text-decoration:none}</style>' +
    '<p class="k">FEATURED PROJECT / ANDROID APP</p><h2>AUREX<span>.</span></h2>' +
    '<p>An Android backup app that keeps a copy of your files, so you can restore them even after deleting them.</p>' +
    '<p><b>Founder: Ayush Rajput</b></p><ul>' +
    '<li>Backs up new and changed files automatically</li><li>Restore deleted files, even after Recently Deleted</li>' +
    '<li>PIN lock</li><li>Choose which folders to protect</li><li>Search and photo preview</li>' +
    '<li>No internet permission: files stay on the phone</li></ul><div class="shots">' +
    ['Logo', 'PIN lock', 'Deleted files', 'Restore', 'Folders'].map(function (a, i) {
      return '<img loading="lazy" src="' + base + ["WhatsApp%20Image%202027-01-02%20at%2011.53.11%20AM.jpeg", "WhatsApp%20Image%202027-01-02%20at%2011.53.10%20AM.jpeg", "WhatsApp%20Image%202027-01-02%20at%2011.53.12%20AM.jpeg", "WhatsApp%20Image%202027-01-02%20at%2011.53.11%20AM%20%282%29.jpeg", "WhatsApp%20Image%202027-01-02%20at%2011.53.11%20AM%20%281%29.jpeg"][i] + '" alt="Aurex ' + a + ' preview">';
    }).join('') +
    '</div><p class="k">UI PREVIEWS. Android 11+. Early version; files must be backed up before deletion.</p>' +
    '<a class="go" href="' + base + 'aurex-demo.html">Try the demo</a>';
  function add() {
    var contact = document.getElementById('contact');
    if (!contact || document.getElementById('aurex')) return;
    var s = document.createElement('section');
    s.id = 'aurex';
    s.innerHTML = html;
    contact.parentNode.insertBefore(s, contact);
  }
  new MutationObserver(add).observe(document.documentElement, {childList: true, subtree: true});
  add();
})();
