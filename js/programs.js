/* Sortable tables on the programs page: click a column header to sort,
   click again to reverse. Tables opt in with the data-sortable attribute. */
(function () {
  'use strict';

  function cellValue(row, index) {
    var cell = row.cells[index];
    if (!cell) { return ''; }
    var raw = cell.getAttribute('data-value');
    return (raw !== null ? raw : cell.textContent).trim();
  }

  function sortTable(table, index, ascending) {
    var body = table.tBodies[0];
    if (!body) { return; }
    var rows = Array.prototype.slice.call(body.rows);
    var numeric = table.tHead.rows[0].cells[index].getAttribute('data-sort') === 'num';

    rows.sort(function (a, b) {
      var av = cellValue(a, index);
      var bv = cellValue(b, index);
      var result;
      if (numeric) {
        result = parseFloat(av.replace(/[^0-9.\-]/g, '')) - parseFloat(bv.replace(/[^0-9.\-]/g, ''));
        if (isNaN(result)) { result = 0; }
      } else {
        result = av.localeCompare(bv, 'en', { sensitivity: 'base' });
      }
      return ascending ? result : -result;
    });

    for (var i = 0; i < rows.length; i++) { body.appendChild(rows[i]); }
  }

  var tables = document.querySelectorAll('table[data-sortable]');
  for (var t = 0; t < tables.length; t++) {
    (function (table) {
      var heads = table.tHead && table.tHead.rows[0] ? table.tHead.rows[0].cells : [];
      for (var i = 0; i < heads.length; i++) {
        (function (th, index) {
          if (th.hasAttribute('data-no-sort')) { return; }
          th.classList.add('is-sortable');
          th.setAttribute('tabindex', '0');
          th.setAttribute('role', 'button');
          th.setAttribute('aria-sort', 'none');

          var arrow = document.createElement('span');
          arrow.className = 'sort-arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '↕';
          th.appendChild(arrow);

          var ascending = true;

          function activate() {
            for (var j = 0; j < heads.length; j++) {
              heads[j].setAttribute('aria-sort', 'none');
              var a = heads[j].querySelector('.sort-arrow');
              if (a) { a.textContent = '↕'; }
            }
            sortTable(table, index, ascending);
            th.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
            arrow.textContent = ascending ? '↑' : '↓';
            ascending = !ascending;
          }

          th.addEventListener('click', activate);
          th.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              activate();
            }
          });
        })(heads[i], i);
      }
    })(tables[t]);
  }
})();
