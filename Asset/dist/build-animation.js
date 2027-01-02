/* Build-mode animation: cursors + selection boxes se page "banta" hua dikhta hai. */
(function () {
  // Preview wale chhote frame ke andar animation nahi
  if (/screen-preview/.test(location.search)) return;
  if (window.__buildAnim || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.__buildAnim = true;
  var SEL = 'h1,h2,h3,h4,h5,h6,p,li,img,video,button,a,input,textarea,[data-build]';
  var COLORS = ['#fff', '#fff', '#3ee6c1', '#fff', '#fff', '#b48cff', '#3ee6c1', '#ff9aa8'];

  function start() {
    if (!Element.prototype.animate || !window.IntersectionObserver) return;
    var css = document.createElement('style');
    css.textContent =
      '.bx-hide{opacity:0!important;transition:none!important}' +
      '#bx{position:fixed;inset:0;pointer-events:none;z-index:2147483647;overflow:hidden}' +
      '#bx .c{position:absolute;left:0;top:0;width:18px;height:18px;transition:transform .38s cubic-bezier(.2,.8,.2,1),opacity .6s}' +
      '#bx .b{position:absolute;border:1px solid #4aa8ff;background:rgba(74,168,255,.14);box-sizing:border-box}' +
      '#bx .b i{position:absolute;width:6px;height:6px;background:#fff;border:1px solid #4aa8ff}' +
      '#bx .t{position:absolute;width:30px;height:9px;border-radius:2px;background:#22c7e8}' +
      '#bx .g{position:absolute;background:rgba(74,168,255,.45)}' +
      '#bx .r{position:absolute;background:#102a4a repeating-linear-gradient(90deg,#4aa8ff 0 1px,transparent 1px 12px)}';
    document.head.appendChild(css);
    var layer = document.createElement('div');
    layer.id = 'bx';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);

    function node(cls, style) {
      var d = document.createElement('div');
      d.className = cls;
      d.style.cssText = style || '';
      layer.appendChild(d);
      return d;
    }
    function rand(n) { return Math.random() * n; }
    function move(c, x, y) { c.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }

    var cursors = [], count = innerWidth < 700 ? 14 : 22, next = 0;
    for (var i = 0; i < count; i++) {
      var c = node('c');
      c.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18"><path d="M1 1l15 6-6.5 2.5L7 16z" fill="' +
        COLORS[i % COLORS.length] + '" stroke="#000"/></svg>';
      // chhote jhund mein shuru
      move(c, innerWidth * [.22, .55, .8][i % 3] + rand(60), innerHeight * [.75, .35, .65][i % 3] + rand(60));
      cursors.push(c);
    }
    // Arrows lagataar dheere-dheere tairte rehte hain
    function drift(far) {
      cursors.forEach(function (c) {
        if (c.busy) return;
        var m = /translate\((-?[\d.]+)px, ?(-?[\d.]+)px/.exec(c.style.transform) || [0, 0, 0];
        var x = far ? rand(innerWidth - 20) : Math.min(innerWidth - 20, Math.max(10, +m[1] + rand(240) - 120));
        var y = far ? rand(innerHeight - 20) : Math.min(innerHeight - 20, Math.max(10, +m[2] + rand(240) - 125));
        c.style.transition = 'transform 1.1s ease-in-out,opacity .6s';
        move(c, x, y);
      });
    }
    setTimeout(function () { drift(true); }, 400);
    var drifting = setInterval(function () { if (!document.hidden) drift(false); }, 950);
    function plus() {
      var p = node('c', 'transform:translate(' + rand(innerWidth) + 'px,' + rand(innerHeight) + 'px)');
      p.innerHTML = '<svg width="14" height="14"><path d="M7 1v12M1 7h12" stroke="#fff" stroke-width="2"/></svg>';
      p.animate([{opacity: 0}, {opacity: 1}, {opacity: 0}], {duration: 700 + rand(1500), fill: 'forwards'}).onfinish = function () { p.remove(); };
    }
    for (var k = 0; k < 12; k++) plus();

    // Intro ke baad page khud neeche chalta hai; user chhue to ruk jata hai
    var me = document.querySelector('script[src*="build-animation"]');
    var stopped = !!(me && me.getAttribute('data-autoscroll') === 'off');
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
      addEventListener(ev, function () { stopped = true; }, {passive: true, capture: true});
    });
    setTimeout(function () {
      if (stopped) return;
      var root = document.documentElement, old = root.style.scrollBehavior, before = 0, y = scrollY;
      root.style.scrollBehavior = 'auto';
      function step(t) {
        if (stopped || y >= root.scrollHeight - innerHeight - 1) { root.style.scrollBehavior = old; return; }
        if (before) { y += Math.min(50, t - before) * .14; scrollTo(0, y); }
        before = t;
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, 4000);

    // Shuru mein rulers
    [node('r', 'left:0;top:0;width:100%;height:10px'), node('r', 'left:0;top:0;width:10px;height:100%;background-image:repeating-linear-gradient(0deg,#4aa8ff 0 1px,transparent 1px 12px)')]
      .forEach(function (r) { r.animate([{opacity: 0}, {opacity: 1, offset: .1}, {opacity: 1, offset: .8}, {opacity: 0}], {duration: 3200, fill: 'forwards'}).onfinish = function () { r.remove(); }; });

    function reveal(el) { el.classList.remove('bx-hide'); }
    function fade(nodes) {
      nodes.forEach(function (n) {
        n.animate([{opacity: 1}, {opacity: 0}], {duration: 300, fill: 'forwards'}).onfinish = function () { n.remove(); };
      });
    }
    // Cursor ko ek raaste par chalao (element ke saath sync mein)
    function drive(c, pts, ms) {
      c.style.transition = 'none';
      var frames = pts.map(function (p) {
        var f = {transform: 'translate(' + p[0] + 'px,' + p[1] + 'px)'};
        if (p.length > 2) f.offset = p[2];
        return f;
      });
      move(c, pts[pts.length - 1][0], pts[pts.length - 1][1]);
      c.animate(frames, {duration: ms, easing: 'linear'}).onfinish = function () { c.style.transition = ''; c.busy = false; };
    }
    function selection(r) {
      var box = node('b', 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px');
      [[0, 0], [100, 0], [0, 100], [100, 100]].forEach(function (p) {
        var h = document.createElement('i');
        h.style.cssText = 'left:calc(' + p[0] + '% - 3px);top:calc(' + p[1] + '% - 3px)';
        box.appendChild(h);
      });
      var tag = document.createElement('div');
      tag.className = 't';
      tag.style.cssText = 'left:' + rand(60) + '%;top:calc(100% + 4px)';
      box.appendChild(tag);
      return [box, node('g', 'left:0;width:100%;height:1px;top:' + r.top + 'px'), node('g', 'top:0;height:100%;width:1px;left:' + r.left + 'px')];
    }

    function build(el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) { reveal(el); return; }
      var n = next++, c = cursors[n % cursors.length], st = getComputedStyle(el);
      var isMedia = /^(IMG|VIDEO)$/.test(el.tagName) || el.hasAttribute('data-build');
      var text = (el.textContent || '').trim();
      var big = parseFloat(st.fontSize) >= 26;
      var sel = selection(r), box = sel[0];
      c.busy = true;
      c.style.opacity = 1;

      if (isMedia) {
        // Khaali box kheencho, phir andar cheez bharo
        box.style.background = 'rgba(120,150,190,.55)';
        box.animate([{width: '0px', height: '0px'}, {width: r.width + 'px', height: r.height + 'px'}], {duration: 450, easing: 'linear'});
        drive(c, [[r.left, r.top], [r.right, r.bottom]], 450);
        setTimeout(function () {
          reveal(el);
          el.animate([{opacity: 0}, {}], {duration: 450});
          fade(sel);
        }, 500);
      } else if (big || !text) {
        // Bada text: arrow use pakad kar apni jagah par laata hai
        var dx = (n % 2 ? 1 : -1) * 50, dy = 45 + (n % 3) * 15, ms = 600;
        reveal(el);
        el.animate([{translate: dx + 'px ' + dy + 'px', opacity: .25, filter: 'blur(3px)'}, {translate: '0 0', opacity: 1, filter: 'blur(0)'}], {duration: ms, easing: 'linear'});
        sel.forEach(function (x) { x.animate([{translate: dx + 'px ' + dy + 'px'}, {translate: '0 0'}], {duration: ms, easing: 'linear'}); });
        var gx = r.left + Math.min(r.width * .3, 80), gy = r.top + r.height * .6;
        drive(c, [[gx + dx, gy + dy], [gx, gy]], ms);
        setTimeout(function () { fade(sel); }, ms + 150);
      } else {
        // Chhota text: I-beam ke saath type hota hai, line by line
        var lh = parseFloat(st.lineHeight) || parseFloat(st.fontSize) * 1.3;
        var lines = Math.max(1, Math.round(r.height / lh)), dur = Math.min(1100, 250 + text.length * 14);
        var frames = [], path = [];
        for (var i = 0; i < lines; i++) {
          var top = i / lines * 100 + '%', bot = (i + 1) / lines * 100 + '%';
          [0, 100].forEach(function (x, k) {
            frames.push({offset: (i + k) / lines, clipPath: 'polygon(0% 0%,100% 0%,100% ' + top + ',' + x + '% ' + top + ',' + x + '% ' + bot + ',0% ' + bot + ')'});
            path.push([r.left + r.width * x / 100 - 5, r.top + r.height * (i + .5) / lines - 10, (i + k) / lines]);
          });
        }
        var beam = node('c', 'transition:none;width:12px;height:20px');
        beam.innerHTML = '<svg width="12" height="20"><path d="M2 2h8M6 2v16M2 18h8" stroke="#fff" stroke-width="2" fill="none"/></svg>';
        reveal(el);
        el.animate(frames, {duration: dur, easing: 'linear'});
        drive(beam, path, dur);
        drive(c, [[r.right + 40, r.bottom + 30], [r.right + 6, r.bottom + 2]], dur);
        setTimeout(function () { beam.remove(); fade(sel); }, dur + 100);
      }
    }

    var queue = [], running = false;
    function pump() {
      var el = queue.shift();
      if (!el) { running = false; return; }
      running = true;
      build(el);
      setTimeout(pump, queue.length > 20 ? 30 : 160);
    }

    var seen = new WeakSet();
    var io = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; })
        .forEach(function (e) { io.unobserve(e.target); queue.push(e.target); });
      if (!running) pump();
    });

    function scan() {
      document.querySelectorAll(SEL).forEach(function (el) {
        if (seen.has(el) || layer.contains(el) || el.querySelector(SEL)) return;
        var r = el.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) return;
        seen.add(el);
        el.classList.add('bx-hide');
        io.observe(el);
        // Kisi wajah se animation na chale to bhi content dikhe
        setTimeout(function () { var q = el.getBoundingClientRect(); if (q.top < innerHeight && q.bottom > 0) el.classList.remove('bx-hide'); }, 9000);
      });
    }
    var pending;
    var mo = new MutationObserver(function () { clearTimeout(pending); pending = setTimeout(scan, 60); });
    mo.observe(document.body, {childList: true, subtree: true});

    // Aakhri page: saare arrows ek saath click karte hain, phir animation band
    function finale() {
      clearInterval(drifting);
      clearInterval(watcher);
      cursors.forEach(function (c, i) {
        var a = i / cursors.length * Math.PI * 2;
        var x = innerWidth / 2 + Math.cos(a) * innerWidth * .3, y = innerHeight / 2 + Math.sin(a) * innerHeight * .3;
        c.style.transition = 'transform .9s ease-in-out,opacity .6s';
        c.style.opacity = 1;
        move(c, x, y);
        setTimeout(function () {
          var ring = node('b', 'left:' + (x - 16) + 'px;top:' + (y - 16) + 'px;width:32px;height:32px;border:2px solid #fff;border-radius:50%');
          ring.animate([{transform: 'scale(.2)', opacity: 1}, {transform: 'scale(1.6)', opacity: 0}], {duration: 550, fill: 'forwards'});
          c.firstChild.animate([{transform: 'scale(1)'}, {transform: 'scale(.6)'}, {transform: 'scale(1)'}], {duration: 300});
        }, 1100);
      });
      setTimeout(function () { cursors.forEach(function (c) { c.style.opacity = 0; }); }, 1900);
      setTimeout(shutdown, 2600);
    }
    // Animation poori tarah band, saara content dikhao
    function shutdown() {
      clearInterval(drifting);
      clearInterval(watcher);
      mo.disconnect();
      io.disconnect();
      queue.length = 0;
      document.querySelectorAll('.bx-hide').forEach(reveal);
      layer.remove();
    }
    // User ka ek click ya tap: turant band
    addEventListener('pointerdown', shutdown, {capture: true, once: true, passive: true});
    var atEnd = 0, still = 0, lastTop = 0, watcher = setInterval(function () {
      var h = document.documentElement.scrollHeight;
      var end = h > innerHeight * 1.5 && scrollY + innerHeight >= h - 4 && !queue.length;
      atEnd = end ? atEnd + 1 : 0;
      still = Math.abs(scrollY - lastTop) < 2 ? still + 1 : 0;
      lastTop = scrollY;
      // neeche 2 second, ya kahin bhi 7 second ruke to khatam
      if (atEnd === 4 || still === 14) finale();
    }, 500);
    // Pehle cursors udte hain, phir page banta hai
    scan();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
