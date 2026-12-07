System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, i, s, a, r, c, d;
  return { setters: [(e2) => {
    n = e2.u, i = e2.n, s = e2.Z, a = e2.e, r = e2.r, c = e2.j, d = e2.B;
  }], execute: function() {
    const t2 = n.div.withConfig({ componentId: "sc-6f9302c1-0" })(["display:flex;justify-content:center;align-items:center;width:100%;position:fixed;bottom:0;left:0;right:0;background:", ";padding:20px 0;z-index:", ";.btn{border-radius:3px;min-width:200px;margin-right:20px;}@media (max-width:", "px){.btn{min-width:auto;}}"], i.darkGray, s.SIX, a.mobileLarge);
    e("D", (e2) => {
      const { className: n2 = "", deleteText: i2, cancelText: s2, onCancel: a2, onDelete: l, isDeleteDisabled: o = false, updateChannelReorder: u = false } = e2, x = r.useRef(null);
      return r.useEffect(() => {
        u && x.current.focus();
      }, []), c.jsxs(t2, { className: n2, children: [c.jsx(d, { text: s2, className: "btn secondary-btn", buttonHandler: a2, ref: x }), c.jsx(d, { text: i2, className: "btn theme-btn", buttonHandler: l, ariaDisabled: o })] });
    });
  } };
});
