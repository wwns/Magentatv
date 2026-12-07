import { u as e, q as t, e as l, B as i, b as s, T as a, j as n, F as c, P as r, r as o, eA as d } from "./index-Dm4QOFeS.js";
const g = e.div.withConfig({ componentId: "sc-e0c8d6a2-0" })(["display:flex;justify-content:flex-end;height:41px;"]), h = e(i).withConfig({ componentId: "sc-ff42069c-0" })(["display:flex;align-items:center;img{margin-right:10px;height:21px;}p{line-height:", ";}@media (max-width:", "px){img{margin-right:0;}p{display:none;}}"], t.paragraph, l.mobileLarge), p = (e2) => {
  var t2;
  const { className: l2, clickHandler: i2, editWrapperClassName: o2 } = e2, d2 = s((e3) => e3.cmsTranslation), p2 = a(null == (t2 = d2.data.tvCore) ? void 0 : t2.core, "edit");
  return n.jsx(g, { className: o2, children: n.jsxs(h, { className: l2, buttonHandler: i2, children: [n.jsx(c, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e40718FC3-BD4E-405B-917E-68331CC83C35@1x%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-987.000000,%20-1853.000000)'%3e%3cg%20id='Icon-/-Add'%20transform='translate(987.000000,%201853.000000)'%3e%3cpolygon%20id='Path'%20points='0%200%2024.000375%200%2024.000375%2024%200%2024'%3e%3c/polygon%3e%3cpath%20d='M23.164125,4.203%20L19.976625,1.0155%20C19.676625,0.7155%2019.189125,0.7155%2018.926625,1.0155%20L3.926625,16.0155%20L8.164125,20.253%20L23.164125,5.253%20C23.464125,4.953%2023.464125,4.4655%2023.164125,4.203%20Z%20M2.802,17.1405%20L7.0395,21.378%20L1.7805,23.2065%20C1.704,23.23725%201.623,23.253%201.541625,23.253%20C1.460625,23.253%201.37925,23.23725%201.30275,23.2065%20C1.226625,23.175375%201.155,23.128875%201.093125,23.067%20C1.030875,23.005125%200.984375,22.9335%200.95325,22.856625%20C0.9225,22.7805%200.907125,22.699125%200.907125,22.61775%20C0.907125,22.53675%200.9225,22.455375%200.95325,22.37925%20L2.802,17.1405%20Z'%20id='Shape'%20fill='%23FFFFFF'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" }), n.jsx(r, { text: p2 })] }) });
}, x = e.div.withConfig({ componentId: "sc-8aff8e37-0" })(["display:flex;align-items:center;cursor:pointer;justify-content:flex-end;height:41px;img{margin-right:10px;}p{line-height:", ";}"], t.paragraph), m = (e2) => {
  const { className: t2, onSelectAllClick: l2, selectAllText: i2 = "", isSelectAllChecked: s2 = false } = e2, a2 = o.useRef(null);
  o.useEffect(() => {
    var e3, t3;
    null == (t3 = null == (e3 = a2.current) ? void 0 : e3.querySelector("label")) || t3.focus();
  }, []);
  return n.jsx(x, { className: t2, ref: a2, children: n.jsx(d, { text: i2, onCheckboxClick: ({ event: e3 }) => {
    l2({ event: e3 });
  }, checked: s2, alignLabelLeft: true, id: "selectAll", value: "selectAll" }) });
};
export { p as E, m as S, h as a };
