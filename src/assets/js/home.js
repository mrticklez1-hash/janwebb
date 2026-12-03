(function () {
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var img = document.getElementById('f-img');
  if (!img) return;
  function feature(t) {
    img.src = t.dataset.img;
    img.alt = t.dataset.title;
    document.getElementById('f-title').textContent = t.dataset.title;
    document.getElementById('f-meta').textContent = t.dataset.meta;
    document.getElementById('f-desc').textContent = t.dataset.desc;
    document.getElementById('f-link').href = t.getAttribute('href');
    tiles.forEach(function (x) { x.classList.toggle('sel', x === t); });
  }
  tiles.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      feature(t);
      if (window.innerWidth < 760) document.getElementById('feature').scrollIntoView({ behavior: 'smooth' });
    });
  });
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.dataset.filter;
      chips.forEach(function (x) { x.classList.toggle('on', x === c); });
      tiles.forEach(function (t) {
        t.hidden = !(f === 'All' || (',' + t.dataset.tags + ',').indexOf(',' + f + ',') > -1);
      });
      // Feature the first piece in the chosen group
      var first = tiles.filter(function (t) { return !t.hidden; })[0];
      if (first) feature(first);
    });
  });
  if (tiles[0]) tiles[0].classList.add('sel');
})();
