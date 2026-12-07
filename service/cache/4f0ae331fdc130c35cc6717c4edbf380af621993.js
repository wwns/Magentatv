import { u as e, Z as t, Q as s, b as n, T as i, j as a, bI as o, z as r, ih as d } from "./index-Dm4QOFeS.js";
const c = e.span.withConfig({ componentId: "sc-e1e5ee5-0" })(["margin-left:", ";color:#ebebeb;font-size:22px;display:flex;align-items:center;"], (e2) => e2.spacing ? e2.spacing : "0px"), l = e.div.withConfig({ componentId: "sc-e1e5ee5-1" })(["display:flex;cursor:pointer;width:fit-content;z-index:", ";"], t.ONE), p = ({ children: e2, beforeBack: t2, testId: p2, shouldAddSkipContentId: x }) => {
  var f;
  const h = s(), b = n((e3) => e3.cmsTranslation), g = i(null == (f = b.data.tvCore) ? void 0 : f.errorNetwork, "backButtonTitle");
  return a.jsxs(l, { onClick: () => {
    t2 && t2(), d(h, true);
  }, "data-testid": p2, children: [e2, a.jsx(c, { spacing: "16px", children: a.jsx(o, { text: g, id: r(x) }) })] });
};
export { p as B };
