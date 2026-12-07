System.register(["./index-legacy-Bf7P5a3V.js", "./getNumberOfRailsInRow-legacy-BHUBOdVJ.js", "./RailsHeader-legacy-DP-pfZke.js", "./DefaultAssets-legacy-ZdKvkbBx.js", "./actions-legacy-Ce3PK6qb.js", "./getSchedulesRefreshTime-legacy-_c0pu2Yq.js", "./getUpdatedEpgOnNowSchedule-legacy-BED-QyqC.js", "./mapRecordingsToRail-legacy-DEzexr96.js"], function(e, t) {
  "use strict";
  var a, s, n, i, r, l, o, d, c, u, g, h, f, p, E, R, m, _, C, y, N, S, O, v, I, A, H, D, T, L, x, b, j, w, V, k, F, P, U, W, $, G, Y, z, M, q;
  return { setters: [(e2) => {
    a = e2.i, s = e2.k, n = e2.aK, i = e2.r, r = e2.a, l = e2.Q, o = e2.b, d = e2.T, c = e2.c, u = e2.bz, g = e2.d2, h = e2.d3, f = e2.m, p = e2.gq, E = e2.j, R = e2.f3, m = e2.gr, _ = e2.gs, C = e2.y, y = e2.z, N = e2._, S = e2.V, O = e2.W, v = e2.gt, I = e2.gu, A = e2.e$, H = e2.gv, D = e2.dq, T = e2.a0, L = e2.d1, x = e2.d5, b = e2.cY, j = e2.d4;
  }, (e2) => {
    w = e2.g;
  }, (e2) => {
    V = e2.H, k = e2.R, F = e2.a, P = e2.b, U = e2.E;
  }, (e2) => {
    W = e2.b, $ = e2.D;
  }, (e2) => {
    G = e2.a;
  }, (e2) => {
    Y = e2.g;
  }, (e2) => {
    z = e2.g;
  }, (e2) => {
    M = e2.m, q = e2.a;
  }], execute: function() {
    const t2 = (e2) => {
      var _a;
      const t3 = r(), L2 = l(), x2 = o((e3) => e3.category), { selectedCategory: b2 } = x2 || {}, { title: j2 } = b2 || {}, { rail: M2, retryHandler: q2, eventData: K2 = {}, appendItemIdInRoute: Q = true, updateCachedRail: B, shouldAddSkipContentId: J } = e2, { id: X, title: Z, cta: ee, template_id: te, content_details: ae, store_id: se, is_adult: ne, is_portrait: ie } = M2 || {}, { tag: re, end_point: le, type: oe, auth: de, model_type: ce = "", display_type: ue = "", genres: ge = [], rail_type: he = "" } = ae || {}, fe = i.useRef(null), pe = o((e3) => e3.homeRail), Ee = o((e3) => e3.initialConfiguration), Re = o((e3) => e3.cmsTranslation), me = d((_a = Re.data.tvCore) == null ? void 0 : _a.core, "genericErrorWeb"), { railsList: _e, allRailsLoaded: Ce } = pe, ye = _e && _e.find((e3) => e3.id === X), { loading: Ne, data: Se, error: Oe, subType: ve, assetType: Ie, referenceId: Ae, titleOverride: He } = ye || {}, [De, Te] = i.useState(false), [Le, xe] = i.useState(""), be = o((e3) => e3.cmsConfiguration), je = o((e3) => e3.login), we = w(be), [Ve, ke] = i.useState(0), Fe = i.useRef(null), Pe = `${j2}:${Z}`, Ue = { id: X, itemsToShow: we, end_point: le, type: oe, is_adult: ne, store_id: se, tag: re, eventValue: Pe, model_type: ce, display_type: ue, genres: ge, rail_type: he }, { scrollEvent: We, contentEvent: $e, extraEventParams: Ge = {}, railExpandEvent: Ye } = K2, { epgChannels: ze, subscribedChannels: Me, precision: qe } = Ee || {}, { error: Ke, isLoading: Qe } = Me || {}, { error: Be, isLoading: Je } = ze || {}, { isLoggedIn: Xe } = je || {}, Ze = re === f.ON_NOW && (Xe && Ke || Be) || re === f.FAVOURITE_CHANNELS && Be || g(ce, ue) && Be || Oe, et = re === f.ON_NOW && (Xe && Qe || Je) || re === f.FAVOURITE_CHANNELS && Je || g(ce, ue) && Je || Ne, tt = { ...W, initialSlide: Ve }, at = be == null ? void 0 : be.data.modules.recordings;
      i.useEffect(() => () => {
        Fe && Fe.current && clearTimeout(Fe.current);
      }, []), i.useEffect(() => {
        if (_e && _e.length && Ce) {
          const e3 = _e.some((e4) => e4.data && e4.data.length > 0), a2 = _e.some((e4) => e4.error), s2 = e3 || a2;
          t3(c.updateHasAssetsData(s2));
        }
      }, [_e]), i.useEffect(() => {
        if (Se) {
          const e3 = (e4) => {
            Te(e4.flag), xe(e4.id);
          }, t4 = u(e3, 300, { id: X, flag: true }), a2 = u(e3, 300, { id: X, flag: false }), s2 = () => {
            fe.current && (O(fe.current, "mouseover", t4), O(fe.current, "mouseleave", a2), O(fe.current, "focusin", t4), O(fe.current, "focusout", a2));
          };
          return fe.current && (S(fe.current, "mouseover", t4), S(fe.current, "mouseleave", a2), S(fe.current, "focusin", t4), S(fe.current, "focusout", a2)), st(), () => {
            s2();
          };
        }
      }, [Se]);
      const st = async () => {
        if (g(ce, ue, re) && Se.length) {
          const e3 = Y([...Se], qe);
          e3 && nt(e3, re);
        } else if (g(ce, ue, re) && 0 === Se.length) {
          const e3 = await h({ eventValue: Z, channelsFilters: { isSourceAdult: ne } }), t4 = e3 && e3.assets, a2 = Y([...t4], qe);
          a2 && nt(a2, re);
        }
      }, nt = (e3, a2) => {
        e3 > 0 && (Fe.current = setTimeout(() => {
          a2 === f.FAVOURITE_CHANNELS ? B && B() : t3(c.fetchHomeRail({ ...Ue, nextOffset: 0 }));
        }, e3));
      }, it = (e3) => e3 && e3.length > we ? e3.slice(0, we) : e3, rt = () => {
        if (Se == null ? void 0 : Se.length) {
          if (re === f.ON_NOW) {
            const e3 = z(Se);
            return it(e3);
          }
          if (re === f.DISNEY) {
            const e3 = [{ image_url: ee == null ? void 0 : ee.icon, isCustomTile: true, cta: ee }, ...Se];
            return it(e3);
          }
        }
        return it(Se);
      }, lt = rt(), ot = ie && (lt == null ? void 0 : lt.every((e3) => p in e3)), dt = ot ? { ...m, showPortrait: ie } : { ..._ };
      return E.jsxs(E.Fragment, { children: [Se && !!Se.length && !et && E.jsxs(V, { ref: fe, overflowAllowed: true, showPortrait: ot, children: [E.jsx(k, { title: Z, cta: ee, visible: De && Le === X, id: X, subType: ve, railType: te, store_id: se, railExpandEvent: Ye, extraEventParams: Ge, appendItemIdInRoute: Q, auth: de, tag: re, isAdult: ne, rail_type: he, shouldAddSkipContentId: J, titleOverride: He }), E.jsx($, { assets: rt(), sliderSettings: tt, className: "assetWrapper", overflowAllowed: true, railType: te, scrolledEvent: (e3, t4) => {
        We && We({ scroll_type: T(e3), ...Ge }), re !== f.ON_NOW || isNaN(t4) || ke(t4);
      }, analyticsEvent: $e, extraEventParams: Ge, assetType: Ie, gridView: false, tag: re, clickHandler: re !== f.RECORDING && re !== f.ON_NOW || !Se.length ? null : (e3) => {
        var _a2;
        if (!((_a2 = e3 == null ? void 0 : e3.cta) == null ? void 0 : _a2.deeplink)) return;
        if ((e3 == null ? void 0 : e3.show_type) === v) return void L2(e3.cta.deeplink);
        const { showScheduledRecordings: i2 } = be.data.modules.home.recordingRail || {};
        if (i2 && I(at)) {
          const i3 = ((e4) => {
            const t4 = a(s.RECORDINGS) || {}, { adult: i4, channel_id: r3, id: l3, is_adult: o3 } = e4 || {}, d2 = o3 || i4 ? t4 == null ? void 0 : t4.adultParsedRecordings : t4 == null ? void 0 : t4.parsedRecordings, { recorded: c2, scheduled: u2 } = d2 || {}, g2 = (c2 || []).some((e5) => e5.series_id === l3 && e5.channel_id === r3), h2 = (u2 || []).some((e5) => e5.series_id === l3 && e5.channel_id === r3);
            return g2 && h2 ? n.ALL : g2 ? n.RECORDED : h2 ? n.SCHEDULED : void 0;
          })(e3), { RECORDED: r2, SCHEDULED: l2, ALL: o2 } = n;
          if (i3 === o2) {
            const { title: a2, cta: s2 } = e3 || {};
            t3(G.showRecordingsHomeRailModal(true)), t3(G.setRecordingsHomeRailAssetData({ cta: s2, title: a2 }));
          } else if (i3 === r2 || i3 === l2 || e3.content_type !== A.ENTITY_TYPES.SERIES) {
            const t4 = i3 === r2 ? r2 : l2, a2 = e3.content_type === A.ENTITY_TYPES.SERIES, s2 = H({ cta: e3.cta, isRecordingV3Api: I(at), isSeries: a2, type: t4 }), n2 = D(s2.deeplink);
            L2(`/${n2}`);
          }
        } else {
          const t4 = D(e3.cta.deeplink);
          L2(`/${t4}`);
        }
      }, eventValue: Pe, referenceId: re === f.PERSONALISED_RECOMMENDATION && Ae || null, isPortrait: ie, showPortrait: ot }, X)] }), et && E.jsx(R, { ...dt }), !et && Ze && E.jsxs(F, { children: [E.jsx(C, { level: "h2", className: "rail-title", children: E.jsx(P, { id: y(J), tabIndex: 0, children: Z }) }), E.jsx(U, { children: E.jsx(N, { fontSizeDesktop: "30px", message: (() => {
        const { httpStatusCode: e3 } = Ze || {};
        return e3 ? `${e3}: ${me}` : me;
      })(), retryHandler: q2 }) })] })] });
    }, K = e("D", i.memo(t2));
    e("H", (e2) => {
      const t3 = r(), { rail: a2, eventData: s2, pageCategory: n2, shouldAddSkipContentId: l2 } = e2, d2 = o((e3) => e3.homeRail), u2 = o((e3) => e3.cmsConfiguration), h2 = o((e3) => e3.cmsTranslation), p2 = o((e3) => e3.category), R2 = o((e3) => e3.initialConfiguration), m2 = o((e3) => e3.recordings), _2 = o((e3) => e3.favourites), C2 = o((e3) => e3.login), { currentOffsetScheduleData: y2 } = d2, { data: N2 } = y2 || {}, { id: S2, content_details: O2, is_adult: v2, store_id: I2, title: A2 } = a2 || {}, { end_point: H2, type: D2, tag: T2, model_type: V2 = "", display_type: k2 = "", genres: F2 = [], rail_type: P2 = "" } = O2 || {}, { selectedCategory: U2 } = p2 || {}, { title: W2 } = U2 || {}, $2 = w(u2), G2 = `${n2 || W2}:${A2}`, [Y2, z2] = i.useState(true), Q = { id: S2, itemsToShow: $2, end_point: H2, type: D2, is_adult: v2, store_id: I2, tag: T2, eventValue: G2, model_type: V2, display_type: k2, genres: F2, rail_type: P2 }, { subscribedChannels: B, epgChannels: J } = R2 || {}, { data: X, error: Z, isLoading: ee } = B || {}, { error: te, data: ae, isLoading: se } = J || {}, { showScheduledRecordings: ne } = u2.data.modules.home.recordingRail || {}, ie = v2 ? m2 == null ? void 0 : m2.adultData : m2 == null ? void 0 : m2.data, re = v2 ? m2 == null ? void 0 : m2.adultError : m2 == null ? void 0 : m2.error, le = v2 ? m2 == null ? void 0 : m2.adultLoading : m2 == null ? void 0 : m2.loading, oe = v2 ? m2 == null ? void 0 : m2.adultParsedRecordings : m2 == null ? void 0 : m2.parsedRecordings, { recorded: de } = oe || {}, { loading: ce, data: ue, error: ge } = _2 || {}, { isLoggedIn: he } = C2 || {};
      i.useEffect(() => (t3(c.addRailItem(a2)), T2 !== f.ON_NOW && T2 !== f.RECORDING && T2 !== f.FAVOURITE_CHANNELS ? t3(c.fetchHomeRail(Q)) : T2 === f.RECORDING && v2 && (le || ie || fe()), () => {
        t3(c.clearHomeRail(S2));
      }), []), i.useEffect(() => {
        T2 === f.ON_NOW && (!he || ee || se ? he || se || (te && t3(L.fetchEpgChannelsContent()), te || t3(c.fetchHomeRail(Q))) : (Z && t3(L.fetchSubscribedChannels()), te && t3(L.fetchEpgChannelsContent()), Z || te || t3(c.fetchHomeRail(Q))));
      }, [X, ae, he, N2]), i.useEffect(() => {
        T2 === f.FAVOURITE_CHANNELS && (se || (te ? t3(L.fetchEpgChannelsContent()) : ae && !ue && t3(x.fetchFavourites())));
      }, [ae]), i.useEffect(() => {
        var _a;
        if (T2 === f.RECORDING) {
          if (ie) {
            const e3 = ne ? [...ie] : [...de];
            t3(c.getHomeRail({ id: S2, data: M(e3), tag: T2, epgChannelsData: ae }));
          }
          re && t3(c.apiError(S2, b((_a = h2 == null ? void 0 : h2.data) == null ? void 0 : _a.tvCore, re))), le && t3(c.startLoadingHomeRail(S2));
        }
      }, [ie, re, le, de]), i.useEffect(() => {
        var _a;
        if (T2 === f.FAVOURITE_CHANNELS && ae) {
          if (ue && Y2) if (g(V2, k2)) {
            const e3 = (_a = q(ue, v2)) == null ? void 0 : _a.channels;
            j({ channels: e3, eventValue: G2, channelsFilters: { isSourceAdult: v2 } }).then((e4) => {
              t3(c.startLoadingHomeRail(S2)), t3(c.getHomeRail({ id: S2, data: e4, tag: T2, epgChannelsData: ae })), Y2 && z2(false);
            });
          } else t3(c.getHomeRail({ id: S2, data: q(ue, v2), tag: T2, epgChannelsData: ae }));
          ge && t3(c.apiError(S2, ge)), ce && t3(c.startLoadingHomeRail(S2));
        }
      }, [ce, ue, ge, ae, Y2]);
      const fe = () => {
        switch (T2) {
          case f.RECORDING:
            t3(v2 ? L.toggleShouldGetAllAdultRecordings(true) : L.toggleShouldGetAllRecordings(true));
            break;
          case f.FAVOURITE_CHANNELS:
            t3(te ? L.fetchEpgChannelsContent() : x.fetchFavourites());
            break;
          case f.ON_NOW:
            if (Z || te) {
              Z && t3(L.fetchSubscribedChannels()), te && t3(L.fetchEpgChannelsContent());
              break;
            }
          default:
            if (g(V2, k2)) {
              if (te) return void (te && t3(L.fetchEpgChannelsContent()));
              t3(c.fetchHomeRail(Q));
            } else t3(c.fetchHomeRail(Q));
        }
      };
      return E.jsx(K, { rail: a2, retryHandler: fe, eventData: s2, updateCachedRail: () => {
        T2 === f.FAVOURITE_CHANNELS && z2(true);
      }, shouldAddSkipContentId: l2 });
    });
  } };
});
