import { u as e, n as a, p as t, e as o, Q as n, b as r, T as s, j as i, hU as c, hV as x, am as d, P as p, f$ as l, B as g } from "./index-Dm4QOFeS.js";
const h = e.div.withConfig({ componentId: "sc-f4a79632-0" })(["background-color:", ";height:100%;display:flex;justify-content:center;align-items:center;flex-direction:column;p{font-size:40px;text-align:center;padding:15px;margin:20px 0px;}button{color:", ";background-color:", ";text-transform:uppercase;border-radius:3px;height:48px;width:240px;font-size:", ";cursor:pointer;@media (max-width:", "px){height:40px;}@media (max-width:", "px){height:40px;}&:hover{background-color:", ";}}"], a.black, a.white, a.magenta, t.subHeading, o.tabletPortrait, o.mobileLarge, a.hoverMagenta), m = () => {
  var e2;
  const a2 = n(), t2 = null == (e2 = r((e3) => e3.cmsTranslation).data.tvCore) ? void 0 : e2.core, o2 = { pageNotFound: s(t2, "pageNotFound"), backHomeWeb: s(t2, "backHomeWeb") }, { pageNotFound: m2, backHomeWeb: b } = o2, u = { text: b, buttonHandler: () => {
    a2(d.HOME);
  } };
  return i.jsxs(i.Fragment, { children: [i.jsx(c, {}), i.jsxs(h, { children: [i.jsx(x, { linkUrl: d.HOME }), i.jsx(p, { text: "".concat(l.NOT_FOUND, ". ").concat(m2) }), i.jsx(g, { ...u })] })] });
};
export { m as Component };
