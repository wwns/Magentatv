System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var i, n, l, s, c, a, r, o, g, d, h;
  return { setters: [(e2) => {
    i = e2.u, n = e2.q, l = e2.e, s = e2.B, c = e2.b, a = e2.T, r = e2.j, o = e2.F, g = e2.P, d = e2.r, h = e2.eA;
  }], execute: function() {
    const t2 = i.div.withConfig({ componentId: "sc-e0c8d6a2-0" })(["display:flex;justify-content:flex-end;height:41px;"]), x = e("a", i(s).withConfig({ componentId: "sc-ff42069c-0" })(["display:flex;align-items:center;img{margin-right:10px;height:21px;}p{line-height:", ";}@media (max-width:", "px){img{margin-right:0;}p{display:none;}}"], n.paragraph, l.mobileLarge)), p = (e("E", (e2) => {
      var _a;
      const { className: i2, clickHandler: n2, editWrapperClassName: l2 } = e2, s2 = c((e3) => e3.cmsTranslation), d2 = a((_a = s2.data.tvCore) == null ? void 0 : _a.core, "edit");
      return r.jsx(t2, { className: l2, children: r.jsxs(x, { className: i2, buttonHandler: n2, children: [r.jsx(o, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e40718FC3-BD4E-405B-917E-68331CC83C35@1x%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-987.000000,%20-1853.000000)'%3e%3cg%20id='Icon-/-Add'%20transform='translate(987.000000,%201853.000000)'%3e%3cpolygon%20id='Path'%20points='0%200%2024.000375%200%2024.000375%2024%200%2024'%3e%3c/polygon%3e%3cpath%20d='M23.164125,4.203%20L19.976625,1.0155%20C19.676625,0.7155%2019.189125,0.7155%2018.926625,1.0155%20L3.926625,16.0155%20L8.164125,20.253%20L23.164125,5.253%20C23.464125,4.953%2023.464125,4.4655%2023.164125,4.203%20Z%20M2.802,17.1405%20L7.0395,21.378%20L1.7805,23.2065%20C1.704,23.23725%201.623,23.253%201.541625,23.253%20C1.460625,23.253%201.37925,23.23725%201.30275,23.2065%20C1.226625,23.175375%201.155,23.128875%201.093125,23.067%20C1.030875,23.005125%200.984375,22.9335%200.95325,22.856625%20C0.9225,22.7805%200.907125,22.699125%200.907125,22.61775%20C0.907125,22.53675%200.9225,22.455375%200.95325,22.37925%20L2.802,17.1405%20Z'%20id='Shape'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" }), r.jsx(g, { text: d2 })] }) });
    }), i.div.withConfig({ componentId: "sc-8aff8e37-0" })(["display:flex;align-items:center;cursor:pointer;justify-content:flex-end;height:41px;img{margin-right:10px;}p{line-height:", ";}"], n.paragraph));
    e("S", (e2) => {
      const { className: t3, onSelectAllClick: i2, selectAllText: n2 = "", isSelectAllChecked: l2 = false } = e2, s2 = d.useRef(null);
      return d.useEffect(() => {
        var _a, _b;
        (_b = (_a = s2.current) == null ? void 0 : _a.querySelector("label")) == null ? void 0 : _b.focus();
      }, []), r.jsx(p, { className: t3, ref: s2, children: r.jsx(h, { text: n2, onCheckboxClick: ({ event: e3 }) => {
        i2({ event: e3 });
      }, checked: l2, alignLabelLeft: true, id: "selectAll", value: "selectAll" }) });
    });
  } };
});
