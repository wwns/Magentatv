System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var a, i, n, s, o, r, d, h, c, p, l, x, g, m, b, u, w;
  return { setters: [(e2) => {
    a = e2.u, i = e2.n, n = e2.e, s = e2.p, o = e2.q, r = e2.j, d = e2.hU, h = e2.hV, c = e2.B, p = e2.F, l = e2.h5, x = e2.bB, g = e2.w, m = e2.D, b = e2.y, u = e2.x, w = e2.P;
  }], execute: function() {
    const t2 = a.div.withConfig({ componentId: "sc-12328859-0" })(["position:fixed;top:0;height:100px;padding:32px 0 0 76px;background:linear-gradient(0deg,rgba(75,77,82,0) 0%,#262626 100%);width:100%;.logo{justify-content:flex-start;}.popup-close{position:absolute;top:40px;right:40px;background:none;}"]), j = a.section.withConfig({ componentId: "sc-12328859-1" })(["background-color:", ";height:100%;display:flex;justify-content:center;align-items:center;.container{text-align:center;width:55%;margin:20px;@media (max-width:", "px){width:75%;}@media (max-width:", "px){width:100%;}.heading{padding:12px;}.graphical-warning{height:36px;width:36px;}.paragraph-heading{font-size:", ";text-shadow:0 2px 7px 0 rgba(23,24,26,0.76);}.paragraph-sub{padding:12px 0 25px;opacity:0.6;font-size:", ";line-height:", ";width:100%;text-align:left;}.btn{max-width:352px;width:100%;}}"], i.backgroundColor, n.tabletPortrait, n.mobileLarge, s.FORTY, s.heading, o.height28), f = a.hr.withConfig({ componentId: "sc-12328859-2" })(["opacity:0.1;margin-block-start:10px;margin-block-end:10px;width:100%;"]);
    e("T", (e2) => {
      const { title: a2, description: i2, buttonText: n2, onclose: s2, purchaseClickHandler: o2, showLogo: y = true, showMagentaBar: N = true } = e2 || {};
      return r.jsxs(r.Fragment, { children: [N && r.jsx(d, {}), r.jsxs(t2, { children: [y && r.jsx(h, { className: "logo" }), r.jsx(c, { className: "popup-close", buttonHandler: s2, children: r.jsx(p, { image: l }) })] }), r.jsx(j, { role: g.ROLE_REGION, "aria-labelledby": x, children: r.jsxs(m, { className: "container", children: [r.jsx(b, { level: "h2", className: "heading", id: x, children: r.jsx(u, { text: a2, className: "paragraph-heading" }) }), r.jsx(f, {}), i2 && r.jsx(w, { className: "paragraph-sub", text: i2 }), r.jsx(c, { text: n2, buttonHandler: o2, className: "btn theme-btn" })] }) })] });
    });
  } };
});
