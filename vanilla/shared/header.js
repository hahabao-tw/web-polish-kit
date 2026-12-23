// 共用頂欄：<script src="../../shared/header.js" data-pkg="lenis@1.3.32" data-license="MIT"></script>
(function () {
  var s = document.currentScript;
  var bar = document.createElement('div');
  bar.className = 'top';
  bar.innerHTML = '<a href="../../index.html">← 全部範例</a><span class="meta"></span>';
  bar.querySelector('.meta').textContent = (s.dataset.pkg || '') + ' · ' + (s.dataset.license || '');
  document.body.prepend(bar);
})();
