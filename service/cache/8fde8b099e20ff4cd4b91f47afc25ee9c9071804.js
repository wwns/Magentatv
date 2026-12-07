System.register(["./index-legacy-Bf7P5a3V.js", "./NotFound-legacy-CEQUR2uj.js"], function(e, t) {
  "use strict";
  var n, i, o, r, s, a, d, l, c, p, h, x, u, g, m, j, f, b, w, y, C, S, k, N, I, v, _, A, T, O, z, M, R;
  return { setters: [(e2) => {
    n = e2.ii, i = e2.ij, o = e2.u, r = e2.q, s = e2.p, a = e2.v, d = e2.n, l = e2.Z, c = e2.r, p = e2.j, h = e2.F, x = e2.h5, u = e2.fA, g = e2.D, m = e2.P, j = e2.cq, f = e2.cx, b = e2.i2, w = e2.B, y = e2.a, C = e2.ab, S = e2.ik, k = e2.b, N = e2.k, I = e2.fc, v = e2.hv, _ = e2.il, A = e2.fg, T = e2.aQ, O = e2.im, z = e2.a_, M = e2.a$;
  }, (e2) => {
    R = e2.Component;
  }], execute: function() {
    const t2 = (e2) => ({ type: n.SET_CMS_CONFIGURATION_ASYNC, payload: e2 }), E = (e2) => ({ type: i.SET_CMS_TRANSLATION_ASYNC, payload: e2 }), F = o.button.withConfig({ componentId: "sc-37042307-1" })(["background:rgba(255,255,255,0.25);margin-right:20px;padding:16px;font-family:", ";border-radius:3px;transition:opacity 300ms ease-out;cursor:pointer;min-width:200px;font-size:", ";line-height:", ";"], a.medium, s.subHeading, r.height16), H = o.button.withConfig({ componentId: "sc-37042307-2" })(["background:", ";padding:16px;font-family:", ";border-radius:3px;transition:opacity 300ms ease-out;cursor:pointer;min-width:200px;font-size:", ";line-height:", ";"], d.magenta, a.medium, s.subHeading, r.height16), U = o.div.withConfig({ componentId: "sc-37042307-3" })(["display:flex;justify-content:center;align-items:center;width:100%;position:fixed;bottom:0;left:0;right:0;background:", ";padding:20px 0;z-index:6;"], d.darkGray), P = o.div.withConfig({ componentId: "sc-37042307-4" })(["width:250px;border-right:1px #858585 solid;margin:0;max-height:100vh;position:sticky;top:0;"]), G = o.div.withConfig({ componentId: "sc-37042307-5" })(["display:flex;width:100%;padding:100px 0;line-height:", ";font-size:", ";height:89vh;overflow-y:scroll;"], r.height28, s.heading), L = o.section.withConfig({ componentId: "sc-37042307-6" })(["border:none;margin-right:0;border-radius:3px;padding:15px 8px;font-family:", ";cursor:pointer;background-color:", ";"], a.regular, (e2) => e2.active ? "#5e5e5e" : ""), D = o.div.withConfig({ componentId: "sc-37042307-7" })(["width:100%;"]), $ = o.table.withConfig({ componentId: "sc-37042307-8" })(["border-collapse:collapse;border:1px solid ", ";width:100%;margin:auto;"], d.white), Y = o.tbody.withConfig({ componentId: "sc-37042307-9" })([""]), q = o.tr.withConfig({ componentId: "sc-37042307-10" })(["border:1px solid ", ";padding:8px;"], d.white), B = o.td.withConfig({ componentId: "sc-37042307-11" })(["font-weight:bold;border:1px solid ", ";width:180px;padding:10px;"], d.white), J = o.td.withConfig({ componentId: "sc-37042307-12" })([""]), K = o.td.withConfig({ componentId: "sc-37042307-13" })(["width:5%;border:1px solid ", ";"], d.white), V = o.button.withConfig({ componentId: "sc-37042307-14" })(["color:", ";border:none;margin:2px;"], d.black), W = o.input.withConfig({ componentId: "sc-37042307-15" })(["height:34px;width:100%;border:1px solid ", ";background-color:", ";color:", ";border-radius:4px;"], d.magenta, d.white, d.black), X = o.div.withConfig({ componentId: "sc-37042307-16" })(["display:flex;"]), Q = o.span.withConfig({ componentId: "sc-37042307-17" })(["font-size:", ";width:8%;display:flex;border:1px solid #747171;justify-content:center;align-items:center;"], s.subHeading), Z = o.div.withConfig({ componentId: "sc-37042307-18" })(["display:flex;flex-direction:column;width:100%;"]), ee = o.select.withConfig({ componentId: "sc-37042307-19" })(["height:34px;width:100%;border:1px solid ", ";background-color:", ";color:", ";border-radius:4px;"], d.magenta, d.white, d.black), te = o.div.withConfig({ componentId: "sc-37042307-21" })(["width:100%;margin:0 auto;z-index:", ";position:absolute;transform:translate(-50%,-50%);text-align:center;top:50%;left:50%;max-width:600px;background-color:", ";border:1px solid white;border-radius:4px;box-shadow:0 4px 8px 0 rgba(0,0,0,0.5);.close{position:absolute;right:20px;margin-top:20px;cursor:pointer;}form{display:flex;flex-direction:column;justify-content:center;width:80%;margin:50px auto 40px;}.form-input{border:none;outline:none;width:100%;height:36px;font-size:", ";line-height:", ";filter:none;margin:0;background-color:", ";margin-bottom:16px;color:", ";border-radius:4px;&::placeholder{color:rgba(255,255,255,0.6);}}.submit{justify-content:center;}.theme-btn{padding:8px;position:relative;background:", ";padding:16px;font-family:", ";border-radius:3px;transition:opacity 300ms ease-out;cursor:pointer;min-width:200px;font-size:", ";line-height:", ";width:50%;}.dropdown-text-wrapper{display:flex;}.dropup-content{text-align:left;}.types{display:flex;width:100%;border:none;outline:none;width:100%;height:36px;font-size:", ";line-height:", ";filter:none;background-color:", ";margin-bottom:16px;color:", ";border-radius:4px;text-align:justify;max-width:180px;position:relative;}.arrow{position:absolute;left:160px;top:17px;}.dropdown-label{font-size:", ";padding-top:6px;}.selected-dropdown-text{font-size:", ";padding:6px 0 0 6px;}.dropdown{ul{height:auto;max-height:200px;overflow:auto;}li{padding:15px 27.5px;font-size:", ";line-height:", ";font-family:", ";cursor:pointer;transition:background 300ms ease-out;&:hover{background:", ";}}}"], l.FOUR, d.black, s.heading, r.TWENTY_SIX, d.darkGray, d.white, d.magenta, a.medium, s.subHeading, r.height16, s.heading, r.TWENTY_SIX, d.darkGray, d.white, s.heading, s.heading, s.subHeading, r.paragraph, a.medium, d.dropdownHover), ne = (e2) => {
      const { jsonObject: t3 } = e2, [n2, i2] = c.useState(Array.isArray(e2.jsonObject) ? [...e2.jsonObject] : { ...e2.jsonObject }), o2 = (e3, t4, n3) => {
        let i3 = e3.target.value;
        n3 && (i3 = Number(i3), isNaN(i3) && (i3 = 0)), r2(t4, i3);
      }, r2 = (e3, o3) => {
        t3[e3] = o3, Array.isArray(n2) ? (n2[e3] = o3, i2([...n2])) : i2({ ...n2, [e3]: o3 });
      }, s2 = (e3, o3) => {
        Array.isArray(n2) ? (t3.splice(o3, 1), i2([...t3])) : "object" == typeof n2 && (t3[e3].splice(o3, 1), i2({ ...t3 }));
      };
      return Object.entries(n2).map(([t4, i3]) => {
        const a2 = e2.path ? `${e2.path}.${t4}` : t4;
        return "object" == typeof i3 ? Array.isArray(i3) ? 0 === i3.length ? null : "object" == typeof i3[0] ? p.jsx($, { children: p.jsx(Y, { children: p.jsxs(q, { children: [p.jsx(B, { title: a2, children: t4 }), p.jsx(J, { children: i3.map((e3, n3) => (void 0 === e3.__key__ && (e3.__key__ = n3), p.jsxs(X, { children: [p.jsxs(Q, { children: ["Index no: ", n3] }), p.jsx(Z, { children: p.jsx(ne, { jsonObject: e3, path: a2 }, e3.__key__) }), p.jsx(V, { onClick: () => s2(t4, n3), children: "Delete" })] }, n3))) })] }) }) }, t4) : p.jsx($, { children: p.jsx(Y, { children: p.jsxs(q, { children: [p.jsx(B, { title: a2, children: t4 }), p.jsx(J, { children: p.jsx(Z, { children: p.jsx(ne, { jsonObject: i3, path: a2 }, t4) }) })] }) }) }, t4) : p.jsx($, { children: p.jsx(Y, { children: p.jsxs(q, { children: [p.jsx(B, { title: a2, children: t4 }), p.jsx(J, { children: p.jsx(ne, { jsonObject: i3, path: a2 }, t4) })] }) }) }, t4) : "boolean" == typeof i3 ? p.jsx($, { children: p.jsx(Y, { children: p.jsxs(q, { children: [p.jsx(B, { children: t4 }), p.jsx(J, { children: p.jsxs(ee, { onChange: (e3) => ((e4, t5) => {
          r2(t5, "true" === e4.target.value);
        })(e3, t4), value: n2[t4], title: a2, children: [p.jsx("option", { value: "true", children: "True" }), p.jsx("option", { value: "false", children: "False" })] }) })] }) }) }, t4) : Array.isArray(n2) ? p.jsx($, { children: p.jsx(Y, { children: p.jsxs(q, { children: [p.jsx(B, { title: a2, children: t4 }), p.jsx(J, { children: p.jsx(W, { type: "text", value: i3 + "", title: a2, onChange: (e3) => o2(e3, t4, "number" == typeof i3) }, t4) }), p.jsx(K, { children: p.jsx(V, { onClick: () => s2(t4, parseInt(t4)), children: "Delete" }) })] }) }) }, t4) : p.jsx($, { children: p.jsx(Y, { children: "__key__" !== t4 && p.jsxs(q, { children: [p.jsxs(B, { title: a2, children: [t4, " "] }), p.jsx(J, { children: p.jsx(W, { type: "text", value: i3 + "", title: a2, onChange: (e3) => o2(e3, t4, "number" == typeof i3) }, t4) })] }) }) }, t4);
      });
    }, ie = "CMS Configuration", oe = "CMS Translation", re = "Path of key", se = "Value", ae = "SUBMIT", de = "Add a key", le = "RESET", ce = " Configuration", pe = "Translation", he = "A new key has been added", xe = "keyAdded", ue = (e2) => {
      const [t3, n2] = c.useState(false), { closePopup: i2, onKeySubmit: o2 } = e2, [r2, s2] = c.useState({ keyPath: "", value: "", type: ie }), a2 = ({ event: e3 }) => {
        e3.preventDefault();
        const { target: { value: t4, name: n3 } = {} } = e3, i3 = t4;
        s2({ ...r2, [n3]: i3 });
      }, d2 = { data: [{ title: ie, id: ie }, { title: oe, id: oe }], onItemClick: (e3) => {
        s2({ ...r2, type: e3.title }), n2(false);
      }, dropDownClassName: "dropdown dropup-content", isVisible: t3 };
      return p.jsxs(te, { children: [p.jsx(h, { image: x, imageHandler: () => i2(false), className: "close" }), p.jsxs(u, { autoComplete: "off", children: [p.jsx(g, { className: "dropdown-text-wrapper", children: p.jsxs(g, { className: "types", clickHandler: () => {
        n2(!t3);
      }, children: [p.jsx(m, { text: r2.type, className: "selected-dropdown-text" }), p.jsx(h, { image: j, className: "arrow" })] }) }), p.jsx(f, { ...d2 }), p.jsx(b, { className: "form-input", name: "keyPath", inputType: "text", placeholder: re, value: r2.keyPath, onChangeHandler: a2 }), p.jsx(b, { className: "form-input", name: "value", inputType: "text", placeholder: se, value: r2.value, onChangeHandler: a2 }), p.jsx(g, { className: "submit", children: p.jsx(w, { text: ae, buttonHandler: () => o2(r2), className: "theme-btn" }) })] })] });
    };
    e("Component", () => {
      const e2 = y(), n2 = C(), { search: i2 } = n2 || {}, [o2] = c.useState(S(i2)), r2 = k((e3) => e3.cmsConfiguration), s2 = k((e3) => e3.cmsTranslation), [a2, d2] = c.useState(r2.data), [l2, h2] = c.useState(true), [x2, u2] = c.useState(N.CMS_CONFIGURATION), [g2, m2] = c.useState(false), [j2, f2] = c.useState(false), b2 = c.useRef(null);
      c.useEffect(() => {
        I(xe) && (Y2(he, M.SUCCESS), v(xe));
      }, []), c.useEffect(() => {
        j2 && $2();
      }, [j2]);
      const w2 = (e3, t3, n3, i3) => {
        let o3 = e3;
        for (let s3 = n3; s3 < t3.length - 1; s3++) {
          const e4 = t3[s3];
          void 0 === o3[e4] && (o3[e4] = {}), o3 = o3[e4];
        }
        const r3 = t3[t3.length - 1];
        o3.hasOwnProperty(r3) || (o3[r3] = ((e4) => "true" === e4.toLowerCase() || "false" === e4.toLowerCase() ? "true" === e4.toLowerCase() : isNaN(e4) ? e4 : Number(e4))(i3));
      }, $2 = () => {
        let n3 = I(_);
        n3 = n3 && JSON.parse(n3);
        const i3 = n3 || {};
        l2 ? (j2 || Y2(`${ie} updated`, M.SUCCESS), e2(t2(a2)), i3.cmsConfiguration = { data: a2 }) : (j2 || Y2(`${oe} updated`, M.SUCCESS), e2(E(a2)), i3.cmsTranslation = { data: a2 }), A(_, JSON.stringify(i3));
      }, Y2 = (e3, t3) => {
        const n3 = { message: p.jsx(z, { title: e3, toastType: t3 }) };
        b2.current = T(b2.current, n3);
      };
      return p.jsxs(p.Fragment, { children: [o2 && O && p.jsxs(p.Fragment, { children: [p.jsxs(G, { children: [p.jsxs(P, { children: [p.jsx(L, { active: x2 === N.CMS_CONFIGURATION, onClick: () => {
        d2(r2.data), h2(true), u2(N.CMS_CONFIGURATION);
      }, children: ce }), p.jsx(L, { active: x2 === N.CMS_TRANSLATION, onClick: () => {
        d2(s2.data), h2(false), u2(N.CMS_TRANSLATION);
      }, children: pe }), p.jsx(L, { onClick: () => {
        m2(true);
      }, children: de })] }), p.jsxs(D, { children: [l2 && p.jsx(ne, { jsonObject: r2.data }), !l2 && p.jsx(ne, { jsonObject: s2.data })] })] }), p.jsxs(U, { children: [p.jsx(F, { onClick: () => {
        v(_), window.location.reload();
      }, children: le }), p.jsx(H, { onClick: $2, children: ae })] }), g2 && p.jsx(ue, { closePopup: m2, onKeySubmit: (e3) => {
        m2(false), A(xe, true);
        const { keyPath: t3, value: n3, type: i3 } = e3, o3 = t3.split(".");
        if (i3 === ie) {
          const e4 = r2.data;
          w2(e4, o3, 0, n3), d2({ ...e4 }), u2(N.CMS_CONFIGURATION), h2(true);
        } else {
          const e4 = s2.data;
          w2(e4, o3, 0, n3), d2({ ...e4 }), u2(N.CMS_TRANSLATION), h2(false);
        }
        f2(true), window.location.reload();
      } })] }), (!o2 || !O) && p.jsx(R, {})] });
    });
  } };
});
