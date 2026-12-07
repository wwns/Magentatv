import { j as e, L as t, D as a, c_ as s, cV as n, cW as l, r as i, cT as o, ac as r, a as c, Q as d, b as u, T as g, ab as f, cM as h, b4 as p, cR as m, ai as E, cS as S, c$ as C, c4 as _, ad as v, d0 as b, am as A, m as N, ag as j, d1 as T, d2 as x, d3 as I, cY as O, d4 as R, d5 as L, aj as y, cU as P, _ as k, ah as D, an as H, ao as M } from "./index-Dm4QOFeS.js";
import { G as F, T as V, S as W } from "./SubPageHeader-Cjx1cP9N.js";
import { S as U, a as G, s as w, G as B, c as Y, b as z } from "./contentClicked-C-Z1KJXM.js";
import { N as Q } from "./NoContentAvailable-vI4BTEt8.js";
import { u as q } from "./useFooterContext-kGGhyXA5.js";
import { e as J } from "./extractEndPointFromDeeplinkQuery-DNVU5mzu.js";
import { g as $ } from "./getSchedulesRefreshTime-ChvAJdp5.js";
import { D as K } from "./DeleteContentWatchlist-CvDi-_xk.js";
import { m as X, a as Z } from "./mapRecordingsToRail-Cx9qsTzl.js";
import { u as ee } from "./useSubscriptionChanged-DHEwek-N.js";
import "./Back-CV99xwKH.js";
import "./SelectAll-CrXkLOtX.js";
import "./DeleteMyContentItems-DQAqUlY0.js";
import "./DeleteMyContentModal-Cqxspg7y.js";
const te = ({ hasAssets: l2 = false }) => e.jsxs(U, { className: "showAllShimmer".concat(l2 ? " hasAssets" : ""), children: [!l2 && e.jsxs(e.Fragment, { children: [e.jsx(F, {}), e.jsxs(V, { children: [e.jsx(t, { wrapperClassName: "show-all-back-shimmer-wrapper", className: "show-all-back-shimmer" }), e.jsx(a, { className: "rightContentBlock", children: e.jsx(t, { className: "show-all-title-shimmer" }) })] })] }), e.jsx(G, { children: e.jsx(s, { gridType: n }) })] }), ae = () => {
  var t2, s2, F2, V2, U2, ae2;
  const se = l(), [ne, le] = i.useState(true), [ie, oe] = i.useState(o.INITIAL_RETRY_VALUE), [re, ce] = i.useState(r.POINT_EIGHT), de = c(), ue = d(), ge = u((e2) => e2.subPage), fe = u((e2) => e2.cmsTranslation), he = u((e2) => e2.cmsConfiguration), pe = u((e2) => e2.adultWrapper), me = u((e2) => e2.componentMetadata), Ee = u((e2) => e2.initialConfiguration), Se = u((e2) => e2.login), Ce = u((e2) => e2.favourites), _e = u((e2) => e2.securitySettings), ve = u((e2) => e2.parentalSettings), be = u((e2) => e2.lockState), Ae = null == (t2 = fe.data.myRecording) ? void 0 : t2.recording, { isLoggedIn: Ne, data: je } = Se || {}, { data: Te } = pe || {}, { title: xe, content_details: Ie, is_adult: Oe } = Te || {}, { data: Re, loading: Le, error: ye } = me || {}, { title: Pe, content_details: ke, is_adult: De = false } = Re || {}, { tag: He, auth: Me, end_point: Fe, model_type: Ve = "", display_type: We = "", genres: Ue = [] } = Ie || {}, { auth: Ge, end_point: we, tag: Be, model_type: Ye = "", display_type: ze = "", genres: Qe = [] } = ke || {}, { isAuthRoute: qe } = ge || {};
  let { id: Je } = ge || {};
  const { error: $e, loading: Ke, data: Xe, store_id: Ze, title: et, titleOverride: tt, assetType: at, endPoint: st, tag: nt } = ge || {}, lt = g(null == (s2 = fe.data.tvCore) ? void 0 : s2.core, "genericErrorWeb"), it = g(Ae, "upsaleMessage"), { next_offset: ot = 0, assets: rt, reference_id: ct } = Xe || {}, dt = f(), { search: ut } = dt, gt = h(ut) || {}, ft = ut.startsWith("?") ? ut.slice(1) : ut, ht = J(ft), pt = rt && rt.length || 0, mt = i.useRef(null), { pageSize: Et = 20 } = he.data.modules.subPage || {}, St = tt || et || xe || Pe, Ct = !(!He || He !== N.RECORDING), { isRecordingEnabledCMS: _t, isRecordingEnabledUser: vt, isRecordingEnabled: bt } = p(null == (V2 = null == (F2 = he.data) ? void 0 : F2.modules) ? void 0 : V2.menu, je), [At, Nt] = i.useState(st), [jt, Tt] = i.useState(false), [xt, It] = i.useState(true), Ot = nt || He || Be || (null == gt ? void 0 : gt.tag), Rt = u((e2) => e2.recordings), { epgChannels: Lt, subscribedChannels: yt, precision: Pt } = Ee || {}, { data: kt, error: Dt, isLoading: Ht } = yt || {}, { data: Mt, error: Ft, isLoading: Vt } = Lt || {}, { loading: Wt, data: Ut, error: Gt } = Ce || {}, wt = Ve || Ye || (null == gt ? void 0 : gt.model_type), Bt = We || ze || (null == gt ? void 0 : gt.display_type), Yt = Ue.length && Ue || Qe.length && Qe || [], zt = (null == Ie ? void 0 : Ie.rail_type) || (null == ke ? void 0 : ke.rail_type) || (null == gt ? void 0 : gt.rail_type) || "", Qt = Ot === N.ON_NOW && (Dt || Ft) || Ot === N.FAVOURITE_CHANNELS && Ft || x(wt, Bt) && Ft || $e, qt = m(De || Oe || (null == gt ? void 0 : gt.is_adult)), Jt = qt ? null == Rt ? void 0 : Rt.adultData : null == Rt ? void 0 : Rt.data, $t = qt ? null == Rt ? void 0 : Rt.adultError : null == Rt ? void 0 : Rt.error, Kt = qt ? null == Rt ? void 0 : Rt.adultLoading : null == Rt ? void 0 : Rt.loading, Xt = () => D({ is_adult: qt, ratings: null, age_rating: H }, _e, ve, be, at), [Zt, ea] = i.useState(Xt().lock), ta = { endPoint: At, pageSize: Et, nextOffset: ot, store_id: Ze, id: Je, tag: Ot, title: St, model_type: wt, display_type: Bt, isAdult: qt, genres: Yt, rail_type: zt }, aa = (() => {
    switch (Ot) {
      case N.ON_NOW:
        return Ne && Ht || Vt || !Dt && !Ft && Ke;
      case N.FAVOURITE_CHANNELS:
        return Vt || !Ft && Ke;
      default:
        return x(wt, Bt) ? Vt || !Ft && Ke : Ke;
    }
  })(), sa = i.useRef(null), [na, la] = i.useState(false), ia = g(null == (ae2 = null == (U2 = fe.data) ? void 0 : U2.continueWatching) ? void 0 : ae2.page, "lblAll");
  q(aa), i.useEffect(() => {
    const e2 = ma();
    return e2 && la(e2), () => {
      Sa();
    };
  }, [Ot]), i.useEffect(() => {
    if (Ne) {
      const e2 = Xt();
      if (ea(e2.lock), e2.lock) {
        E(e2, { onModalClose: pa }, { redirectToHome: true, navigate: ue });
      }
    }
  }, [be, Ne]), i.useEffect(() => () => {
    de(S.clearSubPage()), de(C.resetComponentMetadata()), clearTimeout(sa.current);
  }, []), i.useEffect(() => {
    if (ca()) {
      const e2 = !(!Me && !Ge);
      de(S.setIsAuthRoute(e2));
    }
  }, [Me, Ge, qe]), i.useEffect(() => {
    if (qe && !Ne) {
      de(_.togglePopup(true));
      const e2 = { onClose: pa };
      de(_.attachMethods(e2));
    }
  }, [Ne, qe]), i.useEffect(() => {
    if (St && de(v.setSeoTags({ title: St })), Je && (!Yt.length || !zt || !wt || !St)) {
      const e2 = { id: Je, subType: b.SUBPAGE, isLoggedIn: Ne };
      de(C.fetchComponentMetadata(e2));
    }
  }, [St, Je, wt, Ne, JSON.stringify(Yt)]), i.useEffect(() => {
    Je && w({ navigation_id: Je, navigation_name: St }), !Je && ua();
  }, [Je]), i.useEffect(() => {
    if (!At) {
      const e2 = st || Fe || we || ht;
      e2 && Nt(e2);
    }
  }, [st, Fe, we, ht]), i.useEffect(() => {
    Te && Ct && !_t && ue(A.HOME, { replace: true });
  }, [Te]), i.useEffect(() => {
    ye && de(S.setIsAuthRoute(false));
  }, [ye]), i.useEffect(() => {
    -1 !== ot && At && wt && !Zt && (Ot === N.RECORDING ? bt ? !qt || Kt || Jt || (qe ? Ne && ga() : ga()) : de(S.setLoadingSubPage(false)) : Ot !== N.ON_NOW && Ot !== N.FAVOURITE_CHANNELS && (qe ? Ne && de(S.fetchSubPage(ta)) : de(S.fetchSubPage(ta))));
  }, [At, wt, Zt]), i.useEffect(() => {
    le(-1 !== ot);
  }, [ot]), i.useEffect(() => {
    Qt && ie < j && (oe(ie + 1), ce(r.TWO));
  }, [Qt]), i.useEffect(() => {
    Xe && ie !== o.INITIAL_RETRY_VALUE && (oe(o.INITIAL_RETRY_VALUE), ce(r.POINT_EIGHT));
  }, [Xe]), i.useEffect(() => {
    Ot === N.ON_NOW && (!Ne || Ht || Vt ? Ne || Vt || (Ft && de(T.fetchEpgChannelsContent()), Ft || Le || ga()) : (Dt && de(T.fetchSubscribedChannels()), Ft && de(T.fetchEpgChannelsContent()), Dt || Ft || Le || ga()));
  }, [kt, Mt, Le]), i.useEffect(() => {
    Ot === N.FAVOURITE_CHANNELS && Ne && (Vt || (Ft ? de(T.fetchEpgChannelsContent()) : Mt && !Ut && ga()));
  }, [Mt]), i.useEffect(() => {
    Xe && oa();
  }, [Ot, Xe]);
  const oa = async () => {
    var e2, t3;
    if (x(wt, Bt, Ot) && (null == (e2 = null == Xe ? void 0 : Xe.assets) ? void 0 : e2.length)) {
      const e3 = $([...Xe.assets], Pt);
      e3 && ra(e3, Ot);
    } else if (x(wt, Bt, Ot) && 0 === (null == (t3 = null == Xe ? void 0 : Xe.assets) ? void 0 : t3.length)) {
      const e3 = await I({ eventValue: St, channelsFilters: { isSourceAdult: Oe } }), t4 = e3 && e3.assets, a2 = $([...t4], Pt);
      a2 && ra(a2, Ot);
    }
  }, ra = (e2, t3) => {
    e2 > 0 && (sa.current = setTimeout(() => {
      t3 !== N.ON_NOW && (de(S.clearSubPage()), de(S.setLoadingSubPage())), t3 === N.FAVOURITE_CHANNELS ? da() : de(S.fetchSubPage({ ...ta, nextOffset: 0 }));
    }, e2));
  }, ca = () => !(null == Me && (null == Ge || Le)), da = () => {
    Ot === N.FAVOURITE_CHANNELS && It(true);
  };
  i.useEffect(() => {
    var e2;
    Ot === N.RECORDING && (Jt && de(S.loadSubPage({ data: X(Jt), id: Je, tag: Ot, epgChannelsData: Mt })), $t && de(S.apiError(O(null == (e2 = null == fe ? void 0 : fe.data) ? void 0 : e2.tvCore, $t))), Kt && de(S.setLoadingSubPage()));
  }, [Jt, $t, Kt]), i.useEffect(() => {
    var e2;
    if (Ot === N.FAVOURITE_CHANNELS && !Vt && !Ft && Ne) {
      if (Ut && xt && wt) if (x(wt, Bt)) {
        const t3 = null == (e2 = Z(Ut, qt)) ? void 0 : e2.channels;
        R({ channels: t3, eventValue: St, channelsFilters: { isSourceAdult: qt } }).then((e3) => {
          de(S.loadSubPage({ data: e3, id: Je, tag: Ot, epgChannelsData: Mt })), xt && It(false);
        });
      } else de(S.loadSubPage({ data: Z(Ut, qt), id: Je, tag: Ot, epgChannelsData: Mt }));
      Gt && de(S.apiError(Gt)), Wt && de(S.setLoadingSubPage());
    }
  }, [Wt, Ut, Gt, xt, wt]);
  ee({ task: () => {
    Ot === N.ON_NOW && (de(S.clearSubPage()), clearTimeout(sa.current), de(S.fetchSubPage({ ...ta, nextOffset: 0 })));
  } });
  const ua = () => {
    Je = null == se ? void 0 : se.id, Je && de(S.updateSelectedId(Je));
  }, ga = () => {
    if (ne) switch (Ot) {
      case N.RECORDING:
        bt && de(qt ? T.toggleShouldGetAllAdultRecordings(true) : T.toggleShouldGetAllRecordings(true));
        break;
      case N.FAVOURITE_CHANNELS:
        de(Ft ? T.fetchEpgChannelsContent() : L.fetchFavourites());
        break;
      default:
        if (de(S.setLoadingSubPage()), ye && !At) {
          const e2 = { id: Je, subType: b.SUBPAGE, isLoggedIn: Ne };
          return void de(C.fetchComponentMetadata(e2));
        }
        Ot === N.ON_NOW && (Ne && Dt || Ft) ? (Ne && Dt && de(T.fetchSubscribedChannels()), Ft && de(T.fetchEpgChannelsContent())) : x(wt, Bt) && Ft ? de(T.fetchEpgChannelsContent()) : de(S.fetchSubPage(ta));
    }
  }, fa = () => {
    z({ navigation_id: Je, navigation_name: St });
  }, ha = { analyticsEvent: Y, extraEventParams: { navigation_id: Je, navigation_name: St } }, pa = () => {
    ue(A.HOME);
  }, ma = () => Ot === N.WATCHLIST, Ea = { selectAll: ia }, Sa = () => {
    la(true), de(S.updateAllSelectedAssetsData({ checked: false }));
  }, Ca = { assets: rt, onCancelClick: Sa, setEditButtonVisible: la, onSubpageWatchListDeleteSuccess: () => {
    de(S.clearSubPage()), de(S.fetchSubPage({ ...ta, nextOffset: 0 })), Tt(false);
  }, setDeleteContentLoader: Tt };
  return e.jsx(e.Fragment, { children: !(false !== qe && !Ne || Zt) && e.jsxs(e.Fragment, { children: [!!pt && !jt && e.jsxs(B, { children: [e.jsx(W, { title: St, itemsLength: pt, beforeBack: fa, enableEditMode: ma(), isEditBtnVisible: na, setEditButtonVisibility: (e2) => {
    la(e2);
  }, translations: Ea, onSelectAllClick: ({ event: e2 }) => {
    const { target: { checked: t3 } = {} } = e2;
    de(S.updateAllSelectedAssetsData({ checked: t3 }));
  }, isSelectAllChecked: rt.every((e2) => true === e2.checked), shouldAddSkipContentId: true }), e.jsxs(y, { dataLength: pt + ie, next: ga, hasMore: ne, loader: e.jsx(e.Fragment, {}), scrollThreshold: re, onScroll: () => {
    ce(M(Qt, mt, re));
  }, className: "hide-scrollbar infinite-scroll-tile-overflow", children: [e.jsx(G, { children: e.jsx(P, { assets: rt, ...ha, assetType: at, tag: Ot, gridType: n, hasHoverEffects: !ma() || na, inEditMode: ma() && !na, onAssetEdit: ({ event: e2, itemIndex: t3 }) => {
    if (rt && rt[t3]) {
      const { target: { checked: a2 } = {} } = e2;
      de(S.updateAllSelectedAssetsData({ checked: a2, assetsIndex: t3 }));
    }
  }, loading: aa, referenceId: ct }) }), e.jsx(a, { ref: mt })] })] }), aa && (!pt || jt) && e.jsx(te, {}), Qt && !pt && !aa && e.jsxs(B, { children: [e.jsx(W, { title: St, itemsLength: pt, beforeBack: fa }), e.jsx(a, { className: "screen-center top-spacing", children: e.jsx(k, { fontSizeDesktop: "30px", message: (() => {
    const { httpStatusCode: e2 } = Qt;
    return e2 ? "".concat(e2, ": ").concat(lt) : lt;
  })(), retryHandler: ga }) })] }), !pt && !Qt && !aa && e.jsxs(B, { children: [e.jsx(W, { title: St, itemsLength: pt }), e.jsx(Q, { noDataText: Ct && !vt ? it : "", className: "screen-center top-spacing" })] }), !na && Ot === N.WATCHLIST && e.jsx(K, { ...Ca })] }) });
};
export { ae as Component };
