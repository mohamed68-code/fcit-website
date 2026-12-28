/* Contact page: client-side validation of the application form, a password
   strength meter, show/hide for the password fields, and a result panel that
   replaces the form once everything passes. Plain JavaScript, no libraries. */
(function () {
  'use strict';

  var form = document.getElementById('apply-form');
  if (!form) { return; }

  var result = document.getElementById('apply-result');
  var submitted = false;

  function byId(id) { return document.getElementById(id); }
  function value(id) { var el = byId(id); return el ? el.value.trim() : ''; }
  function fieldOf(el) { return el ? el.closest('.field') : null; }

  /* Keep the original error wording so a custom message can be swapped back. */
  var errors = form.querySelectorAll('.field .error');
  for (var e = 0; e < errors.length; e++) {
    errors[e].setAttribute('data-default', errors[e].textContent);
  }

  function showError(el, message) {
    var box = fieldOf(el);
    if (!box) { return; }
    box.classList.add('has-error');
    box.classList.remove('is-valid');
    var msg = box.querySelector('.error');
    if (msg) { msg.textContent = message; }
  }

  function clearError(el) {
    var box = fieldOf(el);
    if (!box) { return; }
    box.classList.remove('has-error');
    box.classList.add('is-valid');
    var msg = box.querySelector('.error');
    if (msg && msg.getAttribute('data-default')) { msg.textContent = msg.getAttribute('data-default'); }
  }

  /* ---- The rules, one function per field ------------------------------ */
  var rules = {
    'f-name': function () {
      var v = value('f-name');
      if (!v) { return 'Please enter your full name.'; }
      return v.length >= 3 ? '' : 'Please enter your full name (at least 3 letters).';
    },
    'f-email': function () {
      var v = value('f-email');
      if (!v) { return 'Please enter your email address.'; }
      return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? '' : 'Enter a valid email, for example name@example.com.';
    },
    'f-password': function () {
      var v = byId('f-password').value;
      if (v.length < 8) { return 'Use at least 8 characters.'; }
      if (!/[A-Za-z]/.test(v) || !/[0-9]/.test(v)) { return 'Include at least one letter and one number.'; }
      return '';
    },
    'f-confirm': function () {
      var pass = byId('f-password').value;
      var again = byId('f-confirm').value;
      if (!again) { return 'Repeat your password.'; }
      return again === pass ? '' : 'The two passwords do not match.';
    },
    'f-phone': function () {
      var v = value('f-phone');
      if (!v) { return 'Please enter a mobile number.'; }
      return /^01[0125][0-9]{8}$/.test(v) ? '' : 'Enter 11 digits starting with 010, 011, 012 or 015.';
    },
    'f-program': function () {
      return value('f-program') ? '' : 'Please choose a program.';
    },
    'f-message': function () {
      var v = value('f-message');
      if (!v) { return 'Please write a short message.'; }
      return v.length >= 10 ? '' : 'Please write at least 10 characters.';
    }
  };

  function validateField(id) {
    var el = byId(id);
    if (!el) { return true; }
    var message = rules[id]();
    if (message) { showError(el, message); return false; }
    clearError(el);
    return true;
  }

  Object.keys(rules).forEach(function (id) {
    var el = byId(id);
    if (!el) { return; }
    el.addEventListener('blur', function () { validateField(id); });
    el.addEventListener('input', function () {
      if (submitted || fieldOf(el).classList.contains('has-error')) { validateField(id); }
      if (id === 'f-password' && byId('f-confirm').value) { validateField('f-confirm'); }
    });
  });

  /* Radio group: level of study */
  var levelInputs = form.querySelectorAll('input[name="level"]');
  function validateLevel() {
    var checked = form.querySelector('input[name="level"]:checked');
    var box = levelInputs.length ? fieldOf(levelInputs[0]) : null;
    if (!box) { return true; }
    if (!checked) {
      box.classList.add('has-error');
      var msg = box.querySelector('.error');
      if (msg) { msg.textContent = 'Choose your level of study.'; }
      return false;
    }
    box.classList.remove('has-error');
    box.classList.add('is-valid');
    return true;
  }
  for (var l = 0; l < levelInputs.length; l++) {
    levelInputs[l].addEventListener('change', validateLevel);
  }

  /* Terms checkbox */
  var terms = byId('f-terms');
  function validateTerms() {
    var box = fieldOf(terms);
    if (!box) { return true; }
    if (!terms.checked) {
      box.classList.add('has-error');
      var msg = box.querySelector('.error');
      if (msg) { msg.textContent = 'You need to agree before sending.'; }
      return false;
    }
    box.classList.remove('has-error');
    box.classList.add('is-valid');
    return true;
  }
  if (terms) { terms.addEventListener('change', function () { if (submitted) { validateTerms(); } }); }

  /* ---- Password strength meter --------------------------------------- */
  var meter = document.getElementById('pass-meter');
  var meterText = document.getElementById('pass-meter-text');
  function scorePassword(pass) {
    var score = 0;
    if (pass.length >= 8) { score++; }
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) { score++; }
    if (/[0-9]/.test(pass)) { score++; }
    if (/[^A-Za-z0-9]/.test(pass)) { score++; }
    return score;
  }
  if (meter) {
    var bars = meter.querySelectorAll('i');
    byId('f-password').addEventListener('input', function () {
      var score = scorePassword(this.value);
      var level = score <= 1 ? 'weak' : (score <= 2 ? 'fair' : 'strong');
      for (var b = 0; b < bars.length; b++) {
        bars[b].className = b < score ? 'on-' + level : '';
      }
      if (meterText) {
        meterText.textContent = this.value ? 'Password strength: ' + level : 'Use 8 characters or more, with letters and numbers.';
      }
    });
  }

  /* ---- Show / hide the password fields -------------------------------- */
  var toggles = form.querySelectorAll('.pass-toggle');
  for (var p = 0; p < toggles.length; p++) {
    toggles[p].addEventListener('click', function () {
      var input = byId(this.getAttribute('data-for'));
      if (!input) { return; }
      var showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      this.textContent = showing ? 'Show' : 'Hide';
      this.setAttribute('aria-pressed', String(!showing));
    });
  }

  /* ---- Submit --------------------------------------------------------- */
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    submitted = true;

    var ok = true;
    var firstBad = null;
    Object.keys(rules).forEach(function (id) {
      if (!validateField(id) && !firstBad) { firstBad = byId(id); }
      if (fieldOf(byId(id)) && fieldOf(byId(id)).classList.contains('has-error') && !firstBad) { firstBad = byId(id); }
      if (fieldOf(byId(id)) && fieldOf(byId(id)).classList.contains('has-error')) { ok = false; }
    });
    if (!validateLevel()) { ok = false; if (!firstBad) { firstBad = levelInputs[0]; } }
    if (!validateTerms()) { ok = false; if (!firstBad) { firstBad = terms; } }

    if (!ok) {
      if (firstBad) { firstBad.focus(); }
      var summary = document.getElementById('form-summary');
      if (summary) {
        summary.hidden = false;
        summary.textContent = 'Some fields still need attention. They are marked below.';
      }
      return;
    }

    showResult();
  });

  function labelFor(select) {
    var option = select.options[select.selectedIndex];
    return option ? option.textContent : '';
  }

  function showResult() {
    var list = document.getElementById('result-list');
    var level = form.querySelector('input[name="level"]:checked');
    var interests = [];
    var boxes = form.querySelectorAll('input[name="interests"]:checked');
    for (var i = 0; i < boxes.length; i++) { interests.push(boxes[i].value); }

    var rows = [
      ['Full name', value('f-name')],
      ['Email', value('f-email')],
      ['Mobile', value('f-phone')],
      ['Program', labelFor(byId('f-program'))],
      ['Level', level ? level.value === '0' ? 'New applicant' : 'Level ' + level.value : ''],
      ['Interests', interests.length ? interests.join(', ') : 'None selected'],
      ['Message', value('f-message')],
      ['Password', '••••••••  (checked, never stored)']
    ];

    list.innerHTML = '';
    rows.forEach(function (row) {
      var wrap = document.createElement('div');
      var dt = document.createElement('dt');
      var dd = document.createElement('dd');
      dt.textContent = row[0];
      dd.textContent = row[1];
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      list.appendChild(wrap);
    });

    var name = value('f-name').split(' ')[0];
    document.getElementById('result-name').textContent = name ? 'Thank you, ' + name + '.' : 'Thank you.';

    form.hidden = true;
    var summary = document.getElementById('form-summary');
    if (summary) { summary.hidden = true; }
    result.classList.add('is-shown');
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    result.focus();
  }

  /* Start another application */
  var again = document.getElementById('result-again');
  if (again) {
    again.addEventListener('click', function () {
      form.reset();
      submitted = false;
      var boxes = form.querySelectorAll('.field');
      for (var i = 0; i < boxes.length; i++) { boxes[i].classList.remove('has-error', 'is-valid'); }
      if (meter) {
        var bars = meter.querySelectorAll('i');
        for (var b = 0; b < bars.length; b++) { bars[b].className = ''; }
      }
      if (meterText) { meterText.textContent = 'Use 8 characters or more, with letters and numbers.'; }
      result.classList.remove('is-shown');
      form.hidden = false;
      byId('f-name').focus();
    });
  }
})();
