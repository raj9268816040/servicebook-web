(function () {
  var el = document.getElementById('dlc');
  if (!el) return;
  fetch('/api/downloads').then(function (r) { return r.json(); }).then(function (d) {
    if (!d || !d.show) return;
    el.textContent = d.count.toLocaleString('en-IN') + ' downloads';
    el.hidden = false;
  }).catch(function () {});
})();