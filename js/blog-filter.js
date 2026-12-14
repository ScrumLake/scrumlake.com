// Filters the blog by topic. Without JavaScript the buttons stay hidden and every story shows.
// The chosen topic is in the address, for example /blog#artefacts.
(function () {
  var bar = document.getElementById('blog-filter');
  if (!bar) { return; }
  var buttons = bar.querySelectorAll('button[data-topic]');
  var items = document.querySelectorAll('#blog-list .blog-item');
  var status = document.getElementById('blog-filter-status');
  var known = {};
  Array.prototype.forEach.call(buttons, function (b) { known[b.getAttribute('data-topic')] = b.textContent.replace(/\s*\d+\s*$/, ''); });

  function current() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    return known.hasOwnProperty(h) && h !== 'all' ? h : 'all';
  }

  function apply() {
    var topic = current();
    var shown = 0;
    Array.prototype.forEach.call(items, function (el) {
      var match = topic === 'all' || (' ' + el.getAttribute('data-topics') + ' ').indexOf(' ' + topic + ' ') !== -1;
      el.hidden = !match;
      if (match) { shown += 1; }
    });
    Array.prototype.forEach.call(buttons, function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-topic') === topic ? 'true' : 'false');
      b.classList.toggle('active', b.getAttribute('data-topic') === topic);
    });
    var tmpl = shown === 1 ? bar.getAttribute('data-status-one') : bar.getAttribute('data-status-many');
    if (tmpl) {
      status.textContent = topic === 'all' ? '' : tmpl.replace('[n]', shown).replace('[topic]', known[topic]);
    } else {
      status.textContent = topic === 'all' ? '' : 'Showing ' + shown + (shown === 1 ? ' story' : ' stories') + ' about ' + known[topic] + '.';
    }
  }

  Array.prototype.forEach.call(buttons, function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-topic');
      if (t === 'all') { history.pushState(null, '', location.pathname + location.search); } else { location.hash = t; }
      apply();
    });
  });
  window.addEventListener('hashchange', apply);
  window.addEventListener('popstate', apply);

  bar.hidden = false;
  apply();
})();
