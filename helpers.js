'use strict';
const $ = (id) => document.getElementById(id);
function message(text) {
  $('error').textContent = text;
}
function download(blob, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
if (location.search === '?test') {
  let passed = 0;
  window.equal = (actual, expected) => {
    if (JSON.stringify(actual) !== JSON.stringify(expected))
      throw Error('Expected ' + JSON.stringify(expected) + ' but got ' + JSON.stringify(actual));
    passed++;
  };
  window.fails = (fn) => {
    try {
      fn();
    } catch (e) {
      passed++;
      return;
    }
    throw Error('Expected rejection');
  };
  window.addEventListener('error', (e) => message('FAIL ' + e.message));
  window.addEventListener('load', () => {
    const script = document.createElement('script');
    script.src = 'tests.js';
    script.onload = () => {
      if (!$('error').textContent && passed) message('PASS ' + passed);
    };
    document.body.append(script);
  });
}
