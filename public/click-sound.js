// Soft "thak" sound on every click / tap anywhere on the site.
//
// - The sound is synthesised with the Web Audio API (a short wooden knock), so there is no audio file to
//   download and nothing for the CSP to block (media-src stays 'none', no new hosts).
// - Browsers only allow audio after a user gesture, so the AudioContext is created lazily on the first
//   click / tap. Until then nothing happens and the console stays clean.
// - Mouse: plays on button-down (feels instant). Touch / pen: plays on the tap (the click), so scrolling or
//   swiping stays silent. Keyboard: plays when Enter / Space activates a button or link.
// - Anything that goes wrong with audio is ignored silently. The site never depends on this file.
(function () {
  'use strict';

  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  var ctx = null;
  var master = null;
  var noise = null;
  var lastPlay = 0;
  var pressPlayed = false; // a mouse press already made its sound, so the click that follows stays silent

  function now() {
    return window.performance && performance.now ? performance.now() : Date.now();
  }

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
      if (document.hidden) return;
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
            if (ctx.state === 'running' && now() - t0 < 400) thak();
          }, function () {});
        }
      }
    } catch (e) {
      /* audio is optional */
    }
  }

  // Mouse: on button-down. Capture phase, so nothing on the page can swallow the event first.
  window.addEventListener('pointerdown', function (e) {
    pressPlayed = false;
    if (!e.isTrusted || e.pointerType !== 'mouse' || e.button !== 0) return;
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
    play();
  }, { capture: true, passive: true });
})();
