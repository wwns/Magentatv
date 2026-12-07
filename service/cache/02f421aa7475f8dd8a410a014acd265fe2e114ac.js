import { u as e, aL as t, j as i, F as a, aK as n, i as s, k as l, aS as o, h2 as r, T as c, aN as d, k0 as E, cc as _, R as u, cd as R, p as S, v as T, e as m, q as g, S as A, cP as I, b1 as L, f3 as C, a as N, b as h, r as O, cG as D, cL as f, P as p, D as v, _ as x, aE as w, E as G } from "./index-Dm4QOFeS.js";
import { c as H } from "./trash-CRUiSbFN.js";
import { D as b, b as B } from "./DefaultAssets-Cnzbsyl9.js";
const U = e.div.withConfig({ componentId: "sc-1520faf9-0" })([""]), Q = (e2) => {
  const { icon: n2 = t, width: s2 = "" } = e2 || {};
  return i.jsx(U, { children: i.jsx(a, { image: n2, className: "", width: s2 }) });
}, F = (e2) => {
  var t2, i2, a2;
  const n2 = s(l.CMS_CONFIGURATION), c2 = s(l.RECORDINGS_SETTINGS), { threshold: d2 = 3 } = (null == (a2 = null == (i2 = null == (t2 = null == n2 ? void 0 : n2.data) ? void 0 : t2.modules) ? void 0 : i2.recordings) ? void 0 : a2.quotaManagement) || {}, { items: E2, total_quota_time_secs: _2, consumed_quota_time_secs: u2 } = e2 || {}, R2 = E2 && E2[0], { start_time: S2, end_time: T2, is_series: m2 } = R2 || {}, g2 = 60 * d2 * 60, A2 = o(S2, T2, r), I2 = ((e3, t3) => {
    const i3 = e3 - t3;
    return i3 < 0 ? 0 : i3;
  })(_2, u2), { data: L2 } = c2 || {}, { delete_on_quota_full: C2 = true } = L2 || {};
  return { thresholdLimit: g2, contentDuration: A2, availableQuota: I2, delete_on_quota_full: C2, is_series: m2 };
}, M = (e2, t2) => e2 <= t2, j = (e2, t2, i2) => {
  const a2 = e2 ? ((e3, t3) => {
    var i3, a3;
    const { delete_on_quota_full: n2, availableQuota: o2 } = t3 || {}, r2 = s(l.CMS_TRANSLATION), _2 = null == (a3 = null == (i3 = null == r2 ? void 0 : r2.data) ? void 0 : i3.tvCore) ? void 0 : a3.recordingsDisclaimer, { deleteOnQuotaFullFalse: u2, deleteOnQuotaFullTrue: R2 } = _2 || {}, S2 = Math.ceil(H(o2)) || 1, T2 = c(u2, "cannotRecordDescription"), m2 = c(u2, "cannotRecordTitle"), g2 = c(u2, "lowQuotaDescription"), A2 = c(u2, "lowQuotaTitle"), I2 = c(R2, "lowQuotaDescription"), L2 = c(R2, "lowQuotaTitle"), C2 = c(R2, "zeroQuotaDescription"), N2 = c(R2, "zeroQuotaTitle"), { CONTENT_IS_SERIES: h2, CONTENT_DURATION_MORE_THAN_AVAILABLE_QUOTA: O2, CONTENT_DURATION_LESS_THAN_AVAILABLE_QUOTA: D2, AVAILABE_QUOTA_LESS_THAN_THRESHOLD_LIMIT: f2, AVAILABLE_QUOTA_IS_ZERO: p2 } = E || {};
    if (n2) switch (e3) {
      case f2:
        return { title: L2, description: d(I2, [S2]) };
      case p2:
        return { title: N2, description: C2 };
      default:
        return null;
    }
    else switch (e3) {
      case h2:
        return { title: A2, description: d(g2, [S2]) };
      case O2:
        return { title: m2, description: T2 };
      case D2:
        return { title: A2, description: d(g2, [S2]) };
      default:
        return null;
    }
  })(e2, i2) : {};
  return { message: a2, allowRecording: t2 };
}, k = (e2) => {
  const { items: t2, total_quota_time_secs: i2, consumed_quota_time_secs: a2 = null } = e2 || {}, s2 = t2 && t2[0];
  if (!s2 || !i2 || null === a2) return j(null, true);
  if ((null == s2 ? void 0 : s2.current_state) !== n.RECORD) return j(null, true);
  {
    const { delete_on_quota_full: t3 } = F(e2) || {};
    if (!t3) return P(e2);
    if (t3) return V(e2);
  }
}, P = (e2) => {
  const t2 = F(e2), { thresholdLimit: i2, contentDuration: a2, availableQuota: n2, is_series: s2 } = t2 || {}, l2 = M(n2, i2), o2 = ((e3, t3) => !(e3 <= t3))(a2, n2), { CONTENT_IS_SERIES: r2, CONTENT_DURATION_MORE_THAN_AVAILABLE_QUOTA: c2, CONTENT_DURATION_LESS_THAN_AVAILABLE_QUOTA: d2 } = E || {};
  return l2 ? s2 ? j(r2, true, t2) : o2 ? j(c2, false, t2) : j(d2, true, t2) : l2 ? void 0 : s2 ? j(null, true, t2) : o2 ? j(c2, false, t2) : j(null, true, t2);
}, V = (e2) => {
  const t2 = F(e2), { thresholdLimit: i2, availableQuota: a2 } = t2 || {}, n2 = M(a2, i2), { AVAILABE_QUOTA_LESS_THAN_THRESHOLD_LIMIT: s2, AVAILABLE_QUOTA_IS_ZERO: l2 } = E || {};
  return j(0 === a2 ? l2 : n2 ? s2 : null, true, t2);
}, q = { SCHEDULE_SINGLE_RECORDING_STARTED: "scheduleSingleRecordingStarted", SCHEDULE_SINGLE_RECORDING_FAILED: "scheduleSingleRecordingFailed", SCHEDULE_SINGLE_RECORDING_COMPLETED: "scheduleSingleRecordingCompleted", CANCEL_SINGLE_RECORDING_STARTED: "cancelSingleRecordingStarted", CANCEL_SINGLE_RECORDING_FAILED: "cancelSingleRecordingFailed", CANCEL_SINGLE_RECORDING_COMPLETED: "cancelSingleRecordingCompleted", SCHEDULE_SERIES_RECORDING_STARTED: "scheduleSeriesRecordingStarted", SCHEDULE_SERIES_RECORDING_FAILED: "scheduleSeriesRecordingFailed", SCHEDULE_SERIES_RECORDING_COMPLETED: "scheduleSeriesRecordingCompleted", CANCEL_SERIES_RECORDING_STARTED: "cancelSeriesRecordingStarted", CANCEL_SERIES_RECORDING_FAILED: "cancelSeriesRecordingFailed", CANCEL_SERIES_RECORDING_COMPLETED: "cancelSeriesRecordingCompleted" }, y = { FAILED: "Failed", COMPLETED: "Completed", STARTED: "Started" }, W = { SCHEDULE_SINGLE_RECORDING: "scheduleSingleRecording", CANCEL_SINGLE_RECORDING: "cancelSingleRecording", SCHEDULE_SERIES_RECORDING: "scheduleSeriesRecording", CANCEL_SERIES_RECORDING: "cancelSeriesRecording" }, z = e.div.withConfig({ componentId: "sc-30ceea68-0" })(["margin:", ";.heading{padding:", ";padding-bottom:", ";font-size:", ";font-family:", ";letter-spacing:2px;text-transform:uppercase;font-weight:700;font-feature-settings:'liga' off,'clig' off;}.slick-slide > div{width:100%;}.slick-list{margin:", ";}@media (max-width:", "px){margin:", ";.heading{padding:", ";padding-bottom:", ";font-size:", ";line-height:", ";}.slick-list{margin:", ";}}@media (max-width:", "px){margin:", ";.heading{padding:", ";padding-bottom:", ";}.slick-list{margin:", ";}}@media (max-width:", "px){.heading{font-size:", ";line-height:", ";}}"], _.WEB, u.WEB, R.HEADER_TO_TILES, S.heading, T.bold, u.WEB, m.tabletPortrait, _.TABLET, u.TABLET, R.HEADER_TO_TILES, S.subHeading, g.height24, u.TABLET, A, _.MOBILE, u.MOBILE, R.HEADER_TO_TILES, u.MOBILE, m.mobileLarge, S.paragraph, g.height20), Z = e.div.withConfig({ componentId: "sc-30ceea68-1" })(["margin-bottom:-25px;@media (max-width:", "px){margin-bottom:-50px;}"], m.tabletPortrait), K = (e2) => {
  switch ((() => {
    if (!I) return;
    const { innerWidth: e3 } = window;
    return e3 > m.tabletLandscape ? L.WEB : e3 <= m.tabletLandscape && e3 > m.mobileLarge ? L.TABLET : L.PHONE;
  })()) {
    case L.WEB:
    case L.TABLET:
      return e2.noOfRailItemsForTablet;
    case L.PHONE:
      return e2.noOfRailItemsForPhone;
    default:
      return e2.noOfRailItemsForTablet;
  }
}, J = () => i.jsx(Z, { className: "relatedContent-shimmer", children: i.jsx(C, {}) }), X = (e2) => {
  var t2;
  const { id: a2, live: n2 = false, contentScrolled: s2, clickAnalyticsEvent: l2, clickEventParams: o2 = {}, maxItems: r2 = null, isDataPrefetched: d2 = false, eventValue: E2 = "", isAdult: _2, title: u2 } = e2, R2 = N(), S2 = h((e3) => e3.cmsTranslation), T2 = h((e3) => e3.cmsConfiguration), m2 = h((e3) => e3.relatedContent), g2 = h((e3) => e3.details), { data: A2, loading: I2, error: L2, next_offset: C2 } = m2 || {}, { contentType: H2 } = g2 || {}, { rail: U2 } = T2.data.modules.home, Q2 = null == (t2 = S2.data.tvCore) ? void 0 : t2.relatedContent, F2 = c(Q2, "errorMessage"), M2 = c(Q2, "widgetTitle"), j2 = u2 || M2, k2 = K(U2), [P2, V2] = O.useState(null), q2 = { id: a2, live: n2, assetsInRow: k2, offset: 0, is_series: H2 === w.SERIES, isAdult: _2 };
  O.useEffect(() => () => {
    R2(D.resetRelatedContent());
  }, []), O.useEffect(() => {
    a2 && !d2 && y2();
  }, [a2]), O.useEffect(() => {
    L2 && V2(f(L2));
  }, [L2]);
  const y2 = () => {
    R2(D.fetchRelatedContent(q2));
  }, W2 = { sliderSettings: B, assets: (() => {
    if (A2 && A2.length) return r2 ? A2.slice(0, r2) : A2;
  })(), infiniteScroll: true, fetchMoreHandler: (e3) => {
    -1 !== C2 && A2.length <= 4 + e3 && R2(D.fetchRelatedContent({ ...q2, offset: C2 }));
  }, scrolledEvent: (e3) => {
    s2 && s2({ direction: e3, id: a2, type: G.RELATED_CONTENT, title: j2 });
  }, beforeAssetClicked: (e3, t3) => {
    l2 && l2({ clicked_item_id: e3.id, clicked_item_name: e3.name, clicked_item_position: t3 + 1, clicked_item_type: e3.show_type, clicked_show_type: e3.content_type, navigation_id: null, navigation_name: j2, navigation_type: G.RELATED_CONTENT, ...o2 });
  } };
  return i.jsxs(i.Fragment, { children: [I2 && i.jsx(J, {}), A2 && A2.length > 0 && i.jsxs(z, { children: [i.jsx(p, { text: j2, className: "heading" }), i.jsx(b, { ...W2, overflowAllowed: true, className: "asset-spacing", gridView: false, eventValue: E2 })] }), L2 && i.jsxs(z, { children: [i.jsx(p, { text: j2, className: "heading" }), i.jsx(v, { className: "screen-center", children: i.jsx(x, { message: P2 ? "".concat(P2, ": ").concat(F2) : F2, retryHandler: y2 }) })] })] });
};
export { q as R, W as a, Q as b, y as c, X as d, k as g };
