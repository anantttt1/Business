// Keeps casual visitors out of "Inspect" / "View source".
//
// Blocks the easy ways in:
//   - the right-click menu (mouse, trackpad two-finger tap / double tap, pen, the keyboard menu key), which is
//     where "Inspect" lives;
//   - the keyboard shortcuts F12, Ctrl/Cmd+Shift+I / J / C / K and Ctrl+U / Cmd+Option+U (view source).
//
// What it cannot do: stop someone who opens the browser menu -> More tools -> Developer tools, types
// view-source: in the address bar, or downloads the page with another tool. Everything a website sends to the
// browser can be read by whoever receives it, so no script can truly hide it. This is a deterrent for
// casual snooping only. Real privacy means never putting secrets in the website code (the admin secret and the
// Google Sheet secret live on the server, never in these files).
//
// Phone / tablet long-press is left alone: touch browsers have no Inspect in that menu, and blocking it would only
// break "copy text", "open link in new tab" and paste in form fields.
(function () {
  'use strict';

  function isTouch(e) {
    return e.pointerType === 'touch' ||
      !!(e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents);
  }

  window.addEventListener('contextmenu', function (e) {
    if (isTouch(e)) return;
    e.preventDefault();
  }, true);

  window.addEventListener('keydown', function (e) {
    var k = e.code;
    var ctrl = e.ctrlKey, meta = e.metaKey, alt = e.altKey, shift = e.shiftKey;
    var devtoolsKey = k === 'KeyI' || k === 'KeyJ' || k === 'KeyC' || k === 'KeyK';
    var block =
      k === 'F12' ||
      // Windows / Linux: Ctrl+Shift+I / J / C / K
      (ctrl && shift && !alt && !meta && devtoolsKey) ||
      // Windows / Linux: Ctrl+U (view source)
      (ctrl && !shift && !alt && !meta && k === 'KeyU') ||
      // Mac: Cmd+Option+I / J / C / U and Cmd+Shift+C
      (meta && alt && !ctrl && (devtoolsKey || k === 'KeyU')) ||
      (meta && shift && !alt && !ctrl && k === 'KeyC');
    if (block) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
})();
