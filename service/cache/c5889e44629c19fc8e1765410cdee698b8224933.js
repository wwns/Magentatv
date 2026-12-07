System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var s, n, c, o;
  return { setters: [(e2) => {
    s = e2.u, n = e2.b, c = e2.T, o = e2.j;
  }], execute: function() {
    const t2 = s.p.withConfig({ componentId: "sc-d60fd74b-0" })(["font-size:30px;"]);
    e("N", (e2) => {
      var _a;
      const { className: s2, noDataText: r = "" } = e2, a = n((e3) => e3.cmsTranslation), i = (_a = a.data.tvCore) == null ? void 0 : _a.core, u = c(i, "emptyResponse"), d = r || u;
      return o.jsx(t2, { className: s2, children: d });
    });
  } };
});
