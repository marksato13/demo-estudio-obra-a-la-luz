// Aviso y freno de la demo. Lo añade demo.py.
(function () {
  var texto = "Demostración. Los datos son inventados y no se envía nada.";
  function decir(t) {
    var b = document.getElementById("demo-aviso");
    if (b) b.firstChild.textContent = t;
  }
  // Ningún formulario sale de la página, aunque la web tenga su propio código.
  window.addEventListener("submit", function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    decir("Demostración: el formulario funciona, pero no se envió nada.");
  }, true);
  function oculto() { try { return sessionStorage.getItem("demo-aviso") === "oculto"; } catch (e) { return false; } }
  function poner() {
    if (document.getElementById("demo-aviso") || oculto()) return;
    var b = document.createElement("div");
    b.id = "demo-aviso";
    b.setAttribute("role", "status");
    b.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:2147483647;max-width:min(420px,calc(100vw - 24px));display:flex;gap:12px;align-items:center;padding:8px 8px 8px 16px;border-radius:8px;background:#0f1c2e;color:#fff;font:14px/1.4 system-ui,sans-serif";
    var s = document.createElement("span");
    s.textContent = texto;
    var c = document.createElement("button");
    c.type = "button";
    c.textContent = "Ocultar";
    c.style.cssText = "flex:none;min-height:44px;padding:0 14px;border:1px solid #8aa0bd;border-radius:6px;background:transparent;color:#fff;font:inherit;cursor:pointer";
    c.onclick = function () { b.style.display = "none"; try { sessionStorage.setItem("demo-aviso", "oculto"); } catch (e) {} };
    b.append(s, c);
    document.body.append(b);
  }
  if (document.readyState === "complete") poner();
  else window.addEventListener("load", poner);
})();
