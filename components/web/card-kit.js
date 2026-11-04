// Shared mount helper for the web component cards. Finds the compiled namespace and renders.
(function () {
  function findNS(need) {
    var keys = Object.keys(window);
    for (var i = 0; i < keys.length; i++) {
      var v;
      try { v = window[keys[i]]; } catch (e) { continue; }
      if (!v || typeof v !== 'object') continue;
      var ok = true;
      for (var j = 0; j < need.length; j++) { try { if (typeof v[need[j]] !== 'function') { ok = false; break; } } catch (e) { ok = false; break; } }
      if (ok) return v;
    }
    return null;
  }
  window.mountCard = function (need, render) {
    var tries = 0;
    (function go() {
      var NS = window.React && window.ReactDOM ? findNS(need) : null;
      if (!NS) {
        if (++tries < 120) return setTimeout(go, 50);
        document.getElementById('root').textContent = 'Component bundle not built yet.';
        return;
      }
      ReactDOM.createRoot(document.getElementById('root')).render(render(React.createElement, NS));
    })();
  };
})();
