import { i as e, k as t, aK as a, r as s, a as n, Q as i, b as r, T as o, c as l, bz as d, d2 as c, d3 as u, m as g, gq as f, j as p, f3 as h, gr as m, gs as E, y as R, z as v, _, V as C, W as N, gt as S, gu as y, e$ as O, gv as I, dq as A, a0 as H, d1 as D, d5 as T, cY as L, d4 as x } from "./index-Dm4QOFeS.js";
import { g as b } from "./getNumberOfRailsInRow-BLbdripa.js";
import { H as j, R as w, a as V, b as k, E as F } from "./RailsHeader-egY5TIYn.js";
import { b as P, D as U } from "./DefaultAssets-Cnzbsyl9.js";
import { a as W } from "./actions-C5sFecxM.js";
import { g as G } from "./getSchedulesRefreshTime-ChvAJdp5.js";
import { g as Y } from "./getUpdatedEpgOnNowSchedule-DECLNG8J.js";
import { m as z, a as M } from "./mapRecordingsToRail-Cx9qsTzl.js";
const q = (D2) => {
  var T2;
  const L2 = n(), x2 = i(), z2 = r((e2) => e2.category), { selectedCategory: M2 } = z2 || {}, { title: q2 } = M2 || {}, { rail: K2, retryHandler: Q2, eventData: $ = {}, appendItemIdInRoute: B = true, updateCachedRail: J, shouldAddSkipContentId: X } = D2, { id: Z, title: ee, cta: te, template_id: ae, content_details: se, store_id: ne, is_adult: ie, is_portrait: re } = K2 || {}, { tag: oe, end_point: le, type: de, auth: ce, model_type: ue = "", display_type: ge = "", genres: fe = [], rail_type: pe = "" } = se || {}, he = s.useRef(null), me = r((e2) => e2.homeRail), Ee = r((e2) => e2.initialConfiguration), Re = r((e2) => e2.cmsTranslation), ve = o(null == (T2 = Re.data.tvCore) ? void 0 : T2.core, "genericErrorWeb"), { railsList: _e, allRailsLoaded: Ce } = me, Ne = _e && _e.find((e2) => e2.id === Z), { loading: Se, data: ye, error: Oe, subType: Ie, assetType: Ae, referenceId: He, titleOverride: De } = Ne || {}, [Te, Le] = s.useState(false), [xe, be] = s.useState(""), je = r((e2) => e2.cmsConfiguration), we = r((e2) => e2.login), Ve = b(je), [ke, Fe] = s.useState(0), Pe = s.useRef(null), Ue = "".concat(q2, ":").concat(ee), We = { id: Z, itemsToShow: Ve, end_point: le, type: de, is_adult: ie, store_id: ne, tag: oe, eventValue: Ue, model_type: ue, display_type: ge, genres: fe, rail_type: pe }, { scrollEvent: Ge, contentEvent: Ye, extraEventParams: ze = {}, railExpandEvent: Me } = $, { epgChannels: qe, subscribedChannels: Ke, precision: Qe } = Ee || {}, { error: $e, isLoading: Be } = Ke || {}, { error: Je, isLoading: Xe } = qe || {}, { isLoggedIn: Ze } = we || {}, et = oe === g.ON_NOW && (Ze && $e || Je) || oe === g.FAVOURITE_CHANNELS && Je || c(ue, ge) && Je || Oe, tt = oe === g.ON_NOW && (Ze && Be || Xe) || oe === g.FAVOURITE_CHANNELS && Xe || c(ue, ge) && Xe || Se, at = { ...P, initialSlide: ke }, st = null == je ? void 0 : je.data.modules.recordings;
  s.useEffect(() => () => {
    Pe && Pe.current && clearTimeout(Pe.current);
  }, []), s.useEffect(() => {
    if (_e && _e.length && Ce) {
      const e2 = _e.some((e3) => e3.data && e3.data.length > 0), t2 = _e.some((e3) => e3.error), a2 = e2 || t2;
      L2(l.updateHasAssetsData(a2));
    }
  }, [_e]), s.useEffect(() => {
    if (ye) {
      const e2 = (e3) => {
        Le(e3.flag), be(e3.id);
      }, t2 = d(e2, 300, { id: Z, flag: true }), a2 = d(e2, 300, { id: Z, flag: false }), s2 = () => {
        he.current && (N(he.current, "mouseover", t2), N(he.current, "mouseleave", a2), N(he.current, "focusin", t2), N(he.current, "focusout", a2));
      };
      return (() => {
        he.current && (C(he.current, "mouseover", t2), C(he.current, "mouseleave", a2), C(he.current, "focusin", t2), C(he.current, "focusout", a2));
      })(), nt(), () => {
        s2();
      };
    }
  }, [ye]);
  const nt = async () => {
    if (c(ue, ge, oe) && ye.length) {
      const e2 = G([...ye], Qe);
      e2 && it(e2, oe);
    } else if (c(ue, ge, oe) && 0 === ye.length) {
      const e2 = await u({ eventValue: ee, channelsFilters: { isSourceAdult: ie } }), t2 = e2 && e2.assets, a2 = G([...t2], Qe);
      a2 && it(a2, oe);
    }
  }, it = (e2, t2) => {
    e2 > 0 && (Pe.current = setTimeout(() => {
      t2 === g.FAVOURITE_CHANNELS ? J && J() : L2(l.fetchHomeRail({ ...We, nextOffset: 0 }));
    }, e2));
  }, rt = (e2) => {
    if (e2 && e2.length > Ve) {
      return e2.slice(0, Ve);
    }
    return e2;
  }, ot = () => {
    if (null == ye ? void 0 : ye.length) {
      if (oe === g.ON_NOW) {
        const e2 = Y(ye);
        return rt(e2);
      }
      if (oe === g.DISNEY) {
        const e2 = [{ image_url: null == te ? void 0 : te.icon, isCustomTile: true, cta: te }, ...ye];
        return rt(e2);
      }
    }
    return rt(ye);
  }, lt = ot(), dt = re && (null == lt ? void 0 : lt.every((e2) => f in e2)), ct = dt ? { ...m, showPortrait: re } : { ...E };
  return p.jsxs(p.Fragment, { children: [ye && !!ye.length && !tt && p.jsxs(j, { ref: he, overflowAllowed: true, showPortrait: dt, children: [p.jsx(w, { title: ee, cta: te, visible: Te && xe === Z, id: Z, subType: Ie, railType: ae, store_id: ne, railExpandEvent: Me, extraEventParams: ze, appendItemIdInRoute: B, auth: ce, tag: oe, isAdult: ie, rail_type: pe, shouldAddSkipContentId: X, titleOverride: De }), p.jsx(U, { assets: ot(), sliderSettings: at, className: "assetWrapper", overflowAllowed: true, railType: ae, scrolledEvent: (e2, t2) => {
    Ge && Ge({ scroll_type: H(e2), ...ze }), oe !== g.ON_NOW || isNaN(t2) || Fe(t2);
  }, analyticsEvent: Ye, extraEventParams: ze, assetType: Ae, gridView: false, tag: oe, clickHandler: oe !== g.RECORDING && oe !== g.ON_NOW || !ye.length ? null : (s2) => {
    var n2;
    if (!(null == (n2 = null == s2 ? void 0 : s2.cta) ? void 0 : n2.deeplink)) return;
    if ((null == s2 ? void 0 : s2.show_type) === S) return void x2(s2.cta.deeplink);
    const { showScheduledRecordings: i2 } = je.data.modules.home.recordingRail || {};
    if (i2 && y(st)) {
      const n3 = ((s3) => {
        const n4 = e(t.RECORDINGS) || {}, { adult: i4, channel_id: r3, id: o3, is_adult: l2 } = s3 || {}, d2 = l2 || i4 ? null == n4 ? void 0 : n4.adultParsedRecordings : null == n4 ? void 0 : n4.parsedRecordings, { recorded: c2, scheduled: u2 } = d2 || {}, g2 = (c2 || []).some((e2) => e2.series_id === o3 && e2.channel_id === r3), f2 = (u2 || []).some((e2) => e2.series_id === o3 && e2.channel_id === r3);
        return g2 && f2 ? a.ALL : g2 ? a.RECORDED : f2 ? a.SCHEDULED : void 0;
      })(s2), { RECORDED: i3, SCHEDULED: r2, ALL: o2 } = a;
      if (n3 === o2) {
        const { title: e2, cta: t2 } = s2 || {};
        L2(W.showRecordingsHomeRailModal(true)), L2(W.setRecordingsHomeRailAssetData({ cta: t2, title: e2 }));
      } else if (n3 === i3 || n3 === r2 || s2.content_type !== O.ENTITY_TYPES.SERIES) {
        const e2 = n3 === i3 ? i3 : r2, t2 = s2.content_type === O.ENTITY_TYPES.SERIES, a2 = I({ cta: s2.cta, isRecordingV3Api: y(st), isSeries: t2, type: e2 }), o3 = A(a2.deeplink);
        x2("/".concat(o3));
      }
    } else {
      const e2 = A(s2.cta.deeplink);
      x2("/".concat(e2));
    }
  }, eventValue: Ue, referenceId: oe === g.PERSONALISED_RECOMMENDATION && He || null, isPortrait: re, showPortrait: dt }, Z)] }), tt && p.jsx(h, { ...ct }), !tt && et && p.jsxs(V, { children: [p.jsx(R, { level: "h2", className: "rail-title", children: p.jsx(k, { id: v(X), tabIndex: 0, children: ee }) }), p.jsx(F, { children: p.jsx(_, { fontSizeDesktop: "30px", message: (() => {
    const { httpStatusCode: e2 } = et || {};
    return e2 ? "".concat(e2, ": ").concat(ve) : ve;
  })(), retryHandler: Q2 }) })] })] });
}, K = s.memo(q), Q = (e2) => {
  const t2 = n(), { rail: a2, eventData: i2, pageCategory: o2, shouldAddSkipContentId: d2 } = e2, u2 = r((e3) => e3.homeRail), f2 = r((e3) => e3.cmsConfiguration), h2 = r((e3) => e3.cmsTranslation), m2 = r((e3) => e3.category), E2 = r((e3) => e3.initialConfiguration), R2 = r((e3) => e3.recordings), v2 = r((e3) => e3.favourites), _2 = r((e3) => e3.login), { currentOffsetScheduleData: C2 } = u2, { data: N2 } = C2 || {}, { id: S2, content_details: y2, is_adult: O2, store_id: I2, title: A2 } = a2 || {}, { end_point: H2, type: j2, tag: w2, model_type: V2 = "", display_type: k2 = "", genres: F2 = [], rail_type: P2 = "" } = y2 || {}, { selectedCategory: U2 } = m2 || {}, { title: W2 } = U2 || {}, G2 = b(f2), Y2 = "".concat(o2 || W2, ":").concat(A2), [q2, Q2] = s.useState(true), $ = { id: S2, itemsToShow: G2, end_point: H2, type: j2, is_adult: O2, store_id: I2, tag: w2, eventValue: Y2, model_type: V2, display_type: k2, genres: F2, rail_type: P2 }, { subscribedChannels: B, epgChannels: J } = E2 || {}, { data: X, error: Z, isLoading: ee } = B || {}, { error: te, data: ae, isLoading: se } = J || {}, { showScheduledRecordings: ne } = f2.data.modules.home.recordingRail || {}, ie = O2 ? null == R2 ? void 0 : R2.adultData : null == R2 ? void 0 : R2.data, re = O2 ? null == R2 ? void 0 : R2.adultError : null == R2 ? void 0 : R2.error, oe = O2 ? null == R2 ? void 0 : R2.adultLoading : null == R2 ? void 0 : R2.loading, le = O2 ? null == R2 ? void 0 : R2.adultParsedRecordings : null == R2 ? void 0 : R2.parsedRecordings, { recorded: de } = le || {}, { loading: ce, data: ue, error: ge } = v2 || {}, { isLoggedIn: fe } = _2 || {};
  s.useEffect(() => (t2(l.addRailItem(a2)), w2 !== g.ON_NOW && w2 !== g.RECORDING && w2 !== g.FAVOURITE_CHANNELS ? t2(l.fetchHomeRail($)) : w2 === g.RECORDING && O2 && (oe || ie || pe()), () => {
    t2(l.clearHomeRail(S2));
  }), []), s.useEffect(() => {
    w2 === g.ON_NOW && (!fe || ee || se ? fe || se || (te && t2(D.fetchEpgChannelsContent()), te || t2(l.fetchHomeRail($))) : (Z && t2(D.fetchSubscribedChannels()), te && t2(D.fetchEpgChannelsContent()), Z || te || t2(l.fetchHomeRail($))));
  }, [X, ae, fe, N2]), s.useEffect(() => {
    w2 === g.FAVOURITE_CHANNELS && (se || (te ? t2(D.fetchEpgChannelsContent()) : ae && !ue && t2(T.fetchFavourites())));
  }, [ae]);
  s.useEffect(() => {
    var e3;
    if (w2 === g.RECORDING) {
      if (ie) {
        const e4 = ne ? [...ie] : [...de];
        t2(l.getHomeRail({ id: S2, data: z(e4), tag: w2, epgChannelsData: ae }));
      }
      re && t2(l.apiError(S2, L(null == (e3 = null == h2 ? void 0 : h2.data) ? void 0 : e3.tvCore, re))), oe && t2(l.startLoadingHomeRail(S2));
    }
  }, [ie, re, oe, de]), s.useEffect(() => {
    var e3;
    if (w2 === g.FAVOURITE_CHANNELS && ae) {
      if (ue && q2) if (c(V2, k2)) {
        const a3 = null == (e3 = M(ue, O2)) ? void 0 : e3.channels;
        x({ channels: a3, eventValue: Y2, channelsFilters: { isSourceAdult: O2 } }).then((e4) => {
          t2(l.startLoadingHomeRail(S2)), t2(l.getHomeRail({ id: S2, data: e4, tag: w2, epgChannelsData: ae })), q2 && Q2(false);
        });
      } else t2(l.getHomeRail({ id: S2, data: M(ue, O2), tag: w2, epgChannelsData: ae }));
      ge && t2(l.apiError(S2, ge)), ce && t2(l.startLoadingHomeRail(S2));
    }
  }, [ce, ue, ge, ae, q2]);
  const pe = () => {
    switch (w2) {
      case g.RECORDING:
        t2(O2 ? D.toggleShouldGetAllAdultRecordings(true) : D.toggleShouldGetAllRecordings(true));
        break;
      case g.FAVOURITE_CHANNELS:
        t2(te ? D.fetchEpgChannelsContent() : T.fetchFavourites());
        break;
      case g.ON_NOW:
        if (Z || te) {
          Z && t2(D.fetchSubscribedChannels()), te && t2(D.fetchEpgChannelsContent());
          break;
        }
      default:
        if (c(V2, k2)) {
          if (te) return void (te && t2(D.fetchEpgChannelsContent()));
          t2(l.fetchHomeRail($));
        } else t2(l.fetchHomeRail($));
    }
  };
  return p.jsx(K, { rail: a2, retryHandler: pe, eventData: i2, updateCachedRail: () => {
    w2 === g.FAVOURITE_CHANNELS && Q2(true);
  }, shouldAddSkipContentId: d2 });
};
export { K as D, Q as H };
