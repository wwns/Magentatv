import { ii as e, ij as t, u as n, q as i, p as o, v as s, n as a, Z as r, r as d, j as l, F as c, h5 as p, fA as h, D as x, P as u, cq as g, cx as m, i2 as j, B as f, a as b, ab as w, ik as y, b as C, k as S, fc as k, hv as N, il as I, fg as v, aQ as _, im as A, a_ as T, a$ as O } from "./index-Dm4QOFeS.js";
import { Component as z } from "./NotFound-B_MXHbmN.js";
const M = (t2) => ({ type: e.SET_CMS_CONFIGURATION_ASYNC, payload: t2 }), R = (e2) => ({ type: t.SET_CMS_TRANSLATION_ASYNC, payload: e2 }), E = n.button.withConfig({ componentId: "sc-37042307-1" })(["background:rgba(255,255,255,0.25);margin-right:20px;padding:16px;font-family:", ";border-radius:3px;transition:opacity 300ms ease-out;cursor:pointer;min-width:200px;font-size:", ";line-height:", ";"], s.medium, o.subHeading, i.height16), F = n.button.withConfig({ componentId: "sc-37042307-2" })(["background:", ";padding:16px;font-family:", ";border-radius:3px;transition:opacity 300ms ease-out;cursor:pointer;min-width:200px;font-size:", ";line-height:", ";"], a.magenta, s.medium, o.subHeading, i.height16), H = n.div.withConfig({ componentId: "sc-37042307-3" })(["display:flex;justify-content:center;align-items:center;width:100%;position:fixed;bottom:0;left:0;right:0;background:", ";padding:20px 0;z-index:6;"], a.darkGray), U = n.div.withConfig({ componentId: "sc-37042307-4" })(["width:250px;border-right:1px #858585 solid;margin:0;max-height:100vh;position:sticky;top:0;"]), P = n.div.withConfig({ componentId: "sc-37042307-5" })(["display:flex;width:100%;padding:100px 0;line-height:", ";font-size:", ";height:89vh;overflow-y:scroll;"], i.height28, o.heading), G = n.section.withConfig({ componentId: "sc-37042307-6" })(["border:none;margin-right:0;border-radius:3px;padding:15px 8px;font-family:", ";cursor:pointer;background-color:", ";"], s.regular, (e2) => e2.active ? "#5e5e5e" : ""), L = n.div.withConfig({ componentId: "sc-37042307-7" })(["width:100%;"]), D = n.table.withConfig({ componentId: "sc-37042307-8" })(["border-collapse:collapse;border:1px solid ", ";width:100%;margin:auto;"], a.white), Y = n.tbody.withConfig({ componentId: "sc-37042307-9" })([""]), q = n.tr.withConfig({ componentId: "sc-37042307-10" })(["border:1px solid ", ";padding:8px;"], a.white), B = n.td.withConfig({ componentId: "sc-37042307-11" })(["font-weight:bold;border:1px solid ", ";width:180px;padding:10px;"], a.white), J = n.td.withConfig({ componentId: "sc-37042307-12" })([""]), K = n.td.withConfig({ componentId: "sc-37042307-13" })(["width:5%;border:1px solid ", ";"], a.white), V = n.button.withConfig({ componentId: "sc-37042307-14" })(["color:", ";border:none;margin:2px;"], a.black), W = n.input.withConfig({ componentId: "sc-37042307-15" })(["height:34px;width:100%;border:1px solid ", ";background-color:", ";color:", ";border-radius:4px;"], a.magenta, a.white, a.black), X = n.div.withConfig({ componentId: "sc-37042307-16" })(["display:flex;"]), Q = n.span.withConfig({ componentId: "sc-37042307-17" })(["font-size:", ";width:8%;display:flex;border:1px solid #747171;justify-content:center;align-items:center;"], o.subHeading), Z = n.div.withConfig({ componentId: "sc-37042307-18" })(["display:flex;flex-direction:column;width:100%;"]), $ = n.select.withConfig({ componentId: "sc-37042307-19" })(["height:34px;width:100%;border:1px solid ", ";background-color:", ";color:", ";border-radius:4px;"], a.magenta, a.white, a.black), ee = n.div.withConfig({ componentId: "sc-37042307-21" })(["width:100%;margin:0 auto;z-index:", ";position:absolute;transform:translate(-50%,-50%);text-align:center;top:50%;left:50%;max-width:600px;background-color:", ";border:1px solid white;border-radius:4px;box-shadow:0 4px 8px 0 rgba(0,0,0,0.5);.close{position:absolute;right:20px;margin-top:20px;cursor:pointer;}form{display:flex;flex-direction:column;justify-content:center;width:80%;margin:50px auto 40px;}.form-input{border:none;outline:none;width:100%;height:36px;font-size:", ";line-height:", ";filter:none;margin:0;background-color:", ";margin-bottom:16px;color:", ";border-radius:4px;&::placeholder{color:rgba(255,255,255,0.6);}}.submit{justify-content:center;}.theme-btn{padding:8px;position:relative;background:", ";padding:16px;font-family:", ";border-radius:3px;transition:opacity 300ms ease-out;cursor:pointer;min-width:200px;font-size:", ";line-height:", ";width:50%;}.dropdown-text-wrapper{display:flex;}.dropup-content{text-align:left;}.types{display:flex;width:100%;border:none;outline:none;width:100%;height:36px;font-size:", ";line-height:", ";filter:none;background-color:", ";margin-bottom:16px;color:", ";border-radius:4px;text-align:justify;max-width:180px;position:relative;}.arrow{position:absolute;left:160px;top:17px;}.dropdown-label{font-size:", ";padding-top:6px;}.selected-dropdown-text{font-size:", ";padding:6px 0 0 6px;}.dropdown{ul{height:auto;max-height:200px;overflow:auto;}li{padding:15px 27.5px;font-size:", ";line-height:", ";font-family:", ";cursor:pointer;transition:background 300ms ease-out;&:hover{background:", ";}}}"], r.FOUR, a.black, o.heading, i.TWENTY_SIX, a.darkGray, a.white, a.magenta, s.medium, o.subHeading, i.height16, o.heading, i.TWENTY_SIX, a.darkGray, a.white, o.heading, o.heading, o.subHeading, i.paragraph, s.medium, a.dropdownHover), te = (e2) => {
  const { jsonObject: t2 } = e2, [n2, i2] = d.useState(Array.isArray(e2.jsonObject) ? [...e2.jsonObject] : { ...e2.jsonObject }), o2 = (e3, t3, n3) => {
    let i3 = e3.target.value;
    n3 && (i3 = Number(i3), isNaN(i3) && (i3 = 0)), s2(t3, i3);
  }, s2 = (e3, o3) => {
    t2[e3] = o3, Array.isArray(n2) ? (n2[e3] = o3, i2([...n2])) : i2({ ...n2, [e3]: o3 });
  }, a2 = (e3, o3) => {
    Array.isArray(n2) ? (t2.splice(o3, 1), i2([...t2])) : "object" == typeof n2 && (t2[e3].splice(o3, 1), i2({ ...t2 }));
  };
  return Object.entries(n2).map(([t3, i3]) => {
    const r2 = e2.path ? "".concat(e2.path, ".").concat(t3) : t3;
    return "object" == typeof i3 ? Array.isArray(i3) ? 0 === i3.length ? null : "object" == typeof i3[0] ? l.jsx(D, { children: l.jsx(Y, { children: l.jsxs(q, { children: [l.jsx(B, { title: r2, children: t3 }), l.jsx(J, { children: i3.map((e3, n3) => (void 0 === e3.__key__ && (e3.__key__ = n3), l.jsxs(X, { children: [l.jsxs(Q, { children: ["Index no: ", n3] }), l.jsx(Z, { children: l.jsx(te, { jsonObject: e3, path: r2 }, e3.__key__) }), l.jsx(V, { onClick: () => a2(t3, n3), children: "Delete" })] }, n3))) })] }) }) }, t3) : l.jsx(D, { children: l.jsx(Y, { children: l.jsxs(q, { children: [l.jsx(B, { title: r2, children: t3 }), l.jsx(J, { children: l.jsx(Z, { children: l.jsx(te, { jsonObject: i3, path: r2 }, t3) }) })] }) }) }, t3) : l.jsx(D, { children: l.jsx(Y, { children: l.jsxs(q, { children: [l.jsx(B, { title: r2, children: t3 }), l.jsx(J, { children: l.jsx(te, { jsonObject: i3, path: r2 }, t3) })] }) }) }, t3) : "boolean" == typeof i3 ? l.jsx(D, { children: l.jsx(Y, { children: l.jsxs(q, { children: [l.jsx(B, { children: t3 }), l.jsx(J, { children: l.jsxs($, { onChange: (e3) => ((e4, t4) => {
      s2(t4, "true" === e4.target.value);
    })(e3, t3), value: n2[t3], title: r2, children: [l.jsx("option", { value: "true", children: "True" }), l.jsx("option", { value: "false", children: "False" })] }) })] }) }) }, t3) : Array.isArray(n2) ? l.jsx(D, { children: l.jsx(Y, { children: l.jsxs(q, { children: [l.jsx(B, { title: r2, children: t3 }), l.jsx(J, { children: l.jsx(W, { type: "text", value: i3 + "", title: r2, onChange: (e3) => o2(e3, t3, "number" == typeof i3) }, t3) }), l.jsx(K, { children: l.jsx(V, { onClick: () => a2(t3, parseInt(t3)), children: "Delete" }) })] }) }) }, t3) : l.jsx(D, { children: l.jsx(Y, { children: "__key__" !== t3 && l.jsxs(q, { children: [l.jsxs(B, { title: r2, children: [t3, " "] }), l.jsx(J, { children: l.jsx(W, { type: "text", value: i3 + "", title: r2, onChange: (e3) => o2(e3, t3, "number" == typeof i3) }, t3) })] }) }) }, t3);
  });
}, ne = "CMS Configuration", ie = "CMS Translation", oe = "Path of key", se = "Value", ae = "SUBMIT", re = "Add a key", de = "RESET", le = " Configuration", ce = "Translation", pe = "A new key has been added", he = "keyAdded", xe = (e2) => {
  const [t2, n2] = d.useState(false), { closePopup: i2, onKeySubmit: o2 } = e2, [s2, a2] = d.useState({ keyPath: "", value: "", type: ne }), r2 = ({ event: e3 }) => {
    e3.preventDefault();
    const { target: { value: t3, name: n3 } = {} } = e3, i3 = t3;
    a2({ ...s2, [n3]: i3 });
  }, b2 = { data: [{ title: ne, id: ne }, { title: ie, id: ie }], onItemClick: (e3) => {
    a2({ ...s2, type: e3.title }), n2(false);
  }, dropDownClassName: "dropdown dropup-content", isVisible: t2 };
  return l.jsxs(ee, { children: [l.jsx(c, { image: p, imageHandler: () => i2(false), className: "close" }), l.jsxs(h, { autoComplete: "off", children: [l.jsx(x, { className: "dropdown-text-wrapper", children: l.jsxs(x, { className: "types", clickHandler: () => {
    n2(!t2);
  }, children: [l.jsx(u, { text: s2.type, className: "selected-dropdown-text" }), l.jsx(c, { image: g, className: "arrow" })] }) }), l.jsx(m, { ...b2 }), l.jsx(j, { className: "form-input", name: "keyPath", inputType: "text", placeholder: oe, value: s2.keyPath, onChangeHandler: r2 }), l.jsx(j, { className: "form-input", name: "value", inputType: "text", placeholder: se, value: s2.value, onChangeHandler: r2 }), l.jsx(x, { className: "submit", children: l.jsx(f, { text: ae, buttonHandler: () => o2(s2), className: "theme-btn" }) })] })] });
}, ue = () => {
  const e2 = b(), t2 = w(), { search: n2 } = t2 || {}, [i2] = d.useState(y(n2)), o2 = C((e3) => e3.cmsConfiguration), s2 = C((e3) => e3.cmsTranslation), [a2, r2] = d.useState(o2.data), [c2, p2] = d.useState(true), [h2, x2] = d.useState(S.CMS_CONFIGURATION), [u2, g2] = d.useState(false), [m2, j2] = d.useState(false), f2 = d.useRef(null);
  d.useEffect(() => {
    k(he) && (q2(pe, O.SUCCESS), N(he));
  }, []), d.useEffect(() => {
    m2 && Y2();
  }, [m2]);
  const D2 = (e3, t3, n3, i3) => {
    let o3 = e3;
    for (let a3 = n3; a3 < t3.length - 1; a3++) {
      const e4 = t3[a3];
      void 0 === o3[e4] && (o3[e4] = {}), o3 = o3[e4];
    }
    const s3 = t3[t3.length - 1];
    o3.hasOwnProperty(s3) || (o3[s3] = ((e4) => "true" === e4.toLowerCase() || "false" === e4.toLowerCase() ? "true" === e4.toLowerCase() : isNaN(e4) ? e4 : Number(e4))(i3));
  }, Y2 = () => {
    let t3 = k(I);
    t3 = t3 && JSON.parse(t3);
    const n3 = t3 || {};
    c2 ? (m2 || q2("".concat(ne, " updated"), O.SUCCESS), e2(M(a2)), n3.cmsConfiguration = { data: a2 }) : (m2 || q2("".concat(ie, " updated"), O.SUCCESS), e2(R(a2)), n3.cmsTranslation = { data: a2 }), v(I, JSON.stringify(n3));
  }, q2 = (e3, t3) => {
    const n3 = { message: l.jsx(T, { title: e3, toastType: t3 }) };
    f2.current = _(f2.current, n3);
  };
  return l.jsxs(l.Fragment, { children: [i2 && A && l.jsxs(l.Fragment, { children: [l.jsxs(P, { children: [l.jsxs(U, { children: [l.jsx(G, { active: h2 === S.CMS_CONFIGURATION, onClick: () => {
    r2(o2.data), p2(true), x2(S.CMS_CONFIGURATION);
  }, children: le }), l.jsx(G, { active: h2 === S.CMS_TRANSLATION, onClick: () => {
    r2(s2.data), p2(false), x2(S.CMS_TRANSLATION);
  }, children: ce }), l.jsx(G, { onClick: () => {
    g2(true);
  }, children: re })] }), l.jsxs(L, { children: [c2 && l.jsx(te, { jsonObject: o2.data }), !c2 && l.jsx(te, { jsonObject: s2.data })] })] }), l.jsxs(H, { children: [l.jsx(E, { onClick: () => {
    N(I), window.location.reload();
  }, children: de }), l.jsx(F, { onClick: Y2, children: ae })] }), u2 && l.jsx(xe, { closePopup: g2, onKeySubmit: (e3) => {
    g2(false), v(he, true);
    const { keyPath: t3, value: n3, type: i3 } = e3, a3 = t3.split(".");
    if (i3 === ne) {
      const e4 = o2.data;
      D2(e4, a3, 0, n3), r2({ ...e4 }), x2(S.CMS_CONFIGURATION), p2(true);
    } else {
      const e4 = s2.data;
      D2(e4, a3, 0, n3), r2({ ...e4 }), x2(S.CMS_TRANSLATION), p2(false);
    }
    j2(true), window.location.reload();
  } })] }), (!i2 || !A) && l.jsx(z, {})] });
};
export { ue as Component };
