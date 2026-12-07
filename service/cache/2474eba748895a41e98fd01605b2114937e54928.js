System.register(["./index-legacy-Bf7P5a3V.js", "./trash-legacy-C972oy6j.js", "./DefaultAssets-legacy-ZdKvkbBx.js"], function(e, t) {
  "use strict";
  var i, n, a, l, s, r, o, c, d, E, _, u, R, S, g, T, m, A, I, L, C, N, h, O, D, f, p, x, w, G, H, b, v, B, U, Q;
  return { setters: [(e2) => {
    i = e2.u, n = e2.aL, a = e2.j, l = e2.F, s = e2.aK, r = e2.i, o = e2.k, c = e2.aS, d = e2.h2, E = e2.T, _ = e2.aN, u = e2.k0, R = e2.cc, S = e2.R, g = e2.cd, T = e2.p, m = e2.v, A = e2.e, I = e2.q, L = e2.S, C = e2.cP, N = e2.b1, h = e2.f3, O = e2.a, D = e2.b, f = e2.r, p = e2.cG, x = e2.cL, w = e2.P, G = e2.D, H = e2._, b = e2.aE, v = e2.E;
  }, (e2) => {
    B = e2.c;
  }, (e2) => {
    U = e2.D, Q = e2.b;
  }], execute: function() {
    const t2 = i.div.withConfig({ componentId: "sc-1520faf9-0" })([""]), F = (e("b", (e2) => {
      const { icon: i2 = n, width: s2 = "" } = e2 || {};
      return a.jsx(t2, { children: a.jsx(l, { image: i2, className: "", width: s2 }) });
    }), (e2) => {
      var _a, _b, _c;
      const t3 = r(o.CMS_CONFIGURATION), i2 = r(o.RECORDINGS_SETTINGS), { threshold: n2 = 3 } = ((_c = (_b = (_a = t3 == null ? void 0 : t3.data) == null ? void 0 : _a.modules) == null ? void 0 : _b.recordings) == null ? void 0 : _c.quotaManagement) || {}, { items: a2, total_quota_time_secs: l2, consumed_quota_time_secs: s2 } = e2 || {}, E2 = a2 && a2[0], { start_time: _2, end_time: u2, is_series: R2 } = E2 || {}, S2 = 60 * n2 * 60, g2 = c(_2, u2, d), T2 = ((e3, t4) => {
        const i3 = e3 - t4;
        return i3 < 0 ? 0 : i3;
      })(l2, s2), { data: m2 } = i2 || {}, { delete_on_quota_full: A2 = true } = m2 || {};
      return { thresholdLimit: S2, contentDuration: g2, availableQuota: T2, delete_on_quota_full: A2, is_series: R2 };
    }), M = (e2, t3) => e2 <= t3, j = (e2, t3, i2) => {
      const n2 = e2 ? ((e3, t4) => {
        var _a, _b;
        const { delete_on_quota_full: i3, availableQuota: n3 } = t4 || {}, a2 = r(o.CMS_TRANSLATION), l2 = (_b = (_a = a2 == null ? void 0 : a2.data) == null ? void 0 : _a.tvCore) == null ? void 0 : _b.recordingsDisclaimer, { deleteOnQuotaFullFalse: s2, deleteOnQuotaFullTrue: c2 } = l2 || {}, d2 = Math.ceil(B(n3)) || 1, R2 = E(s2, "cannotRecordDescription"), S2 = E(s2, "cannotRecordTitle"), g2 = E(s2, "lowQuotaDescription"), T2 = E(s2, "lowQuotaTitle"), m2 = E(c2, "lowQuotaDescription"), A2 = E(c2, "lowQuotaTitle"), I2 = E(c2, "zeroQuotaDescription"), L2 = E(c2, "zeroQuotaTitle"), { CONTENT_IS_SERIES: C2, CONTENT_DURATION_MORE_THAN_AVAILABLE_QUOTA: N2, CONTENT_DURATION_LESS_THAN_AVAILABLE_QUOTA: h2, AVAILABE_QUOTA_LESS_THAN_THRESHOLD_LIMIT: O2, AVAILABLE_QUOTA_IS_ZERO: D2 } = u || {};
        if (i3) switch (e3) {
          case O2:
            return { title: A2, description: _(m2, [d2]) };
          case D2:
            return { title: L2, description: I2 };
          default:
            return null;
        }
        else switch (e3) {
          case C2:
            return { title: T2, description: _(g2, [d2]) };
          case N2:
            return { title: S2, description: R2 };
          case h2:
            return { title: T2, description: _(g2, [d2]) };
          default:
            return null;
        }
      })(e2, i2) : {};
      return { message: n2, allowRecording: t3 };
    }, k = (e("g", (e2) => {
      const { items: t3, total_quota_time_secs: i2, consumed_quota_time_secs: n2 = null } = e2 || {}, a2 = t3 && t3[0];
      if (!a2 || !i2 || null === n2) return j(null, true);
      if ((a2 == null ? void 0 : a2.current_state) !== s.RECORD) return j(null, true);
      {
        const { delete_on_quota_full: t4 } = F(e2) || {};
        if (!t4) return k(e2);
        if (t4) return y(e2);
      }
    }), (e2) => {
      const t3 = F(e2), { thresholdLimit: i2, contentDuration: n2, availableQuota: a2, is_series: l2 } = t3 || {}, s2 = M(a2, i2), r2 = ((e3, t4) => !(e3 <= t4))(n2, a2), { CONTENT_IS_SERIES: o2, CONTENT_DURATION_MORE_THAN_AVAILABLE_QUOTA: c2, CONTENT_DURATION_LESS_THAN_AVAILABLE_QUOTA: d2 } = u || {};
      return s2 ? l2 ? j(o2, true, t3) : r2 ? j(c2, false, t3) : j(d2, true, t3) : s2 ? void 0 : l2 ? j(null, true, t3) : r2 ? j(c2, false, t3) : j(null, true, t3);
    }), y = (e2) => {
      const t3 = F(e2), { thresholdLimit: i2, availableQuota: n2 } = t3 || {}, a2 = M(n2, i2), { AVAILABE_QUOTA_LESS_THAN_THRESHOLD_LIMIT: l2, AVAILABLE_QUOTA_IS_ZERO: s2 } = u || {};
      return j(0 === n2 ? s2 : a2 ? l2 : null, true, t3);
    }, P = (e("R", { SCHEDULE_SINGLE_RECORDING_STARTED: "scheduleSingleRecordingStarted", SCHEDULE_SINGLE_RECORDING_FAILED: "scheduleSingleRecordingFailed", SCHEDULE_SINGLE_RECORDING_COMPLETED: "scheduleSingleRecordingCompleted", CANCEL_SINGLE_RECORDING_STARTED: "cancelSingleRecordingStarted", CANCEL_SINGLE_RECORDING_FAILED: "cancelSingleRecordingFailed", CANCEL_SINGLE_RECORDING_COMPLETED: "cancelSingleRecordingCompleted", SCHEDULE_SERIES_RECORDING_STARTED: "scheduleSeriesRecordingStarted", SCHEDULE_SERIES_RECORDING_FAILED: "scheduleSeriesRecordingFailed", SCHEDULE_SERIES_RECORDING_COMPLETED: "scheduleSeriesRecordingCompleted", CANCEL_SERIES_RECORDING_STARTED: "cancelSeriesRecordingStarted", CANCEL_SERIES_RECORDING_FAILED: "cancelSeriesRecordingFailed", CANCEL_SERIES_RECORDING_COMPLETED: "cancelSeriesRecordingCompleted" }), e("c", { FAILED: "Failed", COMPLETED: "Completed", STARTED: "Started" }), e("a", { SCHEDULE_SINGLE_RECORDING: "scheduleSingleRecording", CANCEL_SINGLE_RECORDING: "cancelSingleRecording", SCHEDULE_SERIES_RECORDING: "scheduleSeriesRecording", CANCEL_SERIES_RECORDING: "cancelSeriesRecording" }), i.div.withConfig({ componentId: "sc-30ceea68-0" })(["margin:", ";.heading{padding:", ";padding-bottom:", ";font-size:", ";font-family:", ";letter-spacing:2px;text-transform:uppercase;font-weight:700;font-feature-settings:'liga' off,'clig' off;}.slick-slide > div{width:100%;}.slick-list{margin:", ";}@media (max-width:", "px){margin:", ";.heading{padding:", ";padding-bottom:", ";font-size:", ";line-height:", ";}.slick-list{margin:", ";}}@media (max-width:", "px){margin:", ";.heading{padding:", ";padding-bottom:", ";}.slick-list{margin:", ";}}@media (max-width:", "px){.heading{font-size:", ";line-height:", ";}}"], R.WEB, S.WEB, g.HEADER_TO_TILES, T.heading, m.bold, S.WEB, A.tabletPortrait, R.TABLET, S.TABLET, g.HEADER_TO_TILES, T.subHeading, I.height24, S.TABLET, L, R.MOBILE, S.MOBILE, g.HEADER_TO_TILES, S.MOBILE, A.mobileLarge, T.paragraph, I.height20)), V = i.div.withConfig({ componentId: "sc-30ceea68-1" })(["margin-bottom:-25px;@media (max-width:", "px){margin-bottom:-50px;}"], A.tabletPortrait), q = (e2) => {
      switch ((() => {
        if (!C) return;
        const { innerWidth: e3 } = window;
        return e3 > A.tabletLandscape ? N.WEB : e3 <= A.tabletLandscape && e3 > A.mobileLarge ? N.TABLET : N.PHONE;
      })()) {
        case N.WEB:
        case N.TABLET:
          return e2.noOfRailItemsForTablet;
        case N.PHONE:
          return e2.noOfRailItemsForPhone;
        default:
          return e2.noOfRailItemsForTablet;
      }
    }, W = () => a.jsx(V, { className: "relatedContent-shimmer", children: a.jsx(h, {}) });
    e("d", (e2) => {
      var _a;
      const { id: t3, live: i2 = false, contentScrolled: n2, clickAnalyticsEvent: l2, clickEventParams: s2 = {}, maxItems: r2 = null, isDataPrefetched: o2 = false, eventValue: c2 = "", isAdult: d2, title: _2 } = e2, u2 = O(), R2 = D((e3) => e3.cmsTranslation), S2 = D((e3) => e3.cmsConfiguration), g2 = D((e3) => e3.relatedContent), T2 = D((e3) => e3.details), { data: m2, loading: A2, error: I2, next_offset: L2 } = g2 || {}, { contentType: C2 } = T2 || {}, { rail: N2 } = S2.data.modules.home, h2 = (_a = R2.data.tvCore) == null ? void 0 : _a.relatedContent, B2 = E(h2, "errorMessage"), F2 = E(h2, "widgetTitle"), M2 = _2 || F2, j2 = q(N2), [k2, y2] = f.useState(null), V2 = { id: t3, live: i2, assetsInRow: j2, offset: 0, is_series: C2 === b.SERIES, isAdult: d2 };
      f.useEffect(() => () => {
        u2(p.resetRelatedContent());
      }, []), f.useEffect(() => {
        t3 && !o2 && z();
      }, [t3]), f.useEffect(() => {
        I2 && y2(x(I2));
      }, [I2]);
      const z = () => {
        u2(p.fetchRelatedContent(V2));
      }, Z = { sliderSettings: Q, assets: (() => {
        if (m2 && m2.length) return r2 ? m2.slice(0, r2) : m2;
      })(), infiniteScroll: true, fetchMoreHandler: (e3) => {
        -1 !== L2 && m2.length <= 4 + e3 && u2(p.fetchRelatedContent({ ...V2, offset: L2 }));
      }, scrolledEvent: (e3) => {
        n2 && n2({ direction: e3, id: t3, type: v.RELATED_CONTENT, title: M2 });
      }, beforeAssetClicked: (e3, t4) => {
        l2 && l2({ clicked_item_id: e3.id, clicked_item_name: e3.name, clicked_item_position: t4 + 1, clicked_item_type: e3.show_type, clicked_show_type: e3.content_type, navigation_id: null, navigation_name: M2, navigation_type: v.RELATED_CONTENT, ...s2 });
      } };
      return a.jsxs(a.Fragment, { children: [A2 && a.jsx(W, {}), m2 && m2.length > 0 && a.jsxs(P, { children: [a.jsx(w, { text: M2, className: "heading" }), a.jsx(U, { ...Z, overflowAllowed: true, className: "asset-spacing", gridView: false, eventValue: c2 })] }), I2 && a.jsxs(P, { children: [a.jsx(w, { text: M2, className: "heading" }), a.jsx(G, { className: "screen-center", children: a.jsx(H, { message: k2 ? `${k2}: ${B2}` : B2, retryHandler: z }) })] })] });
    });
  } };
});
