System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, a, s, o, i, l, c, r, d, x, m, p;
  return { setters: [(e2) => {
    n = e2.u, a = e2.p, s = e2.q, o = e2.b, i = e2.U, l = e2.j, c = e2.bA, r = e2.D, d = e2.B, x = e2.F, m = e2.h5, p = e2.P;
  }], execute: function() {
    const t2 = n.div.withConfig({ componentId: "sc-9287558d-0" })([".close-icon{display:flex;width:100%;justify-content:flex-end;background:none;margin-top:20px;img{width:20px;cursor:pointer;padding-top:0;margin-top:0;}button{background:none;}}.modal-content{display:flex;flex-direction:column;justify-content:center;align-items:center;p{font-size:", ";line-height:", ";margin-bottom:10px;text-align:center;}.btn{max-width:250px;width:100%;margin-top:10px;display:block;border-radius:3px;text-transform:uppercase;}}"], a.title, s.height40);
    e("D", (e2) => {
      const { showModal: n2, onOkClick: a2, onCancelClick: s2, translations: b, className: u = "" } = e2 || {}, { labelOkText: g = "", labelCancelText: h = "", message: j = "" } = b || {}, f = o((e3) => e3.cmsTranslation).data.tvCore, { closeButtonText: y } = i({ translationKey: ["closeButtonText"], tvCoreTranslations: f });
      return l.jsx(c, { close: s2, isOpen: n2, contentClass: `confirmation-popup ${u}`, children: l.jsxs(t2, { children: [l.jsx(r, { className: "close-icon", children: l.jsx(d, { buttonHandler: s2, ariaLabel: y, children: l.jsx(x, { image: m, className: "close-icon" }) }) }), l.jsxs(r, { className: "modal-content", children: [l.jsx(p, { text: j, id: "modal-heading" }), l.jsx(d, { text: g, buttonHandler: a2, className: "theme-btn btn", ariaDescribedby: "modal-heading" }), l.jsx(d, { text: h, buttonHandler: s2, className: "btn secondary-btn", ariaDescribedby: "modal-heading" })] })] }) });
    });
  } };
});
