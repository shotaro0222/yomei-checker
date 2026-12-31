/* 広告の枠別計測（2026-12-23）
   affiliate_slot_click / affiliate_view を GA4 に送る。枠=content_type・案件=content_id でも見られる。
   affiliate_click は従来のスクリプトが送る（無いページだけここで補う）。
   枠名は data-ad-slot、案件名は data-ad-program。無い広告は位置から自動で名前を付ける。 */
(function () {
  if (window.__affSlots) return;
  window.__affSlots = true;
  var dl = (window.dataLayer = window.dataLayer || []);
  function g() { dl.push(arguments); }
  var SEL = 'a[href*="px.a8.net"],a[href*="amazon.co.jp"],a[href*="amzn.to"],a[href*="af.moshimo.com"],a[href*="rakuten.co.jp"]';
  function net(h) {
    return h.indexOf('a8.net') > -1 ? 'a8' : h.indexOf('amazon') > -1 || h.indexOf('amzn.to') > -1 ? 'amazon' : 'rakuten';
  }
  function slot(a) {
    var s = a.closest('[data-ad-slot]');
    if (s && s.getAttribute('data-ad-slot')) return s.getAttribute('data-ad-slot');
    if (a.closest('footer')) return 'footer';
    var b = a.closest('aside,[class*="ad"],section');
    if (!b) return 'text-link';
    var all = [].slice.call(document.querySelectorAll('aside,section')).filter(function (x) { return x.querySelector(SEL); });
    return 'auto-' + (all.indexOf(b) + 1 || 1);
  }
  function info(a) {
    var p = a.closest('[data-ad-program]');
    var name = (p && p.getAttribute('data-ad-program')) || (a.textContent || '').replace(/\s+/g, ' ').trim() || net(a.href);
    var s = slot(a);
    name = name.slice(0, 80);
    return { ad_slot: s, ad_program: name, affiliate_network: net(a.href), content_type: s, content_id: name, page_path: location.pathname };
  }
  var hasClick = window.__affClickTracking || [].some.call(document.scripts, function (s) { return /['"]affiliate_click['"]/.test(s.text || ''); });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (!a) return;
    var i = info(a);
    if (!hasClick && !window.__affClickTracking) dl.push({ event: 'affiliate_click', affiliate_network: i.affiliate_network, link_url: a.href, page_path: i.page_path });
    g('event', 'affiliate_slot_click', i);
  }, true);
  if (!('IntersectionObserver' in window)) return;
  var sent = {}, timers = new Map(), known = new WeakSet();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var a = e.target;
      if (e.intersectionRatio >= 0.5) {
        if (timers.has(a)) return;
        timers.set(a, setTimeout(function () {
          io.unobserve(a);
          var i = info(a);
          if (sent[i.ad_slot]) return;
          sent[i.ad_slot] = 1;
          g('event', 'affiliate_view', i);
        }, 1000));
      } else if (timers.has(a)) { clearTimeout(timers.get(a)); timers.delete(a); }
    });
  }, { threshold: [0, 0.5] });
  function scan() {
    [].forEach.call(document.querySelectorAll(SEL), function (a) { if (!known.has(a)) { known.add(a); io.observe(a); } });
  }
  var t;
  function start() {
    scan();
    if (window.MutationObserver) new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 500); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
