// Počítání kliků do vlastního počítadla (GoatCounter, bez cookies): zapíše jen druh akce, žádné údaje o návštěvníkovi.
// Kliky se ukazují na stránce Statistiky, do souhrnů návštěvnosti se nepočítají. (27. 12. 2026)
(function () {
  function posli(druh, kam) {
    var g = window.goatcounter;
    if (g && g.count) g.count({ path: 'klik/' + druh + (kam ? '/' + kam : ''), title: druh, event: true });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/^tel:/i.test(h)) posli('telefon');
    else if (/^sms:/i.test(h)) posli('sms');
    else if (/^mailto:/i.test(h)) posli('e-mail');
    else if (/wa\.me|whatsapp\.com/i.test(h)) posli('whatsapp');
    else if (/facebook\.com|fb\.com|m\.me\//i.test(h)) posli('facebook');
    else if (/instagram\.com/i.test(h)) posli('instagram');
    else if (/mapy\.(cz|com)|google\.[a-z.]+\/maps|maps\.google|maps\.app\.goo\.gl|goo\.gl\/maps|waze\.com/i.test(h)) posli('mapa');
    else if (/\.(pdf|docx?|xlsx?|zip)([?#]|$)/i.test(h)) posli('soubor', h.split(/[?#]/)[0].split('/').pop());
    else if (/^https?:$/.test(a.protocol) && a.hostname && a.hostname !== location.hostname) posli('odkaz', a.hostname.replace(/^www\./, ''));
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    posli('formular', ((f.getAttribute && (f.getAttribute('name') || f.id)) || '').slice(0, 40));
  }, true);
})();