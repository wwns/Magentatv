System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, o, r, a, i, c, s, x, d, p, g, u, l, h;
  return { setters: [(e2) => {
    n = e2.u, o = e2.n, r = e2.p, a = e2.e, i = e2.Q, c = e2.b, s = e2.T, x = e2.j, d = e2.hU, p = e2.hV, g = e2.am, u = e2.P, l = e2.f$, h = e2.B;
  }], execute: function() {
    const t2 = n.div.withConfig({ componentId: "sc-f4a79632-0" })(["background-color:", ";height:100%;display:flex;justify-content:center;align-items:center;flex-direction:column;p{font-size:40px;text-align:center;padding:15px;margin:20px 0px;}button{color:", ";background-color:", ";text-transform:uppercase;border-radius:3px;height:48px;width:240px;font-size:", ";cursor:pointer;@media (max-width:", "px){height:40px;}@media (max-width:", "px){height:40px;}&:hover{background-color:", ";}}"], o.black, o.white, o.magenta, r.subHeading, a.tabletPortrait, a.mobileLarge, o.hoverMagenta);
    e("Component", () => {
      var _a;
      const e2 = i(), n2 = c((e3) => e3.cmsTranslation), o2 = (_a = n2.data.tvCore) == null ? void 0 : _a.core, r2 = { pageNotFound: s(o2, "pageNotFound"), backHomeWeb: s(o2, "backHomeWeb") }, { pageNotFound: a2, backHomeWeb: m } = r2, b = { text: m, buttonHandler: () => {
        e2(g.HOME);
      } };
      return x.jsxs(x.Fragment, { children: [x.jsx(d, {}), x.jsxs(t2, { children: [x.jsx(p, { linkUrl: g.HOME }), x.jsx(u, { text: `${l.NOT_FOUND}. ${a2}` }), x.jsx(h, { ...b })] })] });
    });
  } };
});
