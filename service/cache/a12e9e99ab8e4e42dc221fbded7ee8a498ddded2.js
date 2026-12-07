System.register(["./index-legacy-Bf7P5a3V.js", "./SubPageHeader-legacy-CtIK3g6U.js", "./contentClicked-legacy-D097TODg.js", "./NoContentAvailable-legacy-6-aeDWxR.js", "./useFooterContext-legacy-DjL8pAhB.js", "./extractEndPointFromDeeplinkQuery-legacy-CLgflZvo.js", "./getSchedulesRefreshTime-legacy-_c0pu2Yq.js", "./DeleteContentWatchlist-legacy-BVgp3okf.js", "./mapRecordingsToRail-legacy-DEzexr96.js", "./useSubscriptionChanged-legacy-QajHX3tt.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js", "./DeleteMyContentItems-legacy-BAanyRO5.js", "./DeleteMyContentModal-legacy-B-Zc9a2N.js"], function(e, t) {
  "use strict";
  var a, s, n, l, i, c, o, r, d, g, u, h, f, E, S, p, C, m, _, b, A, N, y, j, T, x, I, O, R, L, P, k, v, D, H, M, F, V, W, U, G, w, B, Y, z, Q, $, q, J, K, X, Z, ee, te, ae;
  return { setters: [(e2) => {
    a = e2.j, s = e2.L, n = e2.D, l = e2.c_, i = e2.cV, c = e2.cW, o = e2.r, r = e2.cT, d = e2.ac, g = e2.a, u = e2.Q, h = e2.b, f = e2.T, E = e2.ab, S = e2.cM, p = e2.b4, C = e2.cR, m = e2.ai, _ = e2.cS, b = e2.c$, A = e2.c4, N = e2.ad, y = e2.d0, j = e2.am, T = e2.m, x = e2.ag, I = e2.d1, O = e2.d2, R = e2.d3, L = e2.cY, P = e2.d4, k = e2.d5, v = e2.aj, D = e2.cU, H = e2._, M = e2.ah, F = e2.an, V = e2.ao;
  }, (e2) => {
    W = e2.G, U = e2.T, G = e2.S;
  }, (e2) => {
    w = e2.S, B = e2.a, Y = e2.s, z = e2.G, Q = e2.c, $ = e2.b;
  }, (e2) => {
    q = e2.N;
  }, (e2) => {
    J = e2.u;
  }, (e2) => {
    K = e2.e;
  }, (e2) => {
    X = e2.g;
  }, (e2) => {
    Z = e2.D;
  }, (e2) => {
    ee = e2.m, te = e2.a;
  }, (e2) => {
    ae = e2.u;
  }, null, null, null, null], execute: function() {
    const t2 = ({ hasAssets: e2 = false }) => a.jsxs(w, { className: "showAllShimmer" + (e2 ? " hasAssets" : ""), children: [!e2 && a.jsxs(a.Fragment, { children: [a.jsx(W, {}), a.jsxs(U, { children: [a.jsx(s, { wrapperClassName: "show-all-back-shimmer-wrapper", className: "show-all-back-shimmer" }), a.jsx(n, { className: "rightContentBlock", children: a.jsx(s, { className: "show-all-title-shimmer" }) })] })] }), a.jsx(B, { children: a.jsx(l, { gridType: i }) })] });
    e("Component", () => {
      var _a, _b, _c, _d, _e2, _f;
      const e2 = c(), [s2, l2] = o.useState(true), [W2, U2] = o.useState(r.INITIAL_RETRY_VALUE), [w2, se] = o.useState(d.POINT_EIGHT), ne = g(), le = u(), ie = h((e3) => e3.subPage), ce = h((e3) => e3.cmsTranslation), oe = h((e3) => e3.cmsConfiguration), re = h((e3) => e3.adultWrapper), de = h((e3) => e3.componentMetadata), ge = h((e3) => e3.initialConfiguration), ue = h((e3) => e3.login), he = h((e3) => e3.favourites), fe = h((e3) => e3.securitySettings), Ee = h((e3) => e3.parentalSettings), Se = h((e3) => e3.lockState), pe = (_a = ce.data.myRecording) == null ? void 0 : _a.recording, { isLoggedIn: Ce, data: me } = ue || {}, { data: _e } = re || {}, { title: be, content_details: Ae, is_adult: Ne } = _e || {}, { data: ye, loading: je, error: Te } = de || {}, { title: xe, content_details: Ie, is_adult: Oe = false } = ye || {}, { tag: Re, auth: Le, end_point: Pe, model_type: ke = "", display_type: ve = "", genres: De = [] } = Ae || {}, { auth: He, end_point: Me, tag: Fe, model_type: Ve = "", display_type: We = "", genres: Ue = [] } = Ie || {}, { isAuthRoute: Ge } = ie || {};
      let { id: we } = ie || {};
      const { error: Be, loading: Ye, data: ze, store_id: Qe, title: $e, titleOverride: qe, assetType: Je, endPoint: Ke, tag: Xe } = ie || {}, Ze = f((_b = ce.data.tvCore) == null ? void 0 : _b.core, "genericErrorWeb"), et = f(pe, "upsaleMessage"), { next_offset: tt = 0, assets: at, reference_id: st } = ze || {}, nt = E(), { search: lt } = nt, it = S(lt) || {}, ct = lt.startsWith("?") ? lt.slice(1) : lt, ot = K(ct), rt = at && at.length || 0, dt = o.useRef(null), { pageSize: gt = 20 } = oe.data.modules.subPage || {}, ut = qe || $e || be || xe, ht = !(!Re || Re !== T.RECORDING), { isRecordingEnabledCMS: ft, isRecordingEnabledUser: Et, isRecordingEnabled: St } = p((_d = (_c = oe.data) == null ? void 0 : _c.modules) == null ? void 0 : _d.menu, me), [pt, Ct] = o.useState(Ke), [mt, _t] = o.useState(false), [bt, At] = o.useState(true), Nt = Xe || Re || Fe || (it == null ? void 0 : it.tag), yt = h((e3) => e3.recordings), { epgChannels: jt, subscribedChannels: Tt, precision: xt } = ge || {}, { data: It, error: Ot, isLoading: Rt } = Tt || {}, { data: Lt, error: Pt, isLoading: kt } = jt || {}, { loading: vt, data: Dt, error: Ht } = he || {}, Mt = ke || Ve || (it == null ? void 0 : it.model_type), Ft = ve || We || (it == null ? void 0 : it.display_type), Vt = De.length && De || Ue.length && Ue || [], Wt = (Ae == null ? void 0 : Ae.rail_type) || (Ie == null ? void 0 : Ie.rail_type) || (it == null ? void 0 : it.rail_type) || "", Ut = Nt === T.ON_NOW && (Ot || Pt) || Nt === T.FAVOURITE_CHANNELS && Pt || O(Mt, Ft) && Pt || Be, Gt = C(Oe || Ne || (it == null ? void 0 : it.is_adult)), wt = Gt ? yt == null ? void 0 : yt.adultData : yt == null ? void 0 : yt.data, Bt = Gt ? yt == null ? void 0 : yt.adultError : yt == null ? void 0 : yt.error, Yt = Gt ? yt == null ? void 0 : yt.adultLoading : yt == null ? void 0 : yt.loading, zt = () => M({ is_adult: Gt, ratings: null, age_rating: F }, fe, Ee, Se, Je), [Qt, $t] = o.useState(zt().lock), qt = { endPoint: pt, pageSize: gt, nextOffset: tt, store_id: Qe, id: we, tag: Nt, title: ut, model_type: Mt, display_type: Ft, isAdult: Gt, genres: Vt, rail_type: Wt }, Jt = (() => {
        switch (Nt) {
          case T.ON_NOW:
            return Ce && Rt || kt || !Ot && !Pt && Ye;
          case T.FAVOURITE_CHANNELS:
            return kt || !Pt && Ye;
          default:
            return O(Mt, Ft) ? kt || !Pt && Ye : Ye;
        }
      })(), Kt = o.useRef(null), [Xt, Zt] = o.useState(false), ea = f((_f = (_e2 = ce.data) == null ? void 0 : _e2.continueWatching) == null ? void 0 : _f.page, "lblAll");
      J(Jt), o.useEffect(() => {
        const e3 = da();
        return e3 && Zt(e3), () => {
          ua();
        };
      }, [Nt]), o.useEffect(() => {
        if (Ce) {
          const e3 = zt();
          $t(e3.lock), e3.lock && m(e3, { onModalClose: ra }, { redirectToHome: true, navigate: le });
        }
      }, [Se, Ce]), o.useEffect(() => () => {
        ne(_.clearSubPage()), ne(b.resetComponentMetadata()), clearTimeout(Kt.current);
      }, []), o.useEffect(() => {
        if (sa()) {
          const e3 = !(!Le && !He);
          ne(_.setIsAuthRoute(e3));
        }
      }, [Le, He, Ge]), o.useEffect(() => {
        if (Ge && !Ce) {
          ne(A.togglePopup(true));
          const e3 = { onClose: ra };
          ne(A.attachMethods(e3));
        }
      }, [Ce, Ge]), o.useEffect(() => {
        if (ut && ne(N.setSeoTags({ title: ut })), we && (!Vt.length || !Wt || !Mt || !ut)) {
          const e3 = { id: we, subType: y.SUBPAGE, isLoggedIn: Ce };
          ne(b.fetchComponentMetadata(e3));
        }
      }, [ut, we, Mt, Ce, JSON.stringify(Vt)]), o.useEffect(() => {
        we && Y({ navigation_id: we, navigation_name: ut }), !we && la();
      }, [we]), o.useEffect(() => {
        if (!pt) {
          const e3 = Ke || Pe || Me || ot;
          e3 && Ct(e3);
        }
      }, [Ke, Pe, Me, ot]), o.useEffect(() => {
        _e && ht && !ft && le(j.HOME, { replace: true });
      }, [_e]), o.useEffect(() => {
        Te && ne(_.setIsAuthRoute(false));
      }, [Te]), o.useEffect(() => {
        -1 !== tt && pt && Mt && !Qt && (Nt === T.RECORDING ? St ? !Gt || Yt || wt || (Ge ? Ce && ia() : ia()) : ne(_.setLoadingSubPage(false)) : Nt !== T.ON_NOW && Nt !== T.FAVOURITE_CHANNELS && (Ge ? Ce && ne(_.fetchSubPage(qt)) : ne(_.fetchSubPage(qt))));
      }, [pt, Mt, Qt]), o.useEffect(() => {
        l2(-1 !== tt);
      }, [tt]), o.useEffect(() => {
        Ut && W2 < x && (U2(W2 + 1), se(d.TWO));
      }, [Ut]), o.useEffect(() => {
        ze && W2 !== r.INITIAL_RETRY_VALUE && (U2(r.INITIAL_RETRY_VALUE), se(d.POINT_EIGHT));
      }, [ze]), o.useEffect(() => {
        Nt === T.ON_NOW && (!Ce || Rt || kt ? Ce || kt || (Pt && ne(I.fetchEpgChannelsContent()), Pt || je || ia()) : (Ot && ne(I.fetchSubscribedChannels()), Pt && ne(I.fetchEpgChannelsContent()), Ot || Pt || je || ia()));
      }, [It, Lt, je]), o.useEffect(() => {
        Nt === T.FAVOURITE_CHANNELS && Ce && (kt || (Pt ? ne(I.fetchEpgChannelsContent()) : Lt && !Dt && ia()));
      }, [Lt]), o.useEffect(() => {
        ze && ta();
      }, [Nt, ze]);
      const ta = async () => {
        var _a2, _b2;
        if (O(Mt, Ft, Nt) && ((_a2 = ze == null ? void 0 : ze.assets) == null ? void 0 : _a2.length)) {
          const e3 = X([...ze.assets], xt);
          e3 && aa(e3, Nt);
        } else if (O(Mt, Ft, Nt) && 0 === ((_b2 = ze == null ? void 0 : ze.assets) == null ? void 0 : _b2.length)) {
          const e3 = await R({ eventValue: ut, channelsFilters: { isSourceAdult: Ne } }), t3 = e3 && e3.assets, a2 = X([...t3], xt);
          a2 && aa(a2, Nt);
        }
      }, aa = (e3, t3) => {
        e3 > 0 && (Kt.current = setTimeout(() => {
          t3 !== T.ON_NOW && (ne(_.clearSubPage()), ne(_.setLoadingSubPage())), t3 === T.FAVOURITE_CHANNELS ? na() : ne(_.fetchSubPage({ ...qt, nextOffset: 0 }));
        }, e3));
      }, sa = () => !(null == Le && (null == He || je)), na = () => {
        Nt === T.FAVOURITE_CHANNELS && At(true);
      };
      o.useEffect(() => {
        var _a2;
        Nt === T.RECORDING && (wt && ne(_.loadSubPage({ data: ee(wt), id: we, tag: Nt, epgChannelsData: Lt })), Bt && ne(_.apiError(L((_a2 = ce == null ? void 0 : ce.data) == null ? void 0 : _a2.tvCore, Bt))), Yt && ne(_.setLoadingSubPage()));
      }, [wt, Bt, Yt]), o.useEffect(() => {
        var _a2;
        if (Nt === T.FAVOURITE_CHANNELS && !kt && !Pt && Ce) {
          if (Dt && bt && Mt) if (O(Mt, Ft)) {
            const e3 = (_a2 = te(Dt, Gt)) == null ? void 0 : _a2.channels;
            P({ channels: e3, eventValue: ut, channelsFilters: { isSourceAdult: Gt } }).then((e4) => {
              ne(_.loadSubPage({ data: e4, id: we, tag: Nt, epgChannelsData: Lt })), bt && At(false);
            });
          } else ne(_.loadSubPage({ data: te(Dt, Gt), id: we, tag: Nt, epgChannelsData: Lt }));
          Ht && ne(_.apiError(Ht)), vt && ne(_.setLoadingSubPage());
        }
      }, [vt, Dt, Ht, bt, Mt]), ae({ task: () => {
        Nt === T.ON_NOW && (ne(_.clearSubPage()), clearTimeout(Kt.current), ne(_.fetchSubPage({ ...qt, nextOffset: 0 })));
      } });
      const la = () => {
        we = e2 == null ? void 0 : e2.id, we && ne(_.updateSelectedId(we));
      }, ia = () => {
        if (s2) switch (Nt) {
          case T.RECORDING:
            St && ne(Gt ? I.toggleShouldGetAllAdultRecordings(true) : I.toggleShouldGetAllRecordings(true));
            break;
          case T.FAVOURITE_CHANNELS:
            ne(Pt ? I.fetchEpgChannelsContent() : k.fetchFavourites());
            break;
          default:
            if (ne(_.setLoadingSubPage()), Te && !pt) {
              const e3 = { id: we, subType: y.SUBPAGE, isLoggedIn: Ce };
              return void ne(b.fetchComponentMetadata(e3));
            }
            Nt === T.ON_NOW && (Ce && Ot || Pt) ? (Ce && Ot && ne(I.fetchSubscribedChannels()), Pt && ne(I.fetchEpgChannelsContent())) : O(Mt, Ft) && Pt ? ne(I.fetchEpgChannelsContent()) : ne(_.fetchSubPage(qt));
        }
      }, ca = () => {
        $({ navigation_id: we, navigation_name: ut });
      }, oa = { analyticsEvent: Q, extraEventParams: { navigation_id: we, navigation_name: ut } }, ra = () => {
        le(j.HOME);
      }, da = () => Nt === T.WATCHLIST, ga = { selectAll: ea }, ua = () => {
        Zt(true), ne(_.updateAllSelectedAssetsData({ checked: false }));
      }, ha = { assets: at, onCancelClick: ua, setEditButtonVisible: Zt, onSubpageWatchListDeleteSuccess: () => {
        ne(_.clearSubPage()), ne(_.fetchSubPage({ ...qt, nextOffset: 0 })), _t(false);
      }, setDeleteContentLoader: _t };
      return a.jsx(a.Fragment, { children: !(false !== Ge && !Ce || Qt) && a.jsxs(a.Fragment, { children: [!!rt && !mt && a.jsxs(z, { children: [a.jsx(G, { title: ut, itemsLength: rt, beforeBack: ca, enableEditMode: da(), isEditBtnVisible: Xt, setEditButtonVisibility: (e3) => {
        Zt(e3);
      }, translations: ga, onSelectAllClick: ({ event: e3 }) => {
        const { target: { checked: t3 } = {} } = e3;
        ne(_.updateAllSelectedAssetsData({ checked: t3 }));
      }, isSelectAllChecked: at.every((e3) => true === e3.checked), shouldAddSkipContentId: true }), a.jsxs(v, { dataLength: rt + W2, next: ia, hasMore: s2, loader: a.jsx(a.Fragment, {}), scrollThreshold: w2, onScroll: () => {
        se(V(Ut, dt, w2));
      }, className: "hide-scrollbar infinite-scroll-tile-overflow", children: [a.jsx(B, { children: a.jsx(D, { assets: at, ...oa, assetType: Je, tag: Nt, gridType: i, hasHoverEffects: !da() || Xt, inEditMode: da() && !Xt, onAssetEdit: ({ event: e3, itemIndex: t3 }) => {
        if (at && at[t3]) {
          const { target: { checked: a2 } = {} } = e3;
          ne(_.updateAllSelectedAssetsData({ checked: a2, assetsIndex: t3 }));
        }
      }, loading: Jt, referenceId: st }) }), a.jsx(n, { ref: dt })] })] }), Jt && (!rt || mt) && a.jsx(t2, {}), Ut && !rt && !Jt && a.jsxs(z, { children: [a.jsx(G, { title: ut, itemsLength: rt, beforeBack: ca }), a.jsx(n, { className: "screen-center top-spacing", children: a.jsx(H, { fontSizeDesktop: "30px", message: (() => {
        const { httpStatusCode: e3 } = Ut;
        return e3 ? `${e3}: ${Ze}` : Ze;
      })(), retryHandler: ia }) })] }), !rt && !Ut && !Jt && a.jsxs(z, { children: [a.jsx(G, { title: ut, itemsLength: rt }), a.jsx(q, { noDataText: ht && !Et ? et : "", className: "screen-center top-spacing" })] }), !Xt && Nt === T.WATCHLIST && a.jsx(Z, { ...ha })] }) });
    });
  } };
});
