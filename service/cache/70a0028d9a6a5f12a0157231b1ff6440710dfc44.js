import { u as e, n as t, Z as n, e as a, r as s, j as i, B as r } from "./index-Dm4QOFeS.js";
const d = e.div.withConfig({ componentId: "sc-6f9302c1-0" })(["display:flex;justify-content:center;align-items:center;width:100%;position:fixed;bottom:0;left:0;right:0;background:", ";padding:20px 0;z-index:", ";.btn{border-radius:3px;min-width:200px;margin-right:20px;}@media (max-width:", "px){.btn{min-width:auto;}}"], t.darkGray, n.SIX, a.mobileLarge), o = (e2) => {
  const { className: t2 = "", deleteText: n2, cancelText: a2, onCancel: o2, onDelete: l, isDeleteDisabled: c = false, updateChannelReorder: x = false } = e2, m = s.useRef(null);
  return s.useEffect(() => {
    x && m.current.focus();
  }, []), i.jsxs(d, { className: t2, children: [i.jsx(r, { text: a2, className: "btn secondary-btn", buttonHandler: o2, ref: m }), i.jsx(r, { text: n2, className: "btn theme-btn", buttonHandler: l, ariaDisabled: c })] });
};
export { o as D };
