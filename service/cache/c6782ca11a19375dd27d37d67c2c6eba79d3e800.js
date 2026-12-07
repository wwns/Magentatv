System.register(["./index-legacy-Bf7P5a3V.js"], function(e, s) {
  "use strict";
  var i, t, a, c, n, r, l, m, o;
  return { setters: [(e2) => {
    i = e2.u, t = e2.a, a = e2.b, c = e2.gm, n = e2.T, r = e2.r, l = e2.bq, m = e2.j, o = e2.F;
  }], execute: function() {
    const s2 = i.p.withConfig({ componentId: "sc-c99cbf4b-0" })(["display:flex;align-items:center;padding-left:", ";min-height:24px;img{margin-right:10px;}"], (e2) => false === e2.showImage ? "34px" : "0"), g = i.span.withConfig({ componentId: "sc-c99cbf4b-1" })(["opacity:0.6;"]), d = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e86182851-E519-48F2-8CEB-3901AAD28763svg%3c/title%3e%3cdefs%3e%3cpath%20d='M20.3076923,3%20L3.69230769,3%20C3.31153846,3%203,3.31153846%203,3.69230769%20L3,20.3076923%20C3,20.6884615%203.31153846,21%203.69230769,21%20L20.3076923,21%20C20.6884615,21%2021,20.6884615%2021,20.3076923%20L21,3.69230769%20C21,3.31153846%2020.6884615,3%2020.3076923,3%20Z%20M11.5015385,6.80803846%20L12.54,6.80803846%20L12.54,8.19265385%20L11.5015385,8.19265385%20L11.5015385,6.80803846%20L11.5015385,6.80803846%20Z%20M13.7300769,16.8465%20L10.2685385,16.8465%20L10.2685385,15.8080385%20L11.4800769,15.8080385%20L11.4800769,10.6157308%20L10.2685385,10.6157308%20L10.2685385,9.57726923%20L12.5185385,9.57726923%20L12.5185385,15.8080385%20L13.7300769,15.8080385%20L13.7300769,16.8465%20Z'%20id='path-1'%3e%3c/path%3e%3c/defs%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1235.000000,%20-1292.000000)'%3e%3cg%20id='Icon-/-Chromecast-Copy-9'%20transform='translate(1235.000000,%201292.000000)'%3e%3crect%20id='Helper'%20x='0'%20y='0'%20width='24'%20height='24'%3e%3c/rect%3e%3cmask%20id='mask-2'%20fill='white'%3e%3cuse%20xlink:href='%23path-1'%3e%3c/use%3e%3c/mask%3e%3cuse%20id='Mask'%20fill='%23FFFFFF'%20xlink:href='%23path-1'%3e%3c/use%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", h = (e2) => {
      var _a;
      const i2 = t(), h2 = a((e3) => e3.cmsTranslation), { disclaimerMessage: x, showImage: p, className: f = "" } = e2, { message: u, autoDismissible: w = false, id: L, timer: v = c.ERROR_MESSAGE_DURATION } = x || {}, k = (_a = h2.data.tvCore) == null ? void 0 : _a.accessibilityCore, C = n(k, "disclaimerText");
      return r.useEffect(() => {
        if (w && L) {
          const e3 = setTimeout(() => {
            i2(l.removeDisclaimer(L)), clearTimeout(e3);
          }, v);
          return () => {
            e3 && clearTimeout(e3);
          };
        }
      }, [u]), m.jsxs(s2, { className: f, showImage: p, "aria-label": C, "aria-description": C, children: [p && m.jsx(o, { image: d, fallBackImage: d }), u && m.jsx(g, { children: u })] });
    };
    e("D", (e2) => {
      const { disclaimerMessages: s3, showImage: i2 = true, className: t2 = "" } = e2 || {};
      return m.jsx(m.Fragment, { children: s3 && s3.length > 0 && s3.map((e3, s4) => m.jsx(h, { showImage: i2 && 0 === s4, disclaimerMessage: e3, className: t2 }, s4)) });
    });
  } };
});
