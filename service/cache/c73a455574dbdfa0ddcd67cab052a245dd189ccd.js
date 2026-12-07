import { a as e, b as s, cM as t, cR as a, r as o, T as l, fm as n, aH as r, j as m } from "./index-Dm4QOFeS.js";
import { D as c } from "./DeleteMyContentItems-DQAqUlY0.js";
import { D as i } from "./DeleteMyContentModal-Cqxspg7y.js";
const d = (d2) => {
  var k, u;
  const { onDeleteCancel: p, selectedBookmarks: b } = d2, f = e(), D = s((e2) => e2.cmsTranslation), g = s((e2) => e2.allBookmarks), x = s((e2) => e2.deleteBookmarks), { bookmarks: C, adultBookmarks: j } = g || {}, { search: _ } = location, B = t(_) || {}, h = a(B.is_adult), T = h ? j : C, { data: v } = T || {}, { success: M, error: y } = x || {}, [R, E] = o.useState(false), I = null == (u = null == (k = D.data) ? void 0 : k.continueWatching) ? void 0 : u.page, N = l(I, "lblRemovePromptDescription"), P = l(I, "lblCancel"), F = l(I, "lblDelete"), H = l(I, "lblRemovePromptYes"), O = l(I, "lblRemovePromptNo");
  o.useEffect(() => () => {
    f(n.resetDeleteBookmarksApi());
  }, []), o.useEffect(() => {
    y && w();
  }, [y]), o.useEffect(() => {
    M && S();
  }, [M]);
  const w = () => {
    f(r.setHeaderInfoMessage());
  }, A = () => {
    E(false);
  }, L = { showModal: R, onOkClick: () => {
    if (!b.length) return;
    const e2 = b.map((e3) => {
      const { id: s2, runtime_seconds: t2, program_id: a2, bookmark_type: o2, subject_id: l2 } = v[e3] || {};
      return { id: s2, runtime_seconds: t2, program_id: a2, bookmark_type: o2, subject_id: l2 };
    });
    f(n.setDeleteBookmarksLoading(true)), f(n.deleteBookmarks(e2, h)), A();
  }, onCancelClick: A, className: "myContent-delete-modal", translations: { message: N, labelOkText: H, labelCancelText: O } }, S = () => {
    p();
  };
  return m.jsxs(m.Fragment, { children: [m.jsx(c, { className: "fadeInFlex", onCancel: S, onDelete: () => {
    b.length && E(true);
  }, deleteText: F, cancelText: P, isDeleteDisabled: !b.length }), m.jsx(i, { ...L })] });
};
export { d as D };
