System.register(["./index-legacy-Bf7P5a3V.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js"], function(e, t) {
  "use strict";
  var i, s, l, n, a, d, o, c, r, g, h, p, x, m, b, u, w, f, C, j, v;
  return { setters: [(e2) => {
    i = e2.u, s = e2.e, l = e2.p, n = e2.q, a = e2.a, d = e2.b, o = e2.T, c = e2.r, r = e2.gA, g = e2.j, h = e2.F, p = e2.P, x = e2.gy, m = e2.c5, b = e2.D, u = e2.y, w = e2.ho;
  }, (e2) => {
    f = e2.B;
  }, (e2) => {
    C = e2.a, j = e2.E, v = e2.S;
  }], execute: function() {
    const t2 = e("G", i.section.withConfig({ componentId: "sc-ebd8dd4d-1" })(["height:132px;@media (max-width:", "px){height:128px;}@media (max-width:", "px){height:104px;}"], s.tabletPortrait, s.mobileLarge)), S = e("T", i.section.withConfig({ componentId: "sc-ebd8dd4d-2" })(["display:flex;flex-direction:column;position:relative;.sub-page-title{font-size:", ";line-height:", ";cursor:default;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:400;@media (max-width:", "px){font-size:", ";line-height:", ";}@media (max-width:", "px){font-size:", ";line-height:", ";}}.rightContentBlock{display:flex;justify-content:space-between;align-items:center;padding-top:36px;}.edit-wrapper,.edit-subpage{margin:0;}.action-btns{display:flex;align-items:center;.btn{padding:10px 20px;@media (max-width:", "px){padding:10px;border-radius:63px;}}}"], l.FIFTY_SIX, n.SIXTY_TWO, s.tabletLandscape, l.FORTY, n.FORTY_FOUR, s.mobileLarge, l.largeTitle, n.THIRTY, s.mobileLarge)), y = i.div.withConfig({ componentId: "sc-9ab86c79-0" })(["button{&[aria-disabled='true']{pointer-events:none;opacity:0.5;}}margin-right:20px;"]), B = ({ disabled: e2 }) => {
      var _a, _b;
      const t3 = a(), i2 = d((e3) => e3.sortingModal), s2 = d((e3) => e3.cmsTranslation), { currentPage: l2, selectedSortingMethod: n2 } = i2 || {}, m2 = o((_b = (_a = s2.data) == null ? void 0 : _a.myRecording) == null ? void 0 : _b.sorting, "title"), [b2, u2] = c.useState(false);
      return c.useEffect(() => {
        const e3 = (n2 == null ? void 0 : n2[l2]) || null;
        u2(e3 && e3 !== r.MOST_RECENT);
      }, [n2]), g.jsx(y, { children: g.jsxs(C, { buttonHandler: () => {
        e2 || t3(x.toggleSortingModal());
      }, ariaDisabled: !!e2, className: "btn secondary-btn", children: [g.jsx(h, { image: b2 ? "data:image/svg+xml,%3csvg%20width='20'%20height='22'%20viewBox='0%200%2020%2022'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.25%205.75L5.5%200.5L10.75%205.75H7V19.25C7%2020.0784%206.32843%2020.75%205.5%2020.75C4.67157%2020.75%204%2020.0784%204%2019.25V5.75H0.25ZM16%202.75V16.25H19.75L14.5%2021.5L9.25%2016.25H13V2.75C13%201.92157%2013.6716%201.25%2014.5%201.25C15.3284%201.25%2016%201.92157%2016%202.75Z'%20fill='%2352BAF2'/%3e%3c/svg%3e" : "data:image/svg+xml,%3csvg%20width='20'%20height='22'%20viewBox='0%200%2020%2022'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.25%205.75L5.5%200.5L10.75%205.75H7V19.25C7%2020.0784%206.32843%2020.75%205.5%2020.75C4.67157%2020.75%204%2020.0784%204%2019.25V5.75H0.25ZM16%202.75V16.25H19.75L14.5%2021.5L9.25%2016.25H13V2.75C13%201.92157%2013.6716%201.25%2014.5%201.25C15.3284%201.25%2016%201.92157%2016%202.75Z'%20fill='%23FCFCFC'/%3e%3c/svg%3e" }), g.jsx(p, { text: m2 })] }) });
    };
    e("S", ({ title: e2 = "", beforeBack: i2, enableEditMode: s2 = false, setEditButtonVisibility: l2, isEditBtnVisible: n2, itemsLength: a2, onSelectAllClick: d2, isSelectAllChecked: o2, showBackButton: c2 = true, titleClassName: r2 = "", isSortingApplicable: p2 = false, isSortingDisabled: x2 = false, translations: C2, shouldAddSkipContentId: y2 }) => {
      const { selectAll: k = "" } = C2 || {};
      return g.jsxs(g.Fragment, { children: [g.jsx(t2, {}), g.jsxs(S, { children: [c2 && g.jsx(f, { beforeBack: i2, testId: "subPageBackButton", shouldAddSkipContentId: y2, children: g.jsx(h, { image: m }) }), g.jsxs(b, { className: "rightContentBlock", testId: "subPageHeader", children: [!!e2 && g.jsx(u, { level: "h1", className: w(r2, "sub-page-title"), text: e2 }), g.jsxs(b, { className: "action-btns", children: [p2 && !!a2 && g.jsx(B, { disabled: x2 }), s2 && !!a2 && g.jsxs(g.Fragment, { children: [n2 && g.jsx(j, { className: "edit-subpage btn secondary-btn", editWrapperClassName: "edit-wrapper", clickHandler: () => l2(false) }), !n2 && g.jsx(v, { className: "edit-btn", onSelectAllClick: d2, selectAllText: k, isSelectAllChecked: o2 })] })] })] })] })] });
    });
  } };
});
