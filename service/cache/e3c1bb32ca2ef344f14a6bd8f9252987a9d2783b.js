System.register(["./index-legacy-Bf7P5a3V.js", "./DeleteMyContentItems-legacy-BAanyRO5.js", "./DeleteMyContentModal-legacy-B-Zc9a2N.js"], function(e, t) {
  "use strict";
  var s, o, a, l, n, r, c, m, i, d, k;
  return { setters: [(e2) => {
    s = e2.a, o = e2.b, a = e2.cM, l = e2.cR, n = e2.r, r = e2.T, c = e2.fm, m = e2.aH, i = e2.j;
  }, (e2) => {
    d = e2.D;
  }, (e2) => {
    k = e2.D;
  }], execute: function() {
    e("D", (e2) => {
      var _a, _b;
      const { onDeleteCancel: t2, selectedBookmarks: u } = e2, g = s(), b = o((e3) => e3.cmsTranslation), D = o((e3) => e3.allBookmarks), f = o((e3) => e3.deleteBookmarks), { bookmarks: p, adultBookmarks: x } = D || {}, { search: C } = location, j = a(C) || {}, y = l(j.is_adult), _ = y ? x : p, { data: B } = _ || {}, { success: h, error: T } = f || {}, [M, v] = n.useState(false), R = (_b = (_a = b.data) == null ? void 0 : _a.continueWatching) == null ? void 0 : _b.page, E = r(R, "lblRemovePromptDescription"), I = r(R, "lblCancel"), N = r(R, "lblDelete"), P = r(R, "lblRemovePromptYes"), F = r(R, "lblRemovePromptNo");
      n.useEffect(() => () => {
        g(c.resetDeleteBookmarksApi());
      }, []), n.useEffect(() => {
        T && H();
      }, [T]), n.useEffect(() => {
        h && w();
      }, [h]);
      const H = () => {
        g(m.setHeaderInfoMessage());
      }, O = () => {
        v(false);
      }, S = { showModal: M, onOkClick: () => {
        if (!u.length) return;
        const e3 = u.map((e4) => {
          const { id: t3, runtime_seconds: s2, program_id: o2, bookmark_type: a2, subject_id: l2 } = B[e4] || {};
          return { id: t3, runtime_seconds: s2, program_id: o2, bookmark_type: a2, subject_id: l2 };
        });
        g(c.setDeleteBookmarksLoading(true)), g(c.deleteBookmarks(e3, y)), O();
      }, onCancelClick: O, className: "myContent-delete-modal", translations: { message: E, labelOkText: P, labelCancelText: F } }, w = () => {
        t2();
      };
      return i.jsxs(i.Fragment, { children: [i.jsx(d, { className: "fadeInFlex", onCancel: w, onDelete: () => {
        u.length && v(true);
      }, deleteText: N, cancelText: I, isDeleteDisabled: !u.length }), i.jsx(k, { ...S })] });
    });
  } };
});
