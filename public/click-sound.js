// Soft "thak" sound when someone clicks / taps something clickable (buttons, links, cards, switches ...),
// plus a small sound on/off button at the left side of the page.
//
// - The sound is synthesised with the Web Audio API (a short wooden knock), so there is no audio file to
//   download and nothing for the CSP to block (media-src stays 'none', no new hosts).
// - Browsers only allow audio after a user gesture, so the AudioContext is created lazily on the first
//   click / tap. Until then nothing happens and the console stays clean.
// - Only clickable things make the sound: links, buttons, form controls, ARIA buttons/tabs/switches and
//   anything the site styles with cursor:pointer. Clicking plain text or empty space stays silent, and so do
//   disabled controls.
// - Mouse: plays on button-down (feels instant). Touch / pen: plays on the tap (the click), so scrolling or
//   swiping stays silent. Keyboard: plays when Enter / Space activates a button or link.
// - The on/off choice is remembered in localStorage (per browser). Everything audio related fails silently.
//   The site never depends on this file.
(function () {
  'use strict';

  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return; // no Web Audio: no sound, and no pointless button either

  var KEY = 'ap-click-sound';
  var ctx = null;
  var master = null;
  var noise = null;
  var lastPlay = 0;
  var pressPlayed = false; // a mouse press already made its sound, so the click that follows stays silent
  var enabled = true;
  var toggle = null;

  try { enabled = window.localStorage.getItem(KEY) !== 'off'; } catch (e) { /* storage blocked: stay on */ }

  function now() {
    return window.performance && performance.now ? performance.now() : Date.now();
  }

  // ---------- what counts as "clickable" ----------
  var CLICKABLE = [
    'a[href]', 'area[href]', 'button', 'summary', 'select', 'label', '[data-enquiry]',
    '[role="button"]', '[role="link"]', '[role="tab"]', '[role="menuitem"]', '[role="switch"]',
    '[role="checkbox"]', '[role="radio"]', '[role="option"]',
    'input[type="button"]', 'input[type="submit"]', 'input[type="reset"]', 'input[type="image"]',
    'input[type="checkbox"]', 'input[type="radio"]', 'input[type="file"]', 'input[type="range"]',
    'input[type="color"]'
  ].join(',');

  function isDisabled(el) {
    try {
      return el.matches(':disabled') || el.getAttribute('aria-disabled') === 'true';
    } catch (e) {
      return false;
    }
  }

  function isClickable(el) {
    if (!el || el.nodeType !== 1) return false;
    var hit = el.closest(CLICKABLE);
    if (hit) return !isDisabled(hit);
    // Cards and other custom controls that are made clickable with JavaScript: the site gives them a hand cursor.
    try {
      return window.getComputedStyle(el).cursor === 'pointer';
    } catch (e) {
      return false;
    }
  }

  function inToggle(el) {
    return !!(toggle && el && el.nodeType === 1 && toggle.contains(el));
  }

  // ---------- the sound ----------
  function setup() {
    if (ctx) return true;
    try {
      ctx = new AC({ latencyHint: 'interactive' });
    } catch (e) {
      try { ctx = new AC(); } catch (e2) { ctx = null; return false; }
    }
    try {
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);

      // 25 ms of noise: the sharp "tick" at the start of the knock.
      var len = Math.max(1, Math.floor(ctx.sampleRate * 0.025));
      noise = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = noise.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch (e3) {
      ctx = null;
      return false;
    }
    return true;
  }

  function thak() {
    var t = ctx.currentTime;
    var jitter = 0.97 + Math.random() * 0.06; // tiny pitch change so repeated clicks do not sound robotic

    // Body: a sine that drops quickly in pitch, like knocking on a wooden table.
    var osc = ctx.createOscillator();
    var body = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340 * jitter, t);
    osc.frequency.exponentialRampToValueAtTime(115 * jitter, t + 0.075);
    body.gain.setValueAtTime(0.0001, t);
    body.gain.linearRampToValueAtTime(0.85, t + 0.003);
    body.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    osc.connect(body);
    body.connect(master);
    osc.start(t);
    osc.stop(t + 0.12);
    osc.onended = function () {
      try { osc.disconnect(); body.disconnect(); } catch (e) {}
    };

    // Tick: band-passed noise burst for the "t" of "thak".
    var src = ctx.createBufferSource();
    var band = ctx.createBiquadFilter();
    var tick = ctx.createGain();
    src.buffer = noise;
    band.type = 'bandpass';
    band.frequency.value = 2100 * jitter;
    band.Q.value = 0.9;
    tick.gain.setValueAtTime(0.5, t);
    tick.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
    src.connect(band);
    band.connect(tick);
    tick.connect(master);
    src.start(t);
    src.onended = function () {
      try { src.disconnect(); band.disconnect(); tick.disconnect(); } catch (e) {}
    };
  }

  function play() {
    try {
      if (!enabled || document.hidden) return;
      var t0 = now();
      if (t0 - lastPlay < 35) return; // never stack two sounds on one gesture
      if (!setup()) return;
      lastPlay = t0;
      if (ctx.state === 'running') {
        thak();
      } else if (ctx.resume) {
        // First gesture: the context starts suspended. Play once it is unlocked, but only if that happens
        // right away, so a late unlock never makes a sound out of the blue.
        var p = ctx.resume();
        if (p && p.then) {
          p.then(function () {
            if (enabled && ctx.state === 'running' && now() - t0 < 400) thak();
          }, function () {});
        }
      }
    } catch (e) {
      /* audio is optional */
    }
  }

  // ---------- listening for clicks ----------
  // Mouse: on button-down. Capture phase, so nothing on the page can swallow the event first.
  window.addEventListener('pointerdown', function (e) {
    pressPlayed = false;
    if (!e.isTrusted || e.pointerType !== 'mouse' || e.button !== 0) return;
    if (inToggle(e.target) || !isClickable(e.target)) return;
    pressPlayed = true;
    play();
  }, { capture: true, passive: true });

  // Touch, pen and keyboard: on the click. A scroll or swipe never produces a click, so it stays silent.
  window.addEventListener('click', function (e) {
    if (!e.isTrusted) return; // scripted el.click() calls are not user clicks
    var keyboard = e.detail === 0; // Enter / Space on a focused button or link
    if (pressPlayed && !keyboard) {
      pressPlayed = false; // this click belongs to a mouse press that already played
      return;
    }
    pressPlayed = false;
    if (inToggle(e.target) || !isClickable(e.target)) return;
    play();
  }, { capture: true, passive: true });

  // ---------- the on / off button ----------
  function sync() {
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    toggle.title = enabled ? 'Click sound: on (tap to turn off)' : 'Click sound: off (tap to turn on)';
  }

  function mount() {
    if (toggle || !document.body) return;
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'cs-toggle';
    toggle.setAttribute('aria-label', 'Click sound');
    toggle.innerHTML =
      '<svg class="cs-on" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>' +
      '<svg class="cs-off" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m16 9.5 5 5"/><path d="m21 9.5-5 5"/></svg>';
    sync();
    toggle.addEventListener('click', function () {
      enabled = !enabled;
      try { window.localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch (e) { /* not saved, still works */ }
      sync();
      if (enabled) play(); // little confirmation knock when turning it back on; turning off is silent
    });
    document.body.appendChild(toggle);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
