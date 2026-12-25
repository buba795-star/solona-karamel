(function () {
  var D = window.DATA;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var menu = $('menu'), nav = $('cats'), links = [], sections = [];

  ['name', 'tagline', 'hours', 'footer'].forEach(function (k) { $(k).textContent = D[k]; });
  $('address').textContent = D.address;
  $('map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.name + ', ' + D.address);
  $('instagram').textContent = 'Instagram: @' + D.instagram;
  $('instagram').href = 'https://www.instagram.com/' + D.instagram + '/';

  D.features.forEach(function (f) {
    var li = el('li'), i = el('img'); i.src = 'img/' + f[0]; i.alt = '';
    li.appendChild(i); li.appendChild(el('span', '', f[1])); $('features').appendChild(li);
  });

  function section(id, title, icon, short) {
    var s = el('section', 'cat'); s.id = id;
    var h = el('h2'), img = el('img'); img.src = 'img/' + icon; img.alt = '';
    h.appendChild(img); h.appendChild(el('span', '', title)); s.appendChild(h);
    menu.appendChild(s); sections.push(s);
    var a = el('a', '', short || title); a.href = '#' + id; nav.appendChild(a); links.push(a);
    return s;
  }
  function photo(src, alt) {
    var i = el('img', 'photo'); i.src = src; i.alt = alt; i.loading = 'lazy';
    return i;
  }

  // Торти першими: це сильна сторона закладу
  var C = D.cakes, c = section('cakes', C.title, C.icon, C.short);
  c.classList.add('cakes');
  var row = el('div', 'gallery');
  C.photos.forEach(function (p) { row.appendChild(photo(p, 'Торт власного виробництва')); });
  c.appendChild(row);
  c.appendChild(el('p', 'lead', C.text));
  c.appendChild(el('p', 'soft', C.note));
  var btn = el('a', 'btn', C.button);
  btn.href = 'https://ig.me/m/' + D.instagram; btn.target = '_blank'; btn.rel = 'noopener';
  c.appendChild(btn);

  D.sections.forEach(function (sec, i) {
    var s = section('c' + i, sec.title, sec.icon, sec.short);
    if (sec.milk) s.appendChild(el('p', 'hint', 'Друга ціна з позначкою 🌿 — на рослинному молоці'));
    var ul = el('ul');
    sec.items.forEach(function (it) {
      var li = el('li'), left = el('div'), right = el('div', 'prices');
      if (it[4]) { var th = el('img', 'thumb'); th.src = 'img/' + it[4]; th.alt = ''; th.loading = 'lazy'; li.appendChild(th); }
      left.appendChild(el('h3', '', it[0]));
      if (it[1]) left.appendChild(el('span', 'size', it[1]));
      right.appendChild(el('b', '', it[2] + ' грн'));
      if (it[3]) right.appendChild(el('span', 'plant', '🌿 ' + it[3] + ' грн'));
      li.appendChild(left); li.appendChild(right); ul.appendChild(li);
    });
    s.appendChild(ul);
  });

  var X = D.desserts, x = section('desserts', X.title, X.icon);
  var box = el('div', 'dessert'), t = el('div');
  t.appendChild(el('p', 'lead', X.text));
  t.appendChild(el('p', 'soft', X.note));
  box.appendChild(photo(X.photo, 'Десерти закладу')); box.appendChild(t); x.appendChild(box);

  menu.appendChild(el('p', 'note', D.priceDate));

  // Посилання виду …/#cakes має відкриватися одразу на потрібному розділі
  if (location.hash) { var target = $(location.hash.slice(1)); if (target) target.scrollIntoView(); }

  var current = -1;
  function mark() {
    var line = nav.offsetHeight + 40, n = 0;
    sections.forEach(function (s, i) { if (s.getBoundingClientRect().top <= line) n = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) n = sections.length - 1;
    if (n === current) return;
    current = n;
    links.forEach(function (a, i) { a.classList.toggle('on', i === n); });
    nav.scrollTo({ left: links[n].offsetLeft - (nav.clientWidth - links[n].offsetWidth) / 2 });
  }
  window.addEventListener('scroll', mark, { passive: true });
  mark();
})();
