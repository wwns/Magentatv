!(function() {
  var e = document, t = e.createElement("script");
  if (!("noModule" in t) && "onbeforeload" in t) {
    var n = false;
    e.addEventListener("beforeload", (function(e2) {
      if (e2.target === t) n = true;
      else if (!e2.target.hasAttribute("nomodule") || !n) return;
      e2.preventDefault();
    }), true), t.type = "module", t.src = ".", e.head.appendChild(t), t.remove();
  }
})();
