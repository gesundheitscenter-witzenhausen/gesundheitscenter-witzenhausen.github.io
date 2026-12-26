(function () {
  var d = document;
  d.documentElement.classList.add('js');

  // Menü auf dem Handy
  var menu = d.querySelector('.menu'), nav = d.getElementById('nav');
  menu.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Schließen' : 'Menü';
  });

  // Startseite: Fenster antippen, Kontakt erscheint
  var panel = d.querySelector('.panel'), wins = d.querySelectorAll('.fe');
  if (panel) {
    var start = [].slice.call(panel.childNodes);
    var show = function (id) {
      wins.forEach(function (x) { x.classList.toggle('on', x.dataset.id === id); });
      panel.classList.toggle('auf', !!id);
    };
    wins.forEach(function (w) {
      w.addEventListener('click', function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
        ev.preventDefault();
        show(w.dataset.id);
        var zu = d.createElement('button');
        zu.type = 'button'; zu.className = 'zu'; zu.textContent = 'Schließen';
        zu.addEventListener('click', function () { show(''); panel.replaceChildren.apply(panel, start); w.focus({ preventScroll: true }); });
        panel.replaceChildren(d.getElementById('t-' + w.dataset.id).content.cloneNode(true), zu);
      });
    });
  }

  // Liste nach Bereich eingrenzen
  var flt = d.querySelector('.flt');
  if (flt) {
    flt.hidden = false;
    flt.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      flt.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      d.querySelectorAll('.grp').forEach(function (g) { g.hidden = b.dataset.f && g.dataset.g !== b.dataset.f; });
    });
  }
})();
