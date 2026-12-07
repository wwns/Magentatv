System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, i, s, c, o, r, d, a, l;
  return { setters: [(e2) => {
    n = e2.u, i = e2.Z, s = e2.Q, c = e2.b, o = e2.T, r = e2.j, d = e2.bI, a = e2.z, l = e2.ih;
  }], execute: function() {
    const t2 = n.span.withConfig({ componentId: "sc-e1e5ee5-0" })(["margin-left:", ";color:#ebebeb;font-size:22px;display:flex;align-items:center;"], (e2) => e2.spacing ? e2.spacing : "0px"), p = n.div.withConfig({ componentId: "sc-e1e5ee5-1" })(["display:flex;cursor:pointer;width:fit-content;z-index:", ";"], i.ONE);
    e("B", ({ children: e2, beforeBack: n2, testId: i2, shouldAddSkipContentId: x }) => {
      var _a;
      const f = s(), u = c((e3) => e3.cmsTranslation), g = o((_a = u.data.tvCore) == null ? void 0 : _a.errorNetwork, "backButtonTitle");
      return r.jsxs(p, { onClick: () => {
        n2 && n2(), l(f, true);
      }, "data-testid": i2, children: [e2, r.jsx(t2, { spacing: "16px", children: r.jsx(d, { text: g, id: a(x) }) })] });
    });
  } };
});
