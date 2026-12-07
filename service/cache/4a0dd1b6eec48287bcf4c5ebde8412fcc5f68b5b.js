import { u as e, a as s, b as a, gm as i, T as t, r as c, bq as l, j as r, F as n } from "./index-Dm4QOFeS.js";
const o = e.p.withConfig({ componentId: "sc-c99cbf4b-0" })(["display:flex;align-items:center;padding-left:", ";min-height:24px;img{margin-right:10px;}"], (e2) => false === e2.showImage ? "34px" : "0"), m = e.span.withConfig({ componentId: "sc-c99cbf4b-1" })(["opacity:0.6;"]), g = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e86182851-E519-48F2-8CEB-3901AAD28763svg%3c/title%3e%3cdefs%3e%3cpath%20d='M20.3076923,3%20L3.69230769,3%20C3.31153846,3%203,3.31153846%203,3.69230769%20L3,20.3076923%20C3,20.6884615%203.31153846,21%203.69230769,21%20L20.3076923,21%20C20.6884615,21%2021,20.6884615%2021,20.3076923%20L21,3.69230769%20C21,3.31153846%2020.6884615,3%2020.3076923,3%20Z%20M11.5015385,6.80803846%20L12.54,6.80803846%20L12.54,8.19265385%20L11.5015385,8.19265385%20L11.5015385,6.80803846%20L11.5015385,6.80803846%20Z%20M13.7300769,16.8465%20L10.2685385,16.8465%20L10.2685385,15.8080385%20L11.4800769,15.8080385%20L11.4800769,10.6157308%20L10.2685385,10.6157308%20L10.2685385,9.57726923%20L12.5185385,9.57726923%20L12.5185385,15.8080385%20L13.7300769,15.8080385%20L13.7300769,16.8465%20Z'%20id='path-1'%3e%3c/path%3e%3c/defs%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1235.000000,%20-1292.000000)'%3e%3cg%20id='Icon-/-Chromecast-Copy-9'%20transform='translate(1235.000000,%201292.000000)'%3e%3crect%20id='Helper'%20x='0'%20y='0'%20width='24'%20height='24'%3e%3c/rect%3e%3cmask%20id='mask-2'%20fill='white'%3e%3cuse%20xlink:href='%23path-1'%3e%3c/use%3e%3c/mask%3e%3cuse%20id='Mask'%20fill='%23FFFFFF'%20xlink:href='%23path-1'%3e%3c/use%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", d = (e2) => {
  var d2;
  const h2 = s(), p = a((e3) => e3.cmsTranslation), { disclaimerMessage: x, showImage: f, className: w = "" } = e2, { message: L, autoDismissible: u = false, id: v, timer: k = i.ERROR_MESSAGE_DURATION } = x || {}, C = null == (d2 = p.data.tvCore) ? void 0 : d2.accessibilityCore, I = t(C, "disclaimerText");
  return c.useEffect(() => {
    if (u && v) {
      const e3 = setTimeout(() => {
        h2(l.removeDisclaimer(v)), clearTimeout(e3);
      }, k);
      return () => {
        e3 && clearTimeout(e3);
      };
    }
  }, [L]), r.jsxs(o, { className: w, showImage: f, "aria-label": I, "aria-description": I, children: [f && r.jsx(n, { image: g, fallBackImage: g }), L && r.jsx(m, { children: L })] });
}, h = (e2) => {
  const { disclaimerMessages: s2, showImage: a2 = true, className: i2 = "" } = e2 || {};
  return r.jsx(r.Fragment, { children: s2 && s2.length > 0 && s2.map((e3, s3) => r.jsx(d, { showImage: a2 && 0 === s3, disclaimerMessage: e3, className: i2 }, s3)) });
};
export { h as D };
