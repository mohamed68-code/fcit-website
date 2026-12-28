/* Admissions page: the fee estimator and the FAQ accordion. */
(function () {
  'use strict';

  /* ---- Fee estimator ------------------------------------------------- */
  var RATES = {
    cs: { label: 'Computer Science', hours: 132, rate: 1150 },
    se: { label: 'Software Engineering', hours: 136, rate: 1200 },
    is: { label: 'Information Systems', hours: 132, rate: 1150 },
    cy: { label: 'Cybersecurity', hours: 138, rate: 1250 }
  };
  var REGISTRATION = 2500;
  var HOUSING_PER_YEAR = 24000;

  var programSelect = document.getElementById('calc-program');
  var residencySelect = document.getElementById('calc-residency');
  var housingBox = document.getElementById('calc-housing');
  var outTotal = document.getElementById('calc-total');
  var outLines = document.getElementById('calc-lines');

  function money(value) {
    return value.toLocaleString('en-US') + ' EGP';
  }

  function estimate() {
    if (!programSelect || !outTotal || !outLines) { return; }
    var program = RATES[programSelect.value];
    if (!program) { return; }

    var tuition = program.hours * program.rate;
    var lines = [
      ['Tuition (' + program.hours + ' credit hours × ' + money(program.rate) + ')', money(tuition)]
    ];

    if (residencySelect && residencySelect.value === 'international') {
      var extra = Math.round(tuition * 0.8);
      tuition += extra;
      lines.push(['International student rate (+80%)', money(extra)]);
    }

    tuition += REGISTRATION;
    lines.push(['One-time registration fee', money(REGISTRATION)]);

    if (housingBox && housingBox.checked) {
      tuition += HOUSING_PER_YEAR * 4;
      lines.push(['Student housing, four years', money(HOUSING_PER_YEAR * 4)]);
    }

    outTotal.textContent = money(tuition);
    outLines.innerHTML = '';
    lines.forEach(function (line) {
      var row = document.createElement('div');
      var name = document.createElement('span');
      var value = document.createElement('span');
      name.textContent = line[0];
      value.textContent = line[1];
      row.appendChild(name);
      row.appendChild(value);
      outLines.appendChild(row);
    });
  }

  [programSelect, residencySelect, housingBox].forEach(function (el) {
    if (el) { el.addEventListener('change', estimate); }
  });
  estimate();

  /* ---- FAQ accordion -------------------------------------------------- */
  var buttons = document.querySelectorAll('.accordion__btn');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      var panel = document.getElementById(this.getAttribute('aria-controls'));
      var open = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!open));
      if (panel) { panel.classList.toggle('is-open', !open); }
    });
  }
})();
