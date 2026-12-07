System.register(["./index-legacy-Bf7P5a3V.js", "./DefaultAssets-legacy-ZdKvkbBx.js", "./getUpdatedEpgOnNowSchedule-legacy-BED-QyqC.js", "./utils-legacy-DQ2MCdjO.js", "./selected-legacy-BAMk69BN.js", "./ChannelSubscription-legacy-BS_JIm4M.js", "./SingleChannelSubscribeOptions-legacy-CQ-ArLML.js", "./isPlaybackRestricted-legacy-CySjfxGt.js", "./getSchedulesRefreshTime-legacy-_c0pu2Yq.js", "./channelFallbackImg-legacy-Cb5Sc3Pi.js"], function(e, a) {
  "use strict";
  var t, n, i, s, r, o, l, c, d, u, g, p, h, m, f, b, x, y, C, E, w, _, k, T, R, N, v, S, A, I, L, P, O, j, M, D, B, F, z, H, K, U, Y, V, G, W, $, Z, q, Q, J, X, ee, ae, te, ne, ie, se, re, oe, le, ce, de, ue, ge, pe, he, me, fe, be, xe, ye, Ce, Ee, we, _e, ke, Te, Re, Ne, ve, Se, Ae, Ie, Le, Pe, Oe, je, Me, De, Be, Fe, ze, He, Ke, Ue, Ye, Ve, Ge, We, $e, Ze, qe, Qe, Je, Xe, ea, aa, ta, na, ia, sa, ra, oa, la, ca, da, ua, ga, pa, ha, ma, fa, ba, xa, ya, Ca, Ea, wa, _a, ka, Ta, Ra, Na, va, Sa, Aa, Ia, La, Pa, Oa, ja, Ma, Da, Ba, Fa, za, Ha, Ka, Ua, Ya, Va, Ga, Wa, $a, Za, qa, Qa, Ja, Xa, et, at, tt, nt, it, st, rt, ot, lt, ct, dt, ut, gt, pt, ht, mt, ft, bt, xt, yt, Ct, Et, wt, _t, kt, Tt, Rt, Nt, vt, St, At, It, Lt, Pt, Ot, jt, Mt, Dt, Bt, Ft, zt, Ht;
  return { setters: [(e2) => {
    t = e2.u, n = e2.gD, i = e2.p, s = e2.e, r = e2.n, o = e2.s, l = e2.f, c = e2.g, d = e2.bG, u = e2.gE, g = e2.i, p = e2.k, h = e2.gF, m = e2.T, f = e2.aC, b = e2.cO, x = e2.gG, y = e2.gH, C = e2.gI, E = e2.gJ, w = e2.gK, _ = e2.gL, k = e2.gM, T = e2.gN, R = e2.gO, N = e2.b1, v = e2.ar, S = e2.gP, A = e2.gQ, I = e2.fL, L = e2.fM, P = e2.fN, O = e2.fK, j = e2.gR, M = e2.gS, D = e2.gT, B = e2.Z, F = e2.R, z = e2.cd, H = e2.q, K = e2.S, U = e2.gU, Y = e2.Q, V = e2.a, G = e2.b, W = e2.r, $ = e2.gV, Z = e2.am, q = e2.gW, Q = e2.gX, J = e2.gY, X = e2.j, ee = e2.gZ, ae = e2.g_, te = e2.g$, ne = e2.h0, ie = e2.bq, se = e2.dl, re = e2.U, oe = e2.D, le = e2.m, ce = e2.B, de = e2.h1, ue = e2.F, ge = e2.gt, pe = e2.K, he = e2.aS, me = e2.h2, fe = e2.aB, be = e2.x, xe = e2.bp, ye = e2.ay, Ce = e2.dJ, Ee = e2.h3, we = e2.ab, _e = e2.P, ke = e2.h4, Te = e2.bn, Re = e2.$, Ne = e2.h5, ve = e2.ak, Se = e2._, Ae = e2.v, Ie = e2.h6, Le = e2.h7, Pe = e2.h8, Oe = e2.V, je = e2.W, Me = e2.c5, De = e2.fD, Be = e2.w, Fe = e2.bE, ze = e2.cw, He = e2.ej, Ke = e2.h9, Ue = e2.fc, Ye = e2.fd, Ve = e2.fg, Ge = e2.ha, We = e2.gm, $e = e2.cP, Ze = e2.hb, qe = e2.av, Qe = e2.aw, Je = e2.aI, Xe = e2.hc, ea = e2.y, aa = e2.aN, ta = e2.hd, na = e2.he, ia = e2.hf, sa = e2.bo, ra = e2.hg, oa = e2.f9, la = e2.d1, ca = e2.hh, da = e2.hi, ua = e2.aD, ga = e2.bR, pa = e2.hj, ha = e2.cR, ma = e2.ah, fa = e2.hk, ba = e2.dG, xa = e2.hl, ya = e2.hm, Ca = e2.bb, Ea = e2.ba, wa = e2.bA, _a = e2.bB, ka = e2.bC, Ta = e2.hn, Ra = e2.ho, Na = e2.bc, va = e2.b9, Sa = e2.b4, Aa = e2.br, Ia = e2.hp, La = e2.hq, Pa = e2.hr, Oa = e2.ax, ja = e2.hs, Ma = e2.ht, Da = e2.a8, Ba = e2.hu, Fa = e2.a5, za = e2.hv, Ha = e2.hw, Ka = e2.a4, Ua = e2.h, Ya = e2.hx, Va = e2.aE, Ga = e2.hy, Wa = e2.bz, $a = e2.hz, Za = e2.hA, qa = e2.hB, Qa = e2.hC, Ja = e2.hD, Xa = e2.hE, et = e2.hF, at = e2.hG, tt = e2.hH, nt = e2.hI, it = e2.hJ, st = e2.dq, rt = e2.hK, ot = e2.cF, lt = e2.hL, ct = e2.a1, dt = e2.a2, ut = e2.ad, gt = e2.hM, pt = e2.hN, ht = e2.cH, mt = e2.aH, ft = e2.hO, bt = e2.cG, xt = e2.hP, yt = e2.d, Ct = e2.cK, Et = e2.ai;
  }, (e2) => {
    wt = e2.b, _t = e2.D;
  }, (e2) => {
    kt = e2.g;
  }, (e2) => {
    Tt = e2.P, Rt = e2.i, Nt = e2.f, vt = e2.h, St = e2.l, At = e2.c, It = e2.d, Lt = e2.R, Pt = e2.e, Ot = e2.p;
  }, (e2) => {
    jt = e2.s, Mt = e2.g;
  }, (e2) => {
    Dt = e2.C;
  }, (e2) => {
    Bt = e2.a;
  }, (e2) => {
    Ft = e2.i;
  }, (e2) => {
    zt = e2.g;
  }, (e2) => {
    Ht = e2.c;
  }], execute: function() {
    var _a2, _b, _c;
    const Kt = t.section.withConfig({ componentId: "sc-c50531ba-0" })([".hide-overlay{opacity:0;pointer-events:none;transition:opacity 300ms ease;}.show-list-overlay{opacity:1;pointer-events:all;transition:opacity 300ms ease;z-index:", ";}.hide-player-overlay{pointer-events:none;opacity:0;}.message-wrapper{width:60%;margin:0 auto;}.error-message{font-size:", ";text-align:center;padding:15px;}.retry-btn{height:48px;min-width:352px;border-radius:3px;padding:0 10px;font-size:", ";p{text-align:center;width:100%;}}.live{height:85%;}.header-info-bar{z-index:", ";position:relative;}@media (max-width:", "px){.message-wrapper{width:80%;}.error-message{font-size:", ";}.retry-btn{height:40px;min-width:240px;}}@media (max-width:", "px){.message-wrapper{width:100%;}.error-message{font-size:", ";}.retry-btn{min-width:150px;}}"], n.MINI_LIST, i.FORTY, i.EIGHTEEN, n.HEADER_ERROR, s.tabletPortrait, i.THIRTY_TWO, s.mobileLarge, i.title), Ut = e("b", t.button.withConfig({ componentId: "sc-c50531ba-1" })(["padding:15px;cursor:pointer;position:relative;transition:background-color 200ms ease-out;border-radius:50%;display:flex;justify-content:center;align-items:center;background:rgba(252,252,252,0.3);opacity:1;visibility:", ";pointer-events:", ";margin-right:12px;&.transparent{background:transparent;}&:disabled{opacity:0.4;cursor:initial;}&:hover:disabled{background:", ";}"], (e2) => e2.disabled ? "hidden" : "visible", (e2) => e2.disabled ? "none" : "all", r.transparent)), Yt = (e2, a2) => {
      switch (e2) {
        case d.VOD:
          return u.VOD;
        case d.LIVE:
          return a2 ? u.LIVE_CATCHUP : u.LIVE;
        case d.CATCHUP:
          return u.CATCHUP;
        case d.RECORDING:
          return u.RECORDING;
        default:
          return null;
      }
    }, Vt = e("d", (e2 = {}) => {
      var _a3, _b2;
      const a2 = g(p.CMS_TRANSLATION), t2 = g(p.MEDIA_PLAYER), n2 = g(p.PLAYER), { isTimeShiftAvailable: i2 } = (t2 == null ? void 0 : t2.trickplay) || {}, s2 = h(), { selectedAudioTrack: r2 = null, selectedSubtitleTrack: o2 = null, selectedVideoQuality: c2 } = (t2 == null ? void 0 : t2.tracks) || {}, { playbackType: u2 } = n2 || {}, E2 = y(), { playBackInfoResponse: w2, catalogInfoResponse: _2 } = (n2 == null ? void 0 : n2.data) || {}, { channel_number: k2 = null, program_id: T2 = null, season_id: R2 = null, season_number: N2 = null, station_id: v2 = null, episode_name: S2 = null, episode_number: A2 = null, service_items: I2, channel_id: L2, channelType: P2 } = w2 || {}, { age_rating: O2 = null, is_adult: j2 = null, title: M2 = null, metadata: D2, release_year: B2 = null, is_audio: F2 } = _2 || {}, { media_id: z2 = null, service_id: H2 = null } = I2 && I2[0] || {}, K2 = (_b2 = (_a3 = a2 == null ? void 0 : a2.data) == null ? void 0 : _a3.player) == null ? void 0 : _b2.player, U2 = { hdQuality: m(K2, "hdQuality"), fhdQuality: m(K2, "fhdQuality"), autoQuality: m(K2, "autoQuality"), sdQuality: m(K2, "sdQuality"), fourKQuality: m(K2, "4kQuality") }, { hdQuality: Y2, fhdQuality: V2, autoQuality: G2, sdQuality: W2, fourKQuality: $2 } = U2;
      let Z2 = G2;
      if (E2) switch (((E2.getFilteredQualities() || []).find((e3) => e3.id === c2) || {}).title) {
        case C.FOURK:
          Z2 = $2;
          break;
        case C.FULLHD:
          Z2 = V2;
          break;
        case C.HD:
          Z2 = Y2;
          break;
        case C.SD:
          Z2 = W2;
      }
      const q2 = (D2 || []).find((e3) => "genres" === e3.type.toLowerCase()), Q2 = B2 ? B2 + "" : null;
      let J2 = f(L2) && !isNaN(Number(L2)) && Number(L2);
      if (!f(J2)) {
        const e3 = s2.channelId;
        J2 = f(e3) && !isNaN(Number(e3)) && Number(e3);
      }
      return { playback_type: Yt(u2 == null ? void 0 : u2.toLowerCase(), i2), episode_name: S2 || M2, episode_number: A2, episode_id: T2, season_name: null, season_id: R2, season_number: N2, content_channel_id: k2, content_station_id: v2, content_media_id: z2, content_service_id: H2, content_audio_language: r2 || l.KEYWORDS.NONE, content_subtitle_language: o2 || l.KEYWORDS.NONE, content_quality: Z2, content_genre: q2 ? q2.value : null, content_release_year: Q2, content_age_rating: O2, content_is_new: null, content_is_live: u2 === d.LIVE, content_is_adult: j2, content_encoding: null, playback_session_id: (e2 == null ? void 0 : e2.playback_session_id) || x() || null, video_id: z2, station_id: v2, content_item_id: T2, channel_id: f(J2) ? J2 : null, is_audio: F2, channel_type: P2 || (f(k2) ? b.LINEAR : s2.channelType || null), ...e2 };
    }), Gt = e("e", (e2 = {}) => {
      const a2 = g(p.MEDIA_PLAYER), { contentDuration: t2, magentaSeekerValue: n2 } = (a2 == null ? void 0 : a2.durations) || {};
      return { current_playback_time: n2 || 0, playback_duration: Number(t2 || 0), ...e2 };
    }), Wt = (e2) => {
      var _a3;
      const a2 = g(p.PLAYER), t2 = g(p.MEDIA_PLAYER), n2 = g(p.LOGIN), { precision: i2 } = g(p.INITIAL_CONFIGURATION) || {}, { errorCode: s2, errorMessage: r2 } = e2 || {}, { data: u2, playbackType: h2, duplicateError: m2 } = a2 || {}, { playBackInfoResponse: f2, catalogInfoResponse: b2 } = u2 || {}, { durations: x2 } = t2 || {}, { magentaSeekerValue: y2 } = x2 || {}, { title: C2 } = b2 || {}, { hash_id: S2 = "", channel_number: A2, program_id: I2, title_id: L2 = null, service_items: P2 } = f2 || {}, { email: O2, tenant_id: j2, sts_slot: M2 } = n2 && n2.data || {}, D2 = +E({ precision: i2 }), B2 = w(), F2 = `${S2}_${B2}_${D2}`, z2 = isNaN(y2) ? null : y2, H2 = ((_a3 = P2 == null ? void 0 : P2[0]) == null ? void 0 : _a3.media_id) || null, K2 = m2 && m2[s2] || 0, U2 = Gt({ event_value: (s2 == null ? void 0 : s2.toString()) || null, error_code: (s2 == null ? void 0 : s2.toString()) || null, response_msg: r2 });
      ((e3) => {
        const a3 = { ...e3, category: l.CATEGORIES.PLAYER, event_action: c.CONTENT_PLAYBACK_FAILED, label_str: l.LABEL_STR.PLAYER };
        o(a3);
      })(Vt(U2));
      const Y2 = { mediaId: H2, playbackSessionId: F2, playbackType: R(h2), profileIds: O2, stsAccountId: O2, stsDeviceId: N.DEVICE_ID, stsTenantId: j2, timeZone: T() || null, channelNumber: (A2 == null ? void 0 : A2.toString()) || null, clientBuildVersion: N.BUILD_VERSION, device: N.DEVICE_TYPE, errorCode: (s2 == null ? void 0 : s2.toString()) || null, errorMessage: r2, category: l.PLAYER.ERROR_EVENT_NAME, event_action: l.PLAYER.ERROR_EVENT_NAME, errorType: l.PLAYER.ERROR_TYPE, isLiveTv: h2 === d.LIVE, os: v.osName, pageUrl: l.PLAYER.PAGE_URL, playbackId: k(h2, f2) || null, assetId: h2 === d.VOD ? L2 : null, playbackPosition: h2 === d.LIVE ? 0 : z2, programId: I2, startTimeUtc: _({ precision: i2 }), name: C2, deviceType: N.DEVICE_TYPE, duplicateErrorCount: K2, serialNo: B2, logtime: _({ precision: i2 }), slot: M2 };
      o(Y2);
    }, $t = t.div.withConfig({ componentId: "sc-879ec80b-0" })(["height:100%;position:relative;"]), Zt = t.div.withConfig({ componentId: "sc-879ec80b-1" })(["text-align:center;z-index:", ";overflow:hidden;.message-wrapper{width:60%;margin:0 auto;}.error-message{font-size:", ";text-align:center;padding:15px;}.retry-btn{height:48px;min-width:352px;padding:0 10px;}@media (max-width:", "px){.message-wrapper{width:80%;}.error-message{font-size:", ";}.retry-btn{height:40px;min-width:240px;}}@media (max-width:", "px){.message-wrapper{width:100%;}.error-message{font-size:", ";}.retry-btn{min-width:150px;}}"], n.ERROR, i.FORTY, s.tabletPortrait, i.THIRTY_TWO, s.mobileLarge, i.title), qt = e("V", { M3U: "M3U", DASH: "MPEG-DASH" }), Qt = e("g", () => v.osName === S && v.isSafari ? qt.M3U : v.isChrome || v.isFirefox || v.isEdge || v.isEdgeChromium || v.isOpera ? qt.DASH : void 0), Jt = () => ({ _clientId: N.DEVICE_ID, form: "json", schema: "1.0", natco_key: N.NATCO_KEY }), Xt = (e("n", (e2) => {
      const a2 = { client_id: N.DEVICE_ID, media_id: e2.mediaId, natco_key: N.NATCO_KEY, src_format: Qt(), content_type: e2.contentType };
      let t2 = L.MEDIA;
      return t2 = en(t2), O.get(I(t2.url, { params: a2 }), P({ apiDetails: t2 }));
    }), e("o", (e2, a2, t2) => {
      const n2 = { ...Jt(), ...e2 };
      let i2 = L.CLPP.HEARTBEAT_UPDATE;
      return t2.hearBeatUpdateFailureCount === t2.heartBeatRetryCount && (i2 = { ...i2, ...M(i2.url, D.PLAYER_ERROR), type: j.CLPP_HEARTBEAT_UPDATE }), A.get(I(i2.url, { params: n2, baseUrl: a2 }), P({ token: false, isDevice: false, apiDetails: i2 }));
    }), e("u", (e2, a2) => {
      const t2 = { ...Jt(), ...e2 }, n2 = L.CLPP.HEARTBEAT_UNLOCK;
      return A.get(I(n2.url, { params: t2, baseUrl: a2 }), P({ token: false, isDevice: false, apiDetails: n2 }));
    })), en = (e2) => {
      const a2 = g(p.PLAYER), { additionalErrors: t2 } = a2 || {}, { errorCount: n2 } = t2 || {};
      return 1 == n2 && (e2 = { ...e2, ...M(e2.url, D.PLAYER_ERROR), type: j.MEDIA_SELECTOR }), e2;
    };
    let an = null;
    const tn = e("j", (e2) => {
      an = e2;
    }), nn = U([".asset-tile-details{display:none;}.asset-img{margin-bottom:0;}"]), sn = t.div.withConfig({ componentId: "sc-6efe28a3-0" })(["overflow:visible;text-align:left;"]), rn = t.div.withConfig({ componentId: "sc-6efe28a3-1" })(["width:100%;position:absolute;right:0;bottom:0;left:0;transition:opacity 200ms ease;pointer-events:all;cursor:default;height:", ";z-index:", ";overflow:visible;.onnow-rail-header-content{position:relative;left:0;right:0;animation-duration:0.7s;animation-fill-mode:both;animation-name:fadeInUp;bottom:", ";display:flex;flex-direction:column-reverse;overflow:visible;padding-bottom:", ";", "}.slick-slider{width:100%;}.slick-list{margin:", ";}.onnow-rail-header{display:flex;justify-content:space-between;padding:", ";font-weight:700;margin-bottom:", ";}.onnow-rail-title{letter-spacing:2px;text-transform:uppercase;line-height:", ";font-size:", ";}.onnow-rail-close{display:flex;cursor:pointer;justify-content:center;align-items:center;background:none;p{font-size:", ";line-height:", ";margin-right:12px;}}.onnow-close-icon{height:24px;width:24px;}@media (max-width:", "px){.slick-list{margin:", ";}.onnow-rail-header{padding:", ";margin-bottom:", ";}.onnow-rail-title{font-size:", ";line-height:", ";}.onnow-rail-close{p{font-size:", ";line-height:", ";}}}@media (max-width:", "px){.slick-list{margin:", ";}.onnow-rail-header{padding:", ";}.onnow-rail-title{font-size:", ";line-height:", ";}.onnow-close-icon{height:16px;width:16px;}.onnow-rail-close{p{font-size:", ";line-height:", ";}}}"], (e2) => e2.isOnNowRailFocused ? "auto" : "15%", (e2) => e2.isOnNowRailFocused ? B.THREE : B.ONE, (e2) => e2.isOnNowRailFocused ? "0px" : "-20%", (e2) => e2.isOnNowRailFocused ? "16px" : "0", (e2) => !e2.isOnNowRailFocused && nn, F.WEB, F.WEB, z.HEADER_TO_TILES, H.height28, i.heading, i.heading, H.TWENTY_SIX, s.tabletPortrait, F.TABLET, F.TABLET, z.HEADER_TO_TILES, i.EIGHTEEN, H.TWENTY_FOUR, i.EIGHTEEN, H.TWENTY_TWO, K, F.MOBILE, F.MOBILE, i.paragraph, H.height20, i.subHeading, H.height20), on = t.div.withConfig({ componentId: "sc-6efe28a3-2" })(["width:100%;position:absolute;right:0;bottom:0;left:0;z-index:", ";transition:opacity 200ms ease;pointer-events:all;cursor:default;background:", ";height:", ";"], B.TWO, (e2) => e2.isOnNowRailFocused ? "linear-gradient(to bottom, rgba(0, 0, 0, 0) 85%,rgba(0, 0, 0, 0.7) 15%)" : "rgba(0, 0, 0, 0.7)", (e2) => e2.isOnNowRailFocused ? "100%" : "15%"), ln = W.createContext({ zappedProgram: null, abortZap: () => {
    }, zapUp: () => {
    }, zapDown: () => {
    }, playProgram: () => {
    } }), cn = ({ children: e2 }) => {
      var _a3;
      const a2 = Y(), t2 = V(), n2 = G((e3) => e3.playerZapping), i2 = G((e3) => e3.cmsConfiguration), { enabled: s2 } = ((_a3 = i2.data.modules.player) == null ? void 0 : _a3.zapping) || {}, { data: r2 } = n2 || {}, o2 = W.useRef(-1), l2 = W.useRef(0), [c2, d2] = W.useState(null), u2 = W.useRef(null), g2 = W.useRef(null), p2 = W.useCallback(async (e3) => {
        const t3 = r2[e3];
        if ($(Z.PLAYER.BASE)) if (null === u2.current) {
          const { channelNumber: n3 } = h();
          t3 && t3.channel_number !== parseInt(n3) && (u2.current = e3, await q({ navigate: a2, asset: t3 }), u2.current = null), null !== g2.current && (p2(g2.current), g2.current = null);
        } else g2.current = e3;
      }, [r2]), m2 = W.useCallback(Q(p2, 1e3), [p2, r2]), f2 = (e3) => {
        d2(r2[e3]), ae(), l2.current && clearTimeout(l2.current), l2.current = setTimeout(() => {
          te(), clearTimeout(l2.current), l2.current = 0;
        }, 0), m2(e3);
      }, b2 = () => {
        const e3 = y(), a3 = ee(), t3 = e3 == null ? void 0 : e3.timeShiftThresholdReached(ne);
        return t3 && !a3;
      }, x2 = W.useCallback(() => {
        if (r2 == null ? void 0 : r2.length) if (b2()) {
          const e3 = { onContinue: () => {
            C2(r2), t2(ie.updateUiConfig({ switchingChannels: false }));
          }, onCancel: () => {
            t2(ie.updateUiConfig({ switchingChannels: false }));
          } };
          t2(ie.updateUiConfig({ switchingChannels: true, timeShiftMethods: e3 }));
        } else C2(r2);
      }, [r2]), C2 = (e3) => {
        o2.current > 0 ? o2.current-- : o2.current = e3.length - 1, f2(o2.current);
      }, E2 = W.useCallback(() => {
        if (r2 == null ? void 0 : r2.length) if (b2()) {
          const e3 = { onContinue: () => {
            w2(r2), t2(ie.updateUiConfig({ switchingChannels: false }));
          }, onCancel: () => {
            t2(ie.updateUiConfig({ switchingChannels: false }));
          } };
          t2(ie.updateUiConfig({ switchingChannels: true, timeShiftMethods: e3 }));
        } else w2(r2);
      }, [r2]), w2 = (e3) => {
        o2.current < e3.length - 1 ? o2.current++ : o2.current = 0, f2(o2.current);
      }, _2 = W.useCallback(() => m2.cancel(), [m2]), k2 = W.useCallback(async (e3) => {
        r2 && s2 && (o2.current = r2.findIndex((a3) => a3.channel_number === e3.channel_number), d2(r2.length && r2[o2.current])), _2(), u2.current = null, g2.current = null, await q({ navigate: a2, asset: e3 });
      }, [r2]), [T2, R2] = W.useState({ zappedProgram: c2, zapDown: E2, zapUp: x2, abortZap: _2, playProgram: k2 });
      return W.useEffect(() => {
        R2({ zappedProgram: c2, zapDown: E2, zapUp: x2, abortZap: _2, playProgram: k2 });
      }, [c2, E2, x2, _2, k2]), W.useEffect(() => {
        if (r2 && J() && s2) {
          const { channelNumber: e3 } = h(), a3 = parseInt(e3);
          o2.current = r2.findIndex((e4) => e4.channel_number === a3), d2(r2[o2.current]);
        }
      }, [r2]), X.jsx(ln.Provider, { value: T2, children: e2 });
    }, dn = () => {
      var _a3;
      const e2 = Y(), a2 = V(), { playProgram: t2 } = W.useContext(ln), n2 = G((e3) => e3.playerOnNow), i2 = G((e3) => e3.cmsTranslation), s2 = G((e3) => e3.player), r2 = G((e3) => e3.initialConfiguration), { epgChannels: o2, subscribedChannels: l2 } = r2 || {}, { error: c2, isLoading: d2 } = l2 || {}, { error: u2, isLoading: g2 } = o2 || {}, { data: p2 } = s2 || {}, { channel_number: h2 } = (p2 == null ? void 0 : p2.playBackInfoResponse) || {}, { data: f2, error: b2, loading: x2 } = n2 || {}, { assets: C2 } = f2 || {}, E2 = (_a3 = i2.data.player) == null ? void 0 : _a3.player, w2 = i2.data.tvCore, _2 = m(E2, "nowOnTv"), k2 = m(w2 == null ? void 0 : w2.core, "closeOnNowRail"), [T2, R2] = W.useState(null), N2 = c2 || u2 || b2, v2 = d2 || g2 || !c2 && !u2 && x2, [S2, A2] = W.useState(false), [I2, L2] = W.useState(0), P2 = W.useMemo(() => ({ ...wt, initialSlide: I2 }), [I2]), O2 = y(), j2 = W.useRef(null), M2 = W.useMemo(() => {
        if (!(C2 == null ? void 0 : C2.length)) return null;
        const e3 = parseInt(h2), a3 = C2.filter((a4) => a4.channel_number !== e3);
        return (a3 == null ? void 0 : a3.length) ? kt(a3, h2) : null;
      }, [C2, h2]);
      W.useEffect(() => {
        R2(M2);
      }, [M2]);
      const D2 = () => {
        S2 ? B2() : F2(), A2(!S2);
      }, B2 = () => {
        a2(ie.updateUiConfig({ isMiniEpgListVisible: false }));
      }, F2 = () => {
        a2(ie.updateUiConfig({ isMiniEpgListVisible: true }));
      }, z2 = async (n3) => {
        if (!n3) return;
        if (n3.show_type === ge) return void e2(Z.EPG);
        const i3 = ee(), s3 = O2 == null ? void 0 : O2.timeShiftThresholdReached(ne);
        if (s3 && !i3) {
          const e3 = { onContinue: () => {
            t2(n3), a2(ie.updateUiConfig({ switchingChannels: false }));
          }, onCancel: () => {
            a2(ie.updateUiConfig({ switchingChannels: false }));
          } };
          a2(ie.updateUiConfig({ switchingChannels: true, timeShiftMethods: e3 }));
        } else t2(n3);
      }, H2 = W.useMemo(() => ({ sliderSettings: P2, infiniteScroll: false, clickHandler: z2 }), [P2, z2]), { closeButtonText: K2 } = re({ translationKey: ["closeButtonText"], tvCoreTranslations: w2 });
      return X.jsxs(sn, { children: [X.jsx(on, { onClick: D2, isOnNowRailFocused: S2 }), !N2 && !v2 && (T2 == null ? void 0 : T2.length) > 1 && X.jsx(rn, { isOnNowRailFocused: S2, onMouseOver: ae, onMouseOut: te, onFocus: (e3) => {
        e3.preventDefault(), F2(), A2(true);
      }, onKeyDown: (e3) => {
        const { keyCode: a3 } = e3;
        if (document.activeElement !== j2.current && e3.shiftKey && a3 === pe.TAB) {
          const a4 = document.querySelector(".scrubber-container");
          a4 == null ? void 0 : a4.focus(), e3.preventDefault(), B2(), A2(false);
        }
      }, children: X.jsxs(oe, { className: "onnow-rail-header-content", children: [X.jsx(_t, { assets: T2, overflowAllowed: true, ...H2, className: "asset-spacing", gridView: false, tag: le.ON_NOW, scrolledEvent: (e3, a3) => {
        isNaN(a3) || L2(a3);
      } }), S2 && X.jsxs(oe, { className: "onnow-rail-header", children: [X.jsx(oe, { className: "onnow-rail-title", children: _2 }), X.jsxs(ce, { className: "onnow-rail-close", buttonHandler: D2, ariaLabel: K2, onKeyDown: (e3) => {
        const { keyCode: a3 } = e3;
        a3 !== pe.TAB || e3.shiftKey || (e3.preventDefault(), B2(), A2(false));
      }, ref: j2, children: [k2 && X.jsx(de, { children: k2 }), X.jsx(ue, { image: "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3cpath%20d='M21.4261%208.00549C21.7035%208.31307%2021.679%208.78731%2021.3715%209.06474L11.9998%2017.5178L2.6255%209.06481C2.31788%208.78743%202.29337%208.31319%202.57075%208.00557C2.84814%207.69795%203.32238%207.67344%203.63%207.95082L11.9999%2015.4971L20.3668%207.9509C20.6524%207.69328%2021.0817%207.69596%2021.3637%207.94392L21.4261%208.00549Z'%20fill='%23FCFCFC'/%3e%3c/svg%3e", className: "onnow-close-icon", altText: "" })] })] })] }) })] });
    }, un = e("i", se.memo(dn)), gn = t.header.withConfig({ componentId: "sc-14d6f5eb-0" })(["padding:48px 25px 40px 40px;display:flex;justify-content:space-between;width:100%;z-index:", ";position:absolute;.header{display:flex;flex-direction:row;align-items:flex-start;}.subheading{font-size:", ";line-height:48px;margin-left:15px;}.toggle-btn{width:30px;height:30px;padding:2px;}.back-button{background:none;}@media (max-width:", "px){padding:24px 10px 24px 24px;}@media (max-width:", "px){padding:16px 1px 16px 16px;}.header-info{display:flex;flex-direction:row;align-items:center;&.fix{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}}.header-icon{display:flex;justify-content:end;}.resize-icon{padding-left:24px;&:hover{background:", ";}}#mini-epg-btn{&:hover{background:", ";}}.settings-icon{padding:10px;height:50px;width:50px;}.channel-title{margin-left:15px;}.header-channel-title{margin-top:-14px;}"], n.HEADER, i.THIRTY_TWO, s.tabletPortrait, s.mobileLarge, r.transparent, r.transparent), pn = t.section.withConfig({ componentId: "sc-14d6f5eb-1" })(["display:flex;align-items:center;width:100%;.channel-logo{height:32px;width:auto;padding-left:15px;}p{font-size:", ";line-height:", ";margin-left:15px;}.channel-name{line-height:", ";}.age-rating-icons{display:flex;align-items:center;font-size:", ";line-height:", ";img{height:20px;width:20px;}> *{margin-left:6px;&:first-child{margin-left:0;}}}.back-icon{cursor:pointer;}> div > p{margin:4px 4px 4px 28px;&:first-of-type{margin-top:14px;}&:last-child{margin-bottom:28px;}}@media (max-width:", "px){p,.channel-name{font-size:", ";line-height:", ";}.channel-name,.age-rating-icons{margin-left:32px;}}@media (max-width:", "px){.back-icon{width:24px;height:24px;padding:2px;}.age-rating-icons,.channel-name{margin-left:39px;}.channel-logo{height:16px;}p{font-size:", ";line-height:", ";margin-left:0px;}}"], i.THIRTY_TWO, H.height48, H.height40, i.heading, H.height24, s.tabletPortrait, i.title, H.height28, s.mobile, i.title, H.height32), hn = t.section.withConfig({ componentId: "sc-78523cf3-0" })(["width:430px;overflow:auto;position:absolute;right:0;top:0;border:0;bottom:0;padding:20px;opacity:0;pointer-events:none;transition:opacity 300ms ease;background:rgba(0,0,0,0.8);z-index:", ";.loader{height:80%;}.retry-btn{button{width:250px;}}#close-mini-epg{background:none;}@media (max-width:", "px){.retry-btn{button{width:150px;}}}"], B.ZERO, s.mobileLarge), mn = t.div.withConfig({ componentId: "sc-78523cf3-1" })(["display:flex;justify-content:center;align-items:center;margin-bottom:10px;p{font-size:", ";line-height:", ";margin-right:10px;letter-spacing:1.5px;}"], i.title, H.height16), fn = t.div.withConfig({ componentId: "sc-60ca6932-0" })(["button{padding:15px;transition:background 400ms ease-out;cursor:pointer;background:none;width:100%;text-align:left;&:hover,&.selected{background:rgba(68,68,68,0.4);}&.selected{cursor:auto;}.episode-name{font-size:", ";line-height:", ";margin-bottom:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.metadata{padding-top:6px;span{font-size:", ";line-height:", ";opacity:0.6;}}}"], i.heading, H.height28, i.subHeading, H.height24), bn = (e2) => {
      const { data: a2, className: t2 } = e2, n2 = G((e3) => e3.cmsTranslation), { start_time: i2, end_time: s2, ratings: r2, runtime_seconds: o2 = null, release_year: l2 = null } = a2, c2 = o2 || he(i2, s2, me), d2 = c2 && fe(c2) || null, u2 = n2.data.tvCore, { releaseYear: g2, duration: p2, ageRating: h2 } = re({ translationKey: ["releaseYear", "duration", "ageRating"], tvCoreTranslations: u2 });
      return X.jsxs(Tt, { className: `metadata ${t2 || ""}`, children: [l2 && X.jsx(be, { className: "show-bar", text: l2.toString(), ariaLabel: `${g2} : ${l2}`, ariaDescription: g2 }), d2 && X.jsx(be, { className: "show-bar", text: d2, ariaLabel: `${p2} : ${d2}`, ariaDescription: p2 }), r2 && X.jsx(be, { className: "show-bar", text: r2, ariaLabel: `${h2} : ${r2}`, ariaDescription: h2 })] });
    }, xn = e("r", (e2) => {
      var _a3;
      const { redirectedFrom: a2, navigate: t2, playBackInfoResponse: n2, newEpisodeId: i2, fromContentModal: s2 = false, location: r2 } = e2 || {}, { series_id: o2 = "", season_id: l2 = "", program_id: c2 = "", start_time: d2 = "", end_time: u2 = "", channel_number: g2 = "", station_id: p2 = "", channel_id: m2, channelType: b2 } = n2 || {};
      if (t2) if (n2) if (s2 || a2 === xe.DETAILS) {
        const e3 = h(), a3 = f(e3.channelNumber) ? e3.channelNumber : "";
        let n3;
        const x2 = { [ye.START_TIME]: d2 || e3.startTime || "", [ye.END_TIME]: u2 || e3.endTime || "", [ye.CHANNEL_NUMBER]: f(g2) ? g2 : a3, [ye.STATION_ID]: p2 }, y2 = f(m2) ? m2 : e3.channelId || null, C2 = b2 || e3.channelType;
        if (f(y2) && (x2[ye.CHANNEL_ID] = y2), C2 && (x2[ye.CHANNEL_TYPE] = C2), o2 && l2) {
          x2[ye.SEASON] = l2, x2[ye.EPISODE] = i2 || c2;
          const e4 = Ce(x2);
          n3 = `${Z.DETAILS.SERIES}/${o2}?${e4}`;
        } else {
          const e4 = Ce(x2);
          n3 = `${Z.DETAILS.BASE}/${c2}?${e4}`;
        }
        if (s2 || ((_a3 = r2 == null ? void 0 : r2.state) == null ? void 0 : _a3.from) === Ee) t2(n3);
        else {
          t2(-1);
          const e4 = setTimeout(() => {
            t2(n3, { replace: true }), clearTimeout(e4);
          }, 10);
        }
      } else t2(-1);
      else t2(-1);
    }), yn = () => {
      const e2 = Y(), a2 = we(), t2 = G((e3) => e3.playerEpisodesListV2), n2 = G((e3) => e3.player), i2 = G((e3) => e3.cmsTranslation), { data: s2, browserBack: r2 } = n2, { playBackInfoResponse: o2, catalogInfoResponse: l2 } = s2 || {}, { redirectedFrom: c2 } = r2 || {}, { title: d2 } = l2 || {}, { program_id: u2, show_type: g2 } = o2 || {}, { number: p2, episodes: h2 } = t2.data || {}, m2 = p2, f2 = i2.data.tvCore, b2 = (e3, a3) => Rt(e3, a3, m2, g2, d2) || "", { episodeName: x2 } = re({ translationKey: ["episodeName"], tvCoreTranslations: f2 });
      return X.jsx(X.Fragment, { children: h2 && h2.length > 0 && X.jsx(fn, { className: "player-list", children: h2.map((t3, n3) => {
        const { number: i3, name: s3, id: r3 } = t3 || {};
        return X.jsxs(ce, { buttonHandler: () => ((t4) => {
          if (u2 && t4 && u2 === t4) return false;
          const n4 = { redirectedFrom: c2, navigate: e2, playBackInfoResponse: o2, newEpisodeId: t4, fromContentModal: true, location: a2 };
          ke(), xn(n4);
        })(r3), className: r3 === u2 ? "selected" : "", id: `asset-${r3}`, children: [X.jsx(_e, { text: b2(i3, s3), className: "episode-name", ariaLabel: (l3 = s3, ` ${x2} : ${l3}`) }), X.jsx(bn, { data: t3 })] }, n3);
        var l3;
      }) }) });
    }, Cn = (e2, a2) => {
      var _a3, _b2;
      const { seriesId: t2, seasonId: n2, closeHandler: i2, seasonNumber: s2, isAdult: r2 } = e2, o2 = V(), l2 = G((e3) => e3.mediaPlayer), c2 = G((e3) => e3.playerEpisodesListV2), d2 = G((e3) => e3.cmsTranslation), { data: u2, error: g2, loading: p2 } = c2 || {}, { isMiniEpgListVisible: h2 } = (l2 == null ? void 0 : l2.uiConfig) || {}, f2 = m((_a3 = d2.data.detail) == null ? void 0 : _a3.detailPage, "episode"), b2 = m((_b2 = d2.data.tvCore) == null ? void 0 : _b2.core, "genericErrorWeb"), x2 = d2.data.tvCore;
      W.useEffect(() => {
        var _a4;
        u2 && ((_a4 = u2 == null ? void 0 : u2.episodes) == null ? void 0 : _a4.length) && n2 === u2.id || y2();
      }, []);
      const y2 = () => {
        o2(Te.enableLoading()), o2(Te.fetchPlayerEpisodesList(t2, n2, s2, r2));
      }, C2 = { message: Re(g2, b2), retryHandler: y2, fontSizeDesktop: "25px" }, { closeButtonText: E2 } = re({ translationKey: ["closeButtonText"], tvCoreTranslations: x2 });
      return h2 && X.jsxs(hn, { className: "show-list-overlay", ref: a2, onMouseOver: ae, onKeyUp: ae, onKeyDown: (e3) => {
        var _a4, _b3;
        const t3 = (_a4 = a2 == null ? void 0 : a2.current) == null ? void 0 : _a4.querySelector(".player-list"), n3 = t3 == null ? void 0 : t3.querySelectorAll("button");
        if (n3[n3.length - 1] === document.activeElement) {
          e3.preventDefault();
          const t4 = (_b3 = a2 == null ? void 0 : a2.current) == null ? void 0 : _b3.querySelector("#close-mini-epg");
          t4 == null ? void 0 : t4.focus();
        }
      }, children: [X.jsxs(mn, { children: [X.jsx(_e, { text: f2 }), X.jsx(Ut, { onClick: () => {
        i2 && i2(), te(), document.getElementById("mini-epg-btn").focus();
      }, id: "close-mini-epg", children: X.jsx(ue, { image: Ne, altText: `${E2}` }) })] }), p2 && X.jsx(oe, { className: "loader", children: X.jsx(ve, { visible: p2 }) }), g2 && X.jsx(oe, { className: "loader retry-btn", children: X.jsx(Se, { ...C2 }) }), u2 && X.jsx(yn, {})] });
    }, En = W.forwardRef(Cn), wn = e("f", (e2) => e2 ? "hide-overlay" : ""), _n = (e2, a2) => {
      const t2 = g(p.PLAYER), { playBackInfoResponse: n2 } = (t2 == null ? void 0 : t2.data) || {}, { redirectedFrom: i2 } = (t2 == null ? void 0 : t2.browserBack) || {};
      xn({ redirectedFrom: i2, navigate: e2, playBackInfoResponse: n2, location: a2 });
    }, kn = t.button.withConfig({ componentId: "sc-74f36bc3-0" })(["padding:15px;cursor:pointer;transition:background-color 200ms ease-out;border-radius:50%;background:none;img{height:30px;width:30px;}"]), Tn = t.section.withConfig({ componentId: "sc-74f36bc3-1" })(["position:absolute;transition:opacity 400ms ease;-webkit-transition:opacity 400ms ease;border-radius:3px;box-shadow:0 4px 8px 0 rgba(0,0,0,0.5);right:16px;transform:translateX(-50%);border-radius:12px;.section-inside{z-index:", ";padding:8px;padding-left:24px;position:relative;background-color:", ";border-radius:12px;}&.hide{display:none;pointer-events:none;}.next-drop{display:flex;flex-direction:row;min-width:319px;min-height:216px;background-color:", ";}.dropdown{max-height:120px;background-color:", ";overflow:auto;}@media (max-width:", "px){right:-84px;}@media (max-width:", "px){.section-inside{padding:0px 15px;}left:0px;right:0px;bottom:70px;width:fit-content;}@media (max-width:", "px){.section-inside{padding:0px 15px;}left:3px;right:0px;bottom:55px;width:290px;}"], B.NINE_THOUSAND_NINE_HUNDRED_NINTY_NINE, r.black, r.black, r.black, s.tabletPortrait, s.mobileLarge, s.mobile), Rn = t.div.withConfig({ componentId: "sc-74f36bc3-2" })(["display:flex;flex-direction:row;align-items:center;justify-content:space-between;background:none;&.player-playback-speed{> label{max-width:130px;p{overflow:auto;white-space:normal;word-break:break-word;overflow-wrap:break-word;hyphens:auto;}}li{a{display:block;}}}.player-setting-title{font-size:", ";line-height:", ";white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:", ";}&.subtitles-row{padding-bottom:0;}.dropdown-text-wrapper{display:flex;flex-direction:row;align-items:center;justify-content:flex-end;padding:16px;background:none;&:active{background:none;}}.selected-dropdown-text{font-size:", ";line-height:", ";padding-right:12px;margin:0;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:", ";}.selected-dropdown-icon{height:24px;width:24px;cursor:pointer;}.dropdown-icon{background:none;}.dropdown{width:100%;z-index:", ";ul{padding:16px 0;}li{padding:0 32px;font-size:", ";line-height:", ";font-family:", ";cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}}@media (max-width:", "px){.player-setting-title{font-size:", ";line-height:", ";}.selected-dropdown-text{font-size:", ";line-height:", ";}}@media (max-width:", "px){.dropdown-text-wrapper{border-radius:0%;margin-right:0px;}}"], i.heading, H.TWENTY_SIX, Ae.bold, i.heading, H.TWENTY_SIX, Ae.regular, n.FOOTER_BOTTOM.DROPDOWN, i.subHeading, H.height40, Ae.medium, s.mobile, i.subHeading, H.height20, i.subHeading, H.height20, s.mobileLarge), Nn = t.label.withConfig({ componentId: "sc-74f36bc3-3" })(["margin-right:20px;"]), vn = t.section.withConfig({ componentId: "sc-74f36bc3-4" })(["justify-content:flex-start;position:relative;box-sizing:border-box;border-radius:3px;display:block;.dropup-content{top:0px;display:block;position:fixed;z-index:", ";max-height:50vh;box-shadow:0 -4px 8px 0 rgb(0 0 0 / 50%);min-width:319px;min-height:216px;background-color:", ";left:-2px;border-radius:12px;font-size:", ";line-height:", ";height:100%;width:100%;.selected{opacity:1;}li{justify-content:space-between;padding:0 24px;opacity:0.5;font-family:", ";font-size:", ";img{margin-left:12px;}}p{font-family:", ";font-size:", ";line-height:", ";}@media (max-width:", "px){max-width:350px;left:-4px;li{font-size:", ";}p{font-size:", ";line-height:", ";}button{background:none;}}}"], n.FOOTER_BOTTOM.DROPDOWN, r.black, i.heading, H.height26, Ae.regular, i.heading, Ae.bold, i.heading, H.height26, s.mobileLarge, i.subHeading, i.subHeading, H.height20), Sn = { aar: "Afar", abk: "Abkhazian", ace: "Achinese", ach: "Acoli", ada: "Adangme", ady: "Adyghe; Adygei", afa: "Afro-Asiatic languages", afh: "Afrihili", afr: "Afrikaans", ain: "Ainu", aka: "Akan", akk: "Akkadian", alb: "Albanian", ale: "Aleut", alg: "Algonquian languages", alt: "Southern Altai", amh: "Amharic", ang: "Name, Old (ca.450-1100)", anp: "Angika", apa: "Apache languages", ara: "Arabic", arc: "Official Aramaic (700-300 BCE); Imperial Aramaic (700-300 BCE)", arg: "Aragonese", arm: "Armenian", arn: "Mapudungun; Mapuche", arp: "Arapaho", art: "Artificial languages", arw: "Arawak", asm: "Assamese", ast: "Asturian; Bable; Leonese; Asturleonese", ath: "Athapascan languages", aus: "Australian languages", ava: "Avaric", ave: "Avestan", awa: "Awadhi", aym: "Aymara", aze: "Azerbaijani", bad: "Banda languages", bai: "Bamileke languages", bak: "Bashkir", bal: "Baluchi", bam: "Bambara", ban: "Balinese", baq: "Basque", bas: "Basa", bat: "Baltic languages", bej: "Beja; Bedawiyet", bel: "Belarusian", bem: "Bemba", ben: "Bengali", ber: "Berber languages", bho: "Bhojpuri", bih: "Bihari languages", bik: "Bikol", bin: "Bini; Edo", bis: "Bislama", bla: "Siksika", bnt: "Bantu languages", bos: "Bosnian", bra: "Braj", bre: "Breton", btk: "Batak languages", bua: "Buriat", bug: "Buginese", bul: "Bulgarian", bur: "Burmese", byn: "Blin; Bilin", cad: "Caddo", cai: "Central American Indian languages", car: "Galibi Carib", cat: "Catalan; Valencian", cau: "Caucasian languages", ceb: "Cebuano", cel: "Celtic languages", cha: "Chamorro", chb: "Chibcha", che: "Chechen", chg: "Chagatai", chi: "Chinese", chk: "Chuukese", chm: "Mari", chn: "Chinook jargon", cho: "Choctaw", chp: "Chipewyan; Dene Suline", chr: "Cherokee", chu: "Church Slavic; Old Slavonic; Church Slavonic; Old Bulgarian; Old Church Slavonic", chv: "Chuvash", chy: "Cheyenne", cmc: "Chamic languages", cnr: "Montenegrin", cop: "Coptic", cor: "Cornish", cos: "Corsican", cpe: "Creoles and pidgins, Name based", cpf: "Creoles and pidgins, French-based", cpp: "Creoles and pidgins, Portuguese-based", cre: "Cree", crh: "Crimean Tatar; Crimean Turkish", crp: "Creoles and pidgins", csb: "Kashubian", cus: "Cushitic languages", cze: "Czech", dak: "Dakota", dan: "Danish", dar: "Dargwa", day: "Land Dayak languages", del: "Delaware", den: "Slave (Athapascan)", dgr: "Dogrib", din: "Dinka", div: "Divehi; Dhivehi; Maldivian", doi: "Dogri", dra: "Dravidian languages", dsb: "Lower Sorbian", dua: "Duala", dum: "Dutch, Middle (ca.1050-1350)", dut: "Dutch; Flemish", dyu: "Dyula", dzo: "Dzongkha", efi: "Efik", egy: "Egyptian (Ancient)", eka: "Ekajuk", elx: "Elamite", eng: "English", en: "English", enm: "Name, Middle (1100-1500)", epo: "Esperanto", est: "Estonian", ewe: "Ewe", ewo: "Ewondo", fan: "Fang", fao: "Faroese", fat: "Fanti", fij: "Fijian", fil: "Filipino; Pilipino", fin: "Finnish", fiu: "Finno-Ugrian languages", fon: "Fon", fre: "French", fr: "French", frm: "French, Middle (ca.1400-1600)", fro: "French, Old (842-ca.1400)", frr: "Northern Frisian", frs: "Eastern Frisian", fry: "Western Frisian", ful: "Fulah", fur: "Friulian", gaa: "Ga", gay: "Gayo", gba: "Gbaya", gem: "Germanic languages", geo: "Georgian", ger: "German", de: "German", deu: "German", gez: "Geez", gil: "Gilbertese", gla: "Gaelic; Scottish Gaelic", gle: "Irish", glg: "Galician", glv: "Manx", gmh: "German, Middle High (ca.1050-1500)", goh: "German, Old High (ca.750-1050)", gon: "Gondi", gor: "Gorontalo", got: "Gothic", grb: "Grebo", grc: "Greek, Ancient (to 1453)", gre: "Greek, Modern (1453-)", grn: "Guarani", gsw: "Swiss German; Alemannic; Alsatian", guj: "Gujarati", gwi: "Gwichin", hai: "Haida", hat: "Haitian; Haitian Creole", hau: "Hausa", haw: "Hawaiian", heb: "Hebrew", her: "Herero", hil: "Hiligaynon", him: "Himachali languages; Western Pahari languages", hin: "Hindi", hit: "Hittite", hmn: "Hmong; Mong", hmo: "Hiri Motu", hrv: "Croatian", hsb: "Upper Sorbian", hun: "Hungarian", hup: "Hupa", iba: "Iban", ibo: "Igbo", ice: "Icelandic", ido: "Ido", iii: "Sichuan Yi; Nuosu", ijo: "Ijo languages", iku: "Inuktitut", ile: "Interlingue; Occidental", ilo: "Iloko", ina: "Interlingua (International Auxiliary Language Association)", inc: "Indic languages", ind: "Indonesian", ine: "Indo-European languages", inh: "Ingush", ipk: "Inupiaq", ira: "Iranian languages", iro: "Iroquoian languages", ita: "Italian", jav: "Javanese", jbo: "Lojban", jpn: "Japanese", jpr: "Judeo-Persian", jrb: "Judeo-Arabic", kaa: "Kara-Kalpak", kab: "Kabyle", kac: "Kachin; Jingpho", kal: "Kalaallisut; Greenlandic", kam: "Kamba", kan: "Kannada", kar: "Karen languages", kas: "Kashmiri", kau: "Kanuri", kaw: "Kawi", kaz: "Kazakh", kbd: "Kabardian", kha: "Khasi", khi: "Khoisan languages", khm: "Central Khmer", kho: "Khotanese; Sakan", kik: "Kikuyu; Gikuyu", kin: "Kinyarwanda", kir: "Kirghiz; Kyrgyz", kmb: "Kimbundu", kok: "Konkani", kom: "Komi", kon: "Kongo", kor: "Korean", kos: "Kosraean", kpe: "Kpelle", krc: "Karachay-Balkar", krl: "Karelian", kro: "Kru languages", kru: "Kurukh", kua: "Kuanyama; Kwanyama", kum: "Kumyk", kur: "Kurdish", kut: "Kutenai", lad: "Ladino", lah: "Lahnda", lam: "Lamba", lao: "Lao", lat: "Latin", lav: "Latvian", lez: "Lezghian", lim: "Limburgan; Limburger; Limburgish", lin: "Lingala", lit: "Lithuanian", lol: "Mongo", loz: "Lozi", ltz: "Luxembourgish; Letzeburgesch", lua: "Luba-Lulua", lub: "Luba-Katanga", lug: "Ganda", lui: "Luiseno", lun: "Lunda", luo: "Luo (Kenya and Tanzania)", lus: "Lushai", mac: "Macedonian", mad: "Madurese", mag: "Magahi", mah: "Marshallese", mai: "Maithili", mak: "Makasar", mal: "Malayalam", man: "Mandingo", mao: "Maori", map: "Austronesian languages", mar: "Marathi", mas: "Masai", may: "Malay", mdf: "Moksha", mdr: "Mandar", men: "Mende", mga: "Irish, Middle (900-1200)", mic: "Mikmaq; Micmac", min: "Minangkabau", mis: "Uncoded languages", mkh: "Mon-Khmer languages", mlg: "Malagasy", mlt: "Maltese", mnc: "Manchu", mni: "Manipuri", mno: "Manobo languages", moh: "Mohawk", mon: "Mongolian", mos: "Mossi", mul: "Multiple languages", mun: "Munda languages", mus: "Creek", mwl: "Mirandese", mwr: "Marwari", myn: "Mayan languages", myv: "Erzya", nah: "Nahuatl languages", nai: "North American Indian languages", nap: "Neapolitan", nau: "Nauru", nav: "Navajo; Navaho", nbl: "Ndebele, South; South Ndebele", nde: "Ndebele, North; North Ndebele", ndo: "Ndonga", nds: "Low German; Low Saxon; German, Low; Saxon, Low", nep: "Nepali", new: "Nepal Bhasa; Newari", nia: "Nias", nic: "Niger-Kordofanian languages", niu: "Niuean", nno: "Norwegian Nynorsk; Nynorsk, Norwegian", nob: "Bokm\xE5l, Norwegian; Norwegian Bokm\xE5l", nog: "Nogai", non: "Norse, Old", nor: "Norwegian", nqo: "NKo", nso: "Pedi; Sepedi; Northern Sotho", nub: "Nubian languages", nwc: "Classical Newari; Old Newari; Classical Nepal Bhasa", nya: "Chichewa; Chewa; Nyanja", nym: "Nyamwezi", nyn: "Nyankole", nyo: "Nyoro", nzi: "Nzima", oci: "Occitan (post 1500)", oji: "Ojibwa", ori: "Oriya", orm: "Oromo", osa: "Osage", oss: "Ossetian; Ossetic", ota: "Turkish, Ottoman (1500-1928)", oto: "Otomian languages", paa: "Papuan languages", pag: "Pangasinan", pal: "Pahlavi", pam: "Pampanga; Kapampangan", pan: "Panjabi; Punjabi", pap: "Papiamento", pau: "Palauan", peo: "Persian, Old (ca.600-400 B.C.)", per: "Persian", phi: "Philippine languages", phn: "Phoenician", pli: "Pali", pol: "Polish", pon: "Pohnpeian", por: "Portuguese", pra: "Prakrit languages", pro: "Proven\xE7al, Old (to 1500); Occitan, Old (to 1500)", pus: "Pushto; Pashto", "qaa-qtz": "Reserved for local use", qaa: "Reserved for local use", que: "Quechua", raj: "Rajasthani", rap: "Rapanui", rar: "Rarotongan; Cook Islands Maori", roa: "Romance languages", roh: "Romansh", rom: "Romany", rum: "Romanian; Moldavian; Moldovan", run: "Rundi", rup: "Aromanian; Arumanian; Macedo-Romanian", rus: "Russian", sad: "Sandawe", sag: "Sango", sah: "Yakut", sai: "South American Indian languages", sal: "Salishan languages", sam: "Samaritan Aramaic", san: "Sanskrit", sas: "Sasak", sat: "Santali", scn: "Sicilian", sco: "Scots", sel: "Selkup", sem: "Semitic languages", sga: "Irish, Old (to 900)", sgn: "Sign Languages", shn: "Shan", sid: "Sidamo", sin: "Sinhala; Sinhalese", sio: "Siouan languages", sit: "Sino-Tibetan languages", sla: "Slavic languages", slo: "Slovak", slv: "Slovenian", sma: "Southern Sami", sme: "Northern Sami", smi: "Sami languages", smj: "Lule Sami", smn: "Inari Sami", smo: "Samoan", sms: "Skolt Sami", sna: "Shona", snd: "Sindhi", snk: "Soninke", sog: "Sogdian", som: "Somali", son: "Songhai languages", sot: "Sotho, Southern", spa: "Spanish; Castilian", srd: "Sardinian", srn: "Sranan Tongo", srp: "Serbian", srr: "Serer", ssa: "Nilo-Saharan languages", ssw: "Swati", suk: "Sukuma", sun: "Sundanese", sus: "Susu", sux: "Sumerian", swa: "Swahili", swe: "Swedish", syc: "Classical Syriac", syr: "Syriac", sqi: "Albanian", tah: "Tahitian", tai: "Tai languages", tam: "Tamil", tat: "Tatar", tel: "Telugu", tem: "Timne", ter: "Tereno", tet: "Tetum", tgk: "Tajik", tgl: "Tagalog", tha: "Thai", tib: "Tibetan", tig: "Tigre", tir: "Tigrinya", tiv: "Tiv", tkl: "Tokelau", tlh: "Klingon; tlhIngan-Hol", tli: "Tlingit", tmh: "Tamashek", tog: "Tonga (Nyasa)", ton: "Tonga (Tonga Islands)", tpi: "Tok Pisin", tsi: "Tsimshian", tsn: "Tswana", tso: "Tsonga", tuk: "Turkmen", tum: "Tumbuka", tup: "Tupi languages", tur: "Turkish", tut: "Altaic languages", tvl: "Tuvalu", twi: "Twi", tyv: "Tuvinian", udm: "Udmurt", uga: "Ugaritic", uig: "Uighur; Uyghur", ukr: "Ukrainian", uk: "Ukrainian", umb: "Umbundu", und: "Undetermined", urd: "Urdu", uzb: "Uzbek", vai: "Vai", ven: "Venda", vie: "Vietnamese", vol: "Volap\xFCk", vot: "Votic", wak: "Wakashan languages", wal: "Wolaitta; Wolaytta", war: "Waray", was: "Washo", wel: "Welsh", wen: "Sorbian languages", wln: "Walloon", wol: "Wolof", xal: "Kalmyk; Oirat", xho: "Xhosa", yao: "Yao", yap: "Yapese", yid: "Yiddish", yor: "Yoruba", ypk: "Yupik languages", zap: "Zapotec", zbl: "Blissymbols; Blissymbolics; Bliss", zen: "Zenaga", zgh: "Standard Moroccan Tamazight", zha: "Zhuang; Chuang", znd: "Zande languages", zul: "Zulu", zun: "Zuni", zxx: "No linguistic content; Not applicable", zza: "Zaza; Dimili; Dimli; Kirdki; Kirmanjki; Zazaki", pl: "Polish", hr: "Croatian" }, An = (e2, a2) => {
      if (!e2) return "";
      const t2 = `language${Ie(e2.code)}`;
      return a2 && a2[t2] || e2.name || "";
    }, In = "main", Ln = "alternative", Pn = "ec-3", On = "mp4", jn = (e2, a2, t2) => {
      const { label: n2, renditions: i2, channelsCount: s2, kind: r2 } = e2 || {};
      let o2 = n2 || a2;
      return r2 ? r2 === In ? o2 = Dn(o2, t2) : r2 === Ln && (o2 = Bn(o2, t2)) : (i2 == null ? void 0 : i2.length) && s2 && (o2 = Mn(i2, s2, o2, t2)), o2;
    }, Mn = (e2, a2, t2, n2) => {
      const i2 = e2[0];
      return i2.codec.includes(On) && 2 === a2 ? Dn(t2, n2) : i2.codec.includes(Pn) && a2 > 2 ? Bn(t2, n2) : t2;
    }, Dn = (e2, a2) => `${e2} ${m(a2, "audioTypeStereo")}`, Bn = (e2, a2) => `${e2} ${m(a2, "audioTypeDolby")}`, Fn = (e2, a2) => {
      const { id: t2, language: n2, label: i2, kind: s2, channelsCount: r2, renditions: o2 } = a2 || {};
      return { title: e2, id: t2, language: n2, label: i2, kind: s2, channelsCount: r2, renditions: o2 };
    }, zn = (e2) => {
      const a2 = Gt(e2);
      return Vt(a2);
    }, Hn = e("m", () => {
      let e2 = true;
      return Le() === Pe.mediaKind && (e2 = false), e2;
    }), Kn = t.div.withConfig({ componentId: "sc-42e0c7a1-0" })(["position:absolute;background:rgba(38,38,38,0.96);box-shadow:0 4px 8px 0 rgba(0,0,0,0.5);border-radius:3px;width:max-content;.dropdown-header{display:flex;flex-direction:row;justify-content:flex-start;padding-left:24px;padding-top:24px;}.back-arrow{height:24px;width:24px;padding-right:12px;cursor:pointer;}button{background:none;}@media (max-width:", "px){.tick{height:12px;width:12px;}.title{padding:8px 8px 8px 2px;}.back-button{margin-right:0px;}.dropdown-header{padding-left:12px;}.back-arrow{height:16px;width:16px;padding-right:0px;}}"], s.mobileLarge), Un = (e2, a2) => {
      const { data: t2, selectedId: n2, dropDownClassName: i2, onItemClick: s2, isVisible: r2, closeOnOutsideClick: o2 = true, onClose: l2, selectImg: c2, title: d2 } = e2 || {}, u2 = G((e3) => e3.cmsTranslation).data.tvCore, [g2, p2] = W.useState(-1), h2 = (e3) => {
        e3.target && a2.current && !a2.current.contains(e3.target) && l2();
      };
      W.useEffect(() => {
        if (o2 && v.isBrowser && a2 && a2.current) return Oe(window, "click", h2), () => {
          je(window, "click", h2);
        };
      }, [o2]), W.useEffect(() => {
        a2.current && a2.current[g2] && a2.current[g2].focus();
      }, [g2]);
      const { backButtonText: m2 } = re({ translationKey: ["backButtonText"], tvCoreTranslations: u2 });
      return r2 && X.jsxs(Kn, { className: i2, children: [d2 && X.jsxs(oe, { className: "dropdown-header", children: [X.jsx(ce, { buttonHandler: l2, ariaLabel: m2, className: "back-button", onKeyDown: (e3) => {
        const { keyCode: a3, shiftKey: t3 } = e3;
        a3 === pe.TAB && t3 && (e3.preventDefault(), p2(0));
      }, ariaDescribedby: "title", children: X.jsx(ue, { image: Me, className: "back-arrow", altText: "" }) }), X.jsx(_e, { text: d2, className: "title", id: "title" })] }), X.jsx(De, { role: Be.ROLE_MENU, children: t2.map((e3, i3) => {
        const { title: r3, id: o3, image: d3, enable: u3 = true } = e3;
        return u3 && X.jsxs(Fe, { className: n2 === o3 ? "selected" : "unselected", clickHandler: (a3) => s2(e3, a3, i3), role: Be.ROLE_OPTION, ariaSelected: n2 === o3, onKeyDown: (a3) => ((e4, a4, n3) => {
          const { keyCode: i4, shiftKey: r4 } = a4;
          i4 === pe.ENTER ? s2 && s2(e4, a4, n3) : i4 !== pe.TAB || r4 ? i4 !== pe.ARROW_UP || r4 ? i4 !== pe.ARROW_DOWN || r4 ? r4 && p2(-1) : p2(Math.min(g2 + 1, (t2 == null ? void 0 : t2.length) - 1)) : p2(Math.max(g2 - 1, 0)) : l2 && l2();
        })(e3, a3, i3), tabIndex: 0, ref: (e4) => {
          a2.current || (a2.current = []), a2.current[i3] = e4, i3 === g2 && e4 && e4.focus();
        }, children: [d3 && X.jsx(ue, { image: d3 }), r3, c2 && n2 === o3 && X.jsx(ue, { image: c2, height: "16px", width: "16px", className: "tick" })] }, o3);
      }) })] });
    }, Yn = W.forwardRef(Un), Vn = (e2, a2) => {
      var _a3;
      const t2 = G((e3) => e3.cmsTranslation), n2 = G((e3) => e3.mediaPlayer), i2 = (_a3 = t2.data.player) == null ? void 0 : _a3.player, { audioTracks: s2, selectedAudioTrack: r2 } = (n2 == null ? void 0 : n2.tracks) || {}, d2 = { language: m(i2, "language"), none: m(i2, "none") }, { language: u2, none: g2 } = d2, p2 = W.useRef(null), [h2, f2] = W.useState(false), [b2, x2] = W.useState(g2), [C2, E2] = W.useState("0"), [w2, _2] = W.useState([]), k2 = V(), T2 = y(), { tabIndex: R2 } = e2;
      W.useEffect(() => {
        s2 && s2.length && N2();
      }, [s2]);
      const N2 = () => {
        if (!s2 || !(s2 == null ? void 0 : s2.length)) return void _2([]);
        const e3 = ((e4, a3, t3 = true, n3) => {
          const i3 = [];
          return (e4 || []).forEach((e5) => {
            const { language: s3 } = e5 || {}, r3 = An({ code: s3, name: Sn[s3] }, a3);
            if ((i3 || []).find((e6) => e6.language === s3)) {
              if (t3) {
                const t4 = jn(e5, r3, a3), n4 = Fn(t4, e5);
                i3.push(n4);
              } else if (e5.id === n3) {
                const t4 = i3.findIndex((e6) => e6.language === s3);
                if (-1 !== t4) {
                  const n4 = jn(e5, r3, a3), s4 = Fn(n4, e5);
                  i3[t4] = s4;
                }
              }
            } else {
              const a4 = Fn(r3, e5);
              i3.push(a4);
            }
          }), (i3 || []).filter((e5) => e5.title);
        })(s2, i2, Hn(), r2);
        if (r2) {
          const a3 = (e3 || []).find((e4) => e4.id === r2);
          a3 && (x2(a3.title), E2(a3.id));
        }
        _2(e3);
      }, v2 = () => {
        f2(false);
      }, S2 = (e3) => {
        const a3 = zn({ updated_content_audio_language: e3.id || l.KEYWORDS.NONE });
        r2 !== e3.id && (((e4) => {
          const a4 = { ...e4, category: l.CATEGORIES.PLAYER, event_action: c.CONTENT_AUDIO_UPDATED, label_str: l.LABEL_STR.PLAYER };
          o(a4);
        })(a3), k2(ie.updateTracks({ selectedAudioTrack: e3.id })), T2.setAudioTrack(e3.id));
      }, { handleKeyDown: A2, focusedIndex: I2 } = ze({ data: w2, selectedId: C2 }), L2 = { data: w2, onItemClick: (e3) => {
        v2(), x2(e3.title), E2(e3.id), S2(e3), te();
      }, dropDownClassName: "dropdown dropup-content", isVisible: h2, onClose: v2, ref: p2, selectedId: C2, selectImg: jt, title: u2, focusedIndex: I2 - 1, handleKeyDown: A2 };
      return X.jsxs(Rn, { className: "player-audio", children: [X.jsx(Nn, { htmlFor: b2, children: X.jsx(_e, { text: u2, className: "player-setting-title" }) }), X.jsxs(vn, { className: "option-section", ref: p2, children: [X.jsxs(ce, { className: "dropdown-text-wrapper", buttonHandler: () => {
        f2(!h2);
      }, id: b2, ariaLabel: `${u2} ${b2}`, ariaHasPopUp: true, ref: a2, tabIndex: R2, children: [X.jsx(_e, { text: b2, className: "selected-dropdown-text" }), w2 && w2.length > 0 && X.jsx(ue, { image: He, className: "selected-dropdown-icon", altText: "" })] }), (w2 == null ? void 0 : w2.length) > 0 && X.jsx(Yn, { ...L2 })] })] });
    }, Gn = W.forwardRef(Vn), Wn = e("l", (e2, a2, t2 = true) => {
      const n2 = [];
      return (e2 || []).forEach((e3) => {
        const { label: i2, language: s2, kind: r2 } = e3 || {}, o2 = An({ code: s2, name: Sn[s2] }, a2), l2 = (n2 || []).find((e4) => e4.language === s2);
        if (l2) {
          const s3 = l2.label || Zn(o2, l2 == null ? void 0 : l2.kind, a2);
          if (l2.title = s3, t2) {
            const t3 = i2 || Zn(o2, r2, a2), s4 = $n(t3, e3);
            n2.push(s4);
          }
        } else {
          const a3 = $n(o2, e3);
          n2.push(a3);
        }
      }), (n2 || []).filter((e3) => e3.title);
    }), $n = (e2, a2) => {
      const { id: t2, language: n2, kind: i2, label: s2 } = a2 || {};
      return { title: e2, id: t2, language: n2, kind: i2, label: s2 };
    }, Zn = (e2, a2, t2) => {
      if (!a2) return e2;
      const n2 = m(t2, "subtitleTypeSubtitle"), i2 = m(t2, "subtitleTypeCaption");
      return "subtitle" === a2 ? `${e2} ${n2}` : "caption" === a2 ? `${e2} ${i2}` : void 0;
    }, qn = (e2) => {
      var _a3;
      const a2 = G((e3) => e3.cmsTranslation), t2 = G((e3) => e3.mediaPlayer), n2 = (_a3 = a2.data.player) == null ? void 0 : _a3.player, { subtitleTracks: i2, selectedSubtitleTrack: s2 } = (t2 == null ? void 0 : t2.tracks) || {}, r2 = { subtitle: m(n2, "subtitle"), noSubtitleAvailable: m(n2, "noSubtitleAvailable"), none: m(n2, "none") }, { subtitle: d2, noSubtitleAvailable: u2, none: h2 } = r2, f2 = W.useRef(null), [b2, x2] = W.useState(false), [C2, E2] = W.useState(h2), [w2, _2] = W.useState("0"), [k2, T2] = W.useState([]), R2 = V(), N2 = y(), { tabIndex: v2 } = e2;
      W.useEffect(() => {
        i2 && i2.length && S2();
      }, [i2, s2]);
      const S2 = () => {
        if (!i2 || !(i2 == null ? void 0 : i2.length)) return void T2([]);
        const e3 = (() => {
          var _a4, _b2;
          const e4 = g(p.CMS_TRANSLATION), a4 = m((_b2 = (_a4 = e4 == null ? void 0 : e4.data) == null ? void 0 : _a4.player) == null ? void 0 : _b2.player, "none");
          return [{ id: Ke, title: a4 }];
        })(), a3 = Wn(i2, n2, Hn());
        if (a3.unshift(...e3), T2(a3), s2) {
          const e4 = (a3 || []).find((e5) => e5.id === s2);
          e4 && (E2(e4.title), _2(e4.id));
        } else E2(e3[0].title), _2(e3[0].id);
      }, A2 = () => {
        x2(false);
      }, I2 = (e3) => {
        const a3 = zn({ updated_content_subtitle_language: e3.id || l.KEYWORDS.NONE });
        s2 !== e3.id && ((e4) => {
          const a4 = { ...e4, category: l.CATEGORIES.PLAYER, event_action: c.CONTENT_SUBTITLE_UPDATED, label_str: l.LABEL_STR.PLAYER };
          o(a4);
        })(a3), N2.setSubtitle(e3.id), R2(ie.updateTracks({ selectedSubtitleTrack: e3.id }));
      }, L2 = { data: k2, onItemClick: (e3) => {
        A2(), E2(e3.title), _2(e3.id), I2(e3), te();
      }, dropDownClassName: "dropdown dropup-content", isVisible: b2, onClose: A2, ref: f2, selectedId: w2, selectImg: jt, title: d2 };
      return X.jsxs(Rn, { className: "subtitles-row", children: [X.jsx(Nn, { htmlFor: C2, children: X.jsx(_e, { text: d2, className: "player-setting-title" }) }), X.jsxs(vn, { ref: f2, children: [X.jsxs(ce, { className: "dropdown-text-wrapper", buttonHandler: () => {
        x2(!b2);
      }, ariaLabel: `${k2.length > 0 ? `${d2} ${C2}` : u2}`, id: C2, ariaHasPopUp: true, tabIndex: v2, children: [X.jsx(_e, { text: C2, className: "selected-dropdown-text" }), k2 && k2.length > 0 && X.jsx(ue, { image: He, className: "selected-dropdown-icon", altText: "" })] }), (k2 == null ? void 0 : k2.length) > 0 && X.jsx(Yn, { ...L2 })] })] });
    }, Qn = (e2) => {
      var _a3;
      const a2 = G((e3) => e3.cmsTranslation), t2 = G((e3) => e3.mediaPlayer), { videoQualities: n2 } = (t2 == null ? void 0 : t2.tracks) || {}, i2 = (_a3 = a2.data.player) == null ? void 0 : _a3.player, s2 = m(i2, "videoQuality"), r2 = m(i2, "hdQuality"), o2 = m(i2, "fhdQuality"), l2 = m(i2, "autoQuality"), c2 = m(i2, "sdQuality"), d2 = m(i2, "4kQuality"), u2 = W.useRef(null), [g2, p2] = W.useState(false), [h2, f2] = W.useState(null), [b2, x2] = W.useState(l2), [E2, w2] = W.useState(0), _2 = V(), k2 = y(), { tabIndex: T2 } = e2;
      W.useEffect(() => {
        (n2 == null ? void 0 : n2.length) && f2(R2());
      }, [n2]);
      const R2 = () => {
        const e3 = k2 == null ? void 0 : k2.getFilteredQualities();
        return (e3 || []).forEach((e4) => {
          switch (e4.title) {
            case C.FOURK:
              e4.title = d2;
              break;
            case C.FULLHD:
              e4.title = o2;
              break;
            case C.HD:
              e4.title = r2;
              break;
            case C.SD:
              e4.title = c2;
              break;
            default:
              e4.title = l2;
          }
        }), e3;
      }, N2 = () => {
        p2(false);
      }, v2 = (e3) => {
        _2(ie.updateTracks({ selectedVideoQuality: e3.id })), k2.setVideoQuality(e3.id);
      }, S2 = { data: h2, onItemClick: (e3) => {
        N2(), x2(e3.title), w2(e3.id), v2(e3), te();
      }, dropDownClassName: "dropdown dropup-content", isVisible: g2, onClose: N2, ref: u2, selectedId: E2, selectImg: jt, title: s2 };
      return X.jsxs(Rn, { children: [X.jsx(Nn, { htmlFor: b2, children: X.jsx(_e, { text: s2, className: "player-setting-title" }) }), X.jsxs(vn, { ref: u2, children: [X.jsxs(ce, { className: "dropdown-text-wrapper", buttonHandler: () => {
        p2(!g2);
      }, ariaLabel: `${s2} ${b2}`, id: b2, ariaHasPopUp: true, tabIndex: T2, children: [X.jsx(_e, { text: b2, className: "selected-dropdown-text" }), h2 && h2.length > 0 && X.jsx(ue, { image: He, className: "selected-dropdown-icon" })] }), h2 && h2.length && X.jsx(Yn, { ...S2 })] })] });
    }, Jn = [{ id: "slow", title: "0.25", value: 0.25, cmsKey: "playingRateZeroPointTwoFive" }, { id: "slow_medium", title: "0.5", value: 0.5, cmsKey: "playingRateZeroPointFive" }, { id: "slow_high", title: "0.75", value: 0.75, cmsKey: "playingRateZeroPointSevenFive" }, { id: "normal", title: "1", value: 1, cmsKey: "playingRateOne" }, { id: "fast_low", title: "1.25", value: 1.25, cmsKey: "playingRateOnePointTwoFive" }, { id: "fast_medium", title: "1.5", value: 1.5, cmsKey: "playingRateOnePointFive" }, { id: "fast_high", title: "1.75", value: 1.75, cmsKey: "playingRateOnePointSevenFive" }, { id: "fast", title: "2", value: 2, cmsKey: "playingRateTwo" }], Xn = (e("w", ((_a2 = Jn[0]) == null ? void 0 : _a2.value) || 0.25), e("P", ((_b = Jn[3]) == null ? void 0 : _b.value) || 1)), ei = (e("x", ((_c = Jn[7]) == null ? void 0 : _c.value) || 2), (e2) => Jn.map((a2) => {
      const t2 = e2 && e2[a2.cmsKey];
      return t2 ? { ...a2, title: t2 } : a2;
    })), ai = e("s", (e2, a2) => {
      void 0 !== a2 && (e2.setPlayerPlaybackSpeed(a2), Ve(Ye.PLAYBACK_SPEED, a2));
    }), ti = (e("k", () => JSON.parse(Ue(Ye.PLAYBACK_SPEED))), (e2) => {
      var _a3;
      const a2 = G((e3) => e3.cmsTranslation), t2 = G((e3) => e3.mediaPlayer), n2 = W.useRef(null), [i2, s2] = W.useState(false), { playerConfig: r2, trickplay: o2 } = t2 || {}, { playbackSpeed: l2, advertisementPlaying: c2, showLiveNow: d2 } = r2 || {}, { isFFEnabled: u2, isTimeShiftAvailable: g2 } = o2 || {}, p2 = (_a3 = a2.data.player) == null ? void 0 : _a3.player, h2 = { playbackRateTitle: m(p2, "playbackRateTitle"), playingRateZeroPointTwoFive: m(p2, "playingRateZeroPointTwoFive"), playingRateZeroPointFive: m(p2, "playingRateZeroPointFive"), playingRateZeroPointSevenFive: m(p2, "playingRateZeroPointSevenFive"), playingRateOne: m(p2, "playingRateOne"), playingRateOnePointTwoFive: m(p2, "playingRateOnePointTwoFive"), playingRateOnePointFive: m(p2, "playingRateOnePointFive"), playingRateOnePointSevenFive: m(p2, "playingRateOnePointSevenFive"), playingRateTwo: m(p2, "playingRateTwo") }, f2 = ei(h2), b2 = f2.find((e3) => e3.value === l2), [x2, C2] = W.useState(b2), E2 = y(), { tabIndex: w2 } = e2;
      W.useEffect(() => {
        C2(b2);
      }, [l2]);
      const _2 = () => {
        s2(false);
      }, k2 = { data: f2, onItemClick: (e3) => {
        const { value: a3 } = e3;
        a3 > Xn && (!g2 || !u2 || J() && !d2 || c2) ? Ge(We.PLAYBACK_SPEED_CANNOT_INCREASED_DISCLAIMER) : (C2(e3), ai(E2, a3)), _2(), te();
      }, dropDownClassName: "dropdown dropup-content", isVisible: i2, onClose: _2, ref: n2, selectedId: x2 == null ? void 0 : x2.id, selectImg: jt, title: h2.playbackRateTitle };
      return X.jsxs(Rn, { className: "player-playback-speed", children: [X.jsx(Nn, { htmlFor: "selected-playback-speed", children: X.jsx(_e, { text: h2.playbackRateTitle, className: "player-setting-title" }) }), X.jsxs(vn, { className: "option-section", ref: n2, children: [X.jsxs(ce, { className: "dropdown-text-wrapper", buttonHandler: () => {
        s2(!i2);
      }, id: "selected-playback-speed", ariaLabel: `${h2.playbackRateTitle} : ${x2 == null ? void 0 : x2.title}`, ariaHasPopUp: true, tabIndex: w2, children: [X.jsx(_e, { text: x2 == null ? void 0 : x2.title, className: "selected-dropdown-text" }), X.jsx(ue, { image: He, className: "selected-dropdown-icon", altText: "" })] }), (f2 == null ? void 0 : f2.length) && X.jsx(Yn, { ...k2 })] })] });
    }), ni = e("c", (e2) => {
      var _a3;
      const a2 = G((e3) => e3.cmsConfiguration), t2 = G((e3) => e3.cmsTranslation), { player: n2 } = a2.data.modules || {}, { quality: i2 } = n2 || {}, { enable: s2 } = i2 || {}, r2 = W.useRef(null), o2 = W.useRef(null), l2 = W.useRef(null), c2 = (_a3 = t2.data.player) == null ? void 0 : _a3.player, { showText: d2, tabIndex: u2 } = e2 || {}, [g2, p2] = W.useState(false), [h2, f2] = W.useState(false), b2 = m(c2, "optionSetting");
      W.useEffect(() => {
        if ($e && r2 && r2.current) return Oe(window, "click", x2), () => {
          je(window, "click", x2);
        };
      }, [r2]);
      const x2 = (e3) => {
        const a3 = e3.target;
        e3.target && r2.current && !o2.current.contains(e3.target) && !r2.current.contains(e3.target) && !a3.classList.contains("unselected") && !a3.classList.contains("back-arrow") && !a3.querySelector(".back-arrow") && y2();
      }, y2 = () => {
        var e3, a3;
        r2 && r2.current && (e3 = r2.current, a3 = "hide", e3.classList.add(a3)), f2(false);
      }, C2 = () => !!document.querySelector(".dropup-content");
      return X.jsxs(oe, { ref: o2, children: [X.jsxs(kn, { onClick: () => {
        var _a4, _b2, _c2;
        var e3, a3;
        r2 && (e3 = r2.current, a3 = "hide", e3.classList.toggle(a3)), p2(!g2), f2(!h2), r2.current && !((_b2 = (_a4 = r2.current) == null ? void 0 : _a4.classList) == null ? void 0 : _b2.contains("hide")) && ((_c2 = l2 == null ? void 0 : l2.current) == null ? void 0 : _c2.focus());
      }, id: "player-settings", "aria-label": b2, tabIndex: u2, "aria-expanded": h2, children: [X.jsx(ue, { image: "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='30'%20height='30'%20viewBox='0%200%2030%2030'%20fill='none'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.33398%207.24219C3.33398%206.72442%203.75372%206.30469%204.27148%206.30469H25.7298C26.2476%206.30469%2026.6673%206.72442%2026.6673%207.24219C26.6673%207.75995%2026.2476%208.17969%2025.7298%208.17969H4.27148C3.75372%208.17969%203.33398%207.75995%203.33398%207.24219ZM3.33398%2015.0005C3.33398%2014.4828%203.75372%2014.063%204.27148%2014.063H25.7298C26.2476%2014.063%2026.6673%2014.4828%2026.6673%2015.0005C26.6673%2015.5183%2026.2476%2015.938%2025.7298%2015.938H4.27148C3.75372%2015.938%203.33398%2015.5183%203.33398%2015.0005ZM4.27148%2021.8214C3.75372%2021.8214%203.33398%2022.2411%203.33398%2022.7589C3.33398%2023.2766%203.75372%2023.6964%204.27148%2023.6964H19.0599C19.5777%2023.6964%2019.9974%2023.2766%2019.9974%2022.7589C19.9974%2022.2411%2019.5777%2021.8214%2019.0599%2021.8214H4.27148Z'%20fill='%23FCFCFC'/%3e%3c/svg%3e", id: "playerSettings" }), d2 && X.jsx(oe, { className: "settings-tooltip", children: b2 })] }), X.jsx(Tn, { ref: r2, className: "settings hide", "aria-label": b2, onKeyDown: (e3) => {
        const { keyCode: a3 } = e3;
        a3 === pe.ESC && y2();
      }, children: X.jsxs(oe, { className: "section-inside", children: [X.jsx(Gn, { ref: l2, tabIndex: C2() ? -1 : 0 }), s2 && X.jsx(Qn, { tabIndex: C2() ? -1 : 0 }), X.jsx(qn, { tabIndex: C2() ? -1 : 0 }), X.jsx(ti, { tabIndex: C2() ? -1 : 0 })] }) })] });
    }), ii = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='21px'%20height='20px'%20viewBox='0%200%2021%2020'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eEA4BAAF5-62FE-4FD8-9C2F-892D6762DDFCsvg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-783.000000,%20-812.000000)'%20fill='%23FFFFFF'%3e%3cg%20id='Icon-/-Add'%20transform='translate(783.000000,%20812.000000)'%3e%3cpath%20d='M13.2576615,0.00075%20L16.2602462,3.051%20L11.1622769,8.22825%20C10.9459077,8.448%2010.9459077,8.803875%2011.1622769,9.023625%20C11.2704615,9.1335%2011.4122462,9.18825%2011.5540308,9.18825%20C11.6958154,9.18825%2011.8376,9.1335%2011.9457846,9.023625%20L17.0437538,3.846%20L20.0463385,6.8955%20L20.0463385,0%20L13.2576615,0.00075%20Z%20M8.10018462,10.9646719%20L3.00258462,16.1422969%20L1.16529009e-12,13.0927969%20L0.00073846154,19.9879219%20L6.78830769,19.9875469%20L3.78572308,16.9376719%20L8.88369231,11.7600469%20C9.10006154,11.5402969%209.10006154,11.1844219%208.88369231,10.9646719%20C8.66732308,10.7449219%208.31655385,10.7452969%208.10018462,10.9646719%20Z'%20id='Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", si = [["requestFullscreen", "exitFullscreen", "fullscreenElement", "fullscreenEnabled", "fullscreenchange", "fullscreenerror"], ["webkitRequestFullscreen", "webkitExitFullscreen", "webkitFullscreenElement", "webkitFullscreenEnabled", "webkitfullscreenchange", "webkitfullscreenerror"], ["webkitRequestFullScreen", "webkitCancelFullScreen", "webkitCurrentFullScreenElement", "webkitCancelFullScreen", "webkitfullscreenchange", "webkitfullscreenerror"], ["mozRequestFullScreen", "mozCancelFullScreen", "mozFullScreenElement", "mozFullScreenEnabled", "mozfullscreenchange", "mozfullscreenerror"], ["msRequestFullscreen", "msExitFullscreen", "msFullscreenElement", "msFullscreenEnabled", "MSFullscreenChange", "MSFullscreenError"]], ri = (() => {
      if ("undefined" == typeof document) return false;
      const e2 = si[0], a2 = {};
      for (const t2 of si) {
        const n2 = t2 == null ? void 0 : t2[1];
        if (n2 in document) {
          for (const [n3, i2] of t2.entries()) a2[e2[n3]] = i2;
          return a2;
        }
      }
      return false;
    })(), oi = { change: ri.fullscreenchange, error: ri.fullscreenerror };
    let li = { request: (e2 = document.documentElement, a2) => new Promise((t2, n2) => {
      const i2 = () => {
        li.off("change", i2), t2();
      };
      li.on("change", i2);
      const s2 = e2[ri.requestFullscreen](a2);
      s2 instanceof Promise && s2.then(i2).catch(n2);
    }), exit: () => new Promise((e2, a2) => {
      if (!li.isFullscreen) return void e2();
      const t2 = () => {
        li.off("change", t2), e2();
      };
      li.on("change", t2);
      const n2 = document[ri.exitFullscreen]();
      n2 instanceof Promise && n2.then(t2).catch(a2);
    }), toggle: (e2, a2) => li.isFullscreen ? li.exit() : li.request(e2, a2), onchange(e2) {
      li.on("change", e2);
    }, onerror(e2) {
      li.on("error", e2);
    }, on(e2, a2) {
      const t2 = oi[e2];
      t2 && document.addEventListener(t2, a2, false);
    }, off(e2, a2) {
      const t2 = oi[e2];
      t2 && document.removeEventListener(t2, a2, false);
    }, raw: ri };
    Object.defineProperties(li, { isFullscreen: { get: () => Boolean(document[ri.fullscreenElement]) }, element: { enumerable: true, get: () => {
      var _a3;
      return (_a3 = document[ri.fullscreenElement]) != null ? _a3 : void 0;
    } }, isEnabled: { enumerable: true, get: () => Boolean(document[ri.fullscreenEnabled]) } }), ri || (li = { isEnabled: false });
    const ci = e("F", (e2) => {
      var _a3, _b2;
      const { className: a2 = "", showTextOnHover: t2 = false, tabIndex: n2 } = e2 || {}, i2 = G((e3) => e3.cmsTranslation), s2 = G((e3) => e3.mediaPlayer), { uiConfig: r2 } = s2 || {}, { keyPressed: o2 } = r2 || {}, [l2, c2] = W.useState(ii), [d2, u2] = W.useState(false), g2 = m((_a3 = i2.data.player) == null ? void 0 : _a3.player, "optionFullscreen"), p2 = m((_b2 = i2.data.player) == null ? void 0 : _b2.player, "optionMinimiseFullScreen"), [h2, f2] = W.useState(g2);
      W.useEffect(() => {
        if (li.isEnabled) return li.on("change", b2), () => {
          li.isEnabled && li.off("change", b2);
        };
      }, []), W.useEffect(() => {
        if (o2 === pe.ALPHABET_F) {
          ae(), x2();
          const e3 = setTimeout(() => {
            Ze(), te(), clearTimeout(e3);
          }, 0);
        }
      }, [o2]);
      const b2 = () => {
        li.isEnabled && !li.isFullscreen ? (c2(ii), f2(g2)) : (c2("data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='21px'%20height='20px'%20viewBox='0%200%2021%2020'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eA6B2203F-35E9-4789-A94A-EC8ABED6D44Dsvg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-933.000000,%20-812.000000)'%20fill='%23FFFFFF'%3e%3cg%20id='Icon-/-Add'%20transform='translate(933.000000,%20812.000000)'%3e%3cpath%20d='M2.25766154,10.80075%20L5.26024615,13.851%20L0.162276923,19.02825%20C-0.0540923077,19.248%20-0.0540923077,19.603875%200.162276923,19.823625%20C0.270461538,19.9335%200.412246154,19.98825%200.554030769,19.98825%20C0.695815385,19.98825%200.8376,19.9335%200.945784615,19.823625%20L6.04375385,14.646%20L9.04633846,17.6955%20L9.04633846,10.8%20L2.25766154,10.80075%20Z%20M19.1001846,0.164671905%20L14.0025846,5.34229691%20L11,2.29279691%20L11.0007385,9.18792191%20L17.7883077,9.18754691%20L14.7857231,6.13767191%20L19.8836923,0.960046905%20C20.1000615,0.740296905%2020.1000615,0.384421905%2019.8836923,0.164671905%20C19.6673231,-0.055078095%2019.3165538,-0.054703095%2019.1001846,0.164671905%20Z'%20id='Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e"), f2(p2));
      }, x2 = () => {
        const e3 = document.querySelector(".h-100");
        li.isEnabled && li.toggle(e3);
      };
      return X.jsxs(Ut, { onClick: x2, className: a2, onMouseOver: () => {
        ae(), u2(true);
      }, onMouseOut: () => {
        te(), u2(false);
      }, id: `footer-${li.isEnabled && li.isFullscreen ? "contract" : "expand"}-screen-icon`, "aria-label": h2, tabIndex: n2, children: [d2 && t2 && X.jsx(oe, { className: "settings-tooltip", children: h2 }), X.jsx(ue, { image: l2 })] });
    }), di = e("h", () => {
      const e2 = V(), a2 = Y(), t2 = we(), { zappedProgram: n2 } = W.useContext(ln), i2 = G((e3) => e3.player), r2 = G((e3) => e3.mediaPlayer), d2 = G((e3) => e3.initialConfiguration), u2 = G((e3) => e3.cmsConfiguration), g2 = G((e3) => e3.languageSettings), p2 = G((e3) => e3.parentalSettings), b2 = h(), { isMiniEpgListVisible: x2 } = (r2 == null ? void 0 : r2.uiConfig) || {}, { data: y2, error: C2 } = i2 || {}, { catalogInfoResponse: E2, playBackInfoResponse: w2 } = y2 || {}, { title: _2, channel_logo: k2, is_adult: T2, age_rating: R2, warning_labels: N2 } = E2 || {}, { call_letters: v2, series_id: S2, season_id: A2, season_number: I2, channel_number: L2, episode_name: P2, episode_number: O2 } = w2 || {}, { epgChannels: j2 } = d2 || {}, M2 = W.useRef(null), D2 = W.useRef(null), B2 = W.useRef(false), F2 = W.useRef(null), [z2, H2] = W.useState(""), [K2, U2] = W.useState(null), [$2] = W.useState(J()), { hashedList: Z2 } = j2 || {}, q2 = n2 ? n2.channel_number : null, Q2 = $2 && (null !== q2 ? q2 : w2 ? L2 : b2 == null ? void 0 : b2.channelNumber);
      B2.current = F2.current !== Q2;
      const ee2 = $2 && Z2 && Z2[Q2], ne2 = $2 && (n2 == null ? void 0 : n2.channel_logo) || k2, se2 = $2 && (n2 == null ? void 0 : n2.title) || _2, le2 = $2 && f(n2 == null ? void 0 : n2.series_id) && (n2 == null ? void 0 : n2.episode_name) || f(S2) && P2, de2 = $2 && f(n2 == null ? void 0 : n2.episode_number) && (n2 == null ? void 0 : n2.episode_number) + "" || f(O2) && O2 + "" || "", ge2 = $2 && f(n2 == null ? void 0 : n2.season_number) && (n2 == null ? void 0 : n2.season_number) + "" || f(I2) && I2 + "" || "", [pe2, he2] = W.useState({ season_number: ge2, episode_number: de2, program_name: se2, episode_name: le2 }), me2 = B2.current ? se2 : pe2.program_name, fe2 = ee2 && (ee2.call_letters || ee2.title) || v2, [xe2, ye2] = W.useState(true), { playerConfig: Ce2 } = r2 || {}, { isPlayingStarted: Ee2 } = Ce2 || {}, [ke2, Te2] = W.useState(!x2), Re2 = G((e3) => e3.cmsTranslation), { ageRating: Ne2, warningIcons: ve2 } = u2.data.modules.settings.security || {}, { enableVisualIndicator: Se2 = true } = Ne2 || {}, { enableVisualIndicator: Ae2 = false } = ve2 || {}, Ie2 = Re2.data.tvCore, [Le2] = W.useState(R2 && Se2 && qe(g2, p2, R2)), Pe2 = Ae2 && Qe(Re2, g2, N2), { ageRating: Me2, contentWarningIcon: De2, assistiveMediaFindabilityIcons: Be2 } = re({ translationKey: ["ageRating", "contentWarningIcon", "assistiveMediaFindabilityIcons"], tvCoreTranslations: Ie2 }), Fe2 = Je(E2);
      W.useEffect(() => () => {
        je(window.document, "click", ze2);
      }, []), W.useEffect(() => {
        F2.current = Q2, he2({ season_number: ge2, episode_number: de2, episode_name: le2, program_name: se2 });
      }, [y2]), W.useEffect(() => {
        window.innerWidth <= s.mobileLarge ? ye2(false) : ye2(true);
      }, [window.innerWidth]), W.useEffect(() => {
        const e3 = wn(x2);
        H2(e3);
      }, [x2]), W.useEffect(() => {
        U2(He2());
      }, [C2, w2]);
      const ze2 = (e3) => {
        if (e3.target) {
          let a3;
          if (!J() && A2 && S2 && (a3 = M2), !a3) return;
          !a3.current || a3.current.contains(e3.target) || D2.current.contains(e3.target) || Ke2();
        }
      }, He2 = () => !(J() || !S2 || !A2), Ke2 = () => {
        e2(ie.updateUiConfig({ isMiniEpgListVisible: false })), je(window.document, "click", ze2);
      };
      W.useEffect(() => {
        var _a3;
        const e3 = (_a3 = M2 == null ? void 0 : M2.current) == null ? void 0 : _a3.querySelector("#close-mini-epg");
        e3 == null ? void 0 : e3.focus();
      }, [M2.current]);
      const { backButtonText: Ue2, channelName: Ye2, channelLogo: Ve2 } = re({ translationKey: ["backButtonText", "channelName", "channelLogo"], tvCoreTranslations: Ie2 }), { episodeList: Ge2 } = re({ translationKey: ["episodeList"], moduleKey: "accessibilityPlayer", tvCoreTranslations: Ie2 }), We2 = (() => {
        var _a3, _b2, _c2, _d;
        const e3 = [], a3 = m((_b2 = (_a3 = Re2.data) == null ? void 0 : _a3.player) == null ? void 0 : _b2.player, "seasonHeader"), t3 = m((_d = (_c2 = Re2.data) == null ? void 0 : _c2.player) == null ? void 0 : _d.player, "episodeHeader");
        if (B2.current) ge2 && ge2.length <= 4 && e3.push(aa(a3, [ge2])), de2 && e3.push(aa(t3, [de2])), se2 && e3.push(se2), le2 && e3.push(" - " + le2);
        else {
          const { season_number: n3, episode_number: i3, program_name: s2, episode_name: r3 } = pe2;
          n3 && n3.length <= 4 && e3.push(aa(a3, [n3])), i3 && e3.push(aa(t3, [i3])), s2 && e3.push(s2), r3 && e3.push(" - " + r3);
        }
        return e3.join(" ");
      })(), $e2 = f(Q2) || ne2;
      return X.jsxs(X.Fragment, { children: [X.jsxs(gn, { className: z2, children: [X.jsx(pn, { onMouseOver: ae, onMouseOut: te, children: X.jsxs(oe, { children: [X.jsxs(oe, { className: "header-info " + ($e2 ? "fix" : ""), children: [X.jsx(ce, { className: "back-button", buttonHandler: () => {
        ((e3) => {
          const a3 = { ...e3, category: l.CATEGORIES.PLAYER, event_action: c.BACK_CLICKED, label_str: l.LABEL_STR.PLAYER };
          o(a3);
        })(Vt(Gt())), _n(a2, t2);
      }, children: X.jsx(ue, { image: Xe, className: "back-icon", altText: ` ${Ye2} ${fe2 ? `${fe2} ` : ""}${me2} ${Ue2}` }) }), f(Q2) && X.jsx(ea, { level: "h2", className: "subheading", children: Q2 }), ne2 && X.jsx(ue, { image: ne2, className: "channel-logo", altText: `${Ve2} ${fe2}` }), !$e2 && X.jsx(_e, { text: We2, className: "channel-title" })] }), $e2 && We2 && X.jsx(_e, { text: We2, className: "channel-name" }), (R2 || (Pe2 == null ? void 0 : Pe2.length) > 0 || (Fe2 == null ? void 0 : Fe2.length) > 0) && X.jsxs(_e, { className: "age-rating-icons", children: [R2 && (Le2 ? X.jsx(ue, { image: Le2, altText: `${Me2} : ${R2}` }) : X.jsx(be, { ariaLabel: Me2, ariaDescription: Me2, children: R2 })), (Pe2 == null ? void 0 : Pe2.length) > 0 && Pe2.map((e3, a3) => X.jsx(ue, { image: e3.icon, altText: `${De2} : ${e3.warning_label}` }, e3.translation_key || a3)), (Fe2 == null ? void 0 : Fe2.length) > 0 && Fe2.map((e3, a3) => X.jsx(ue, { image: e3.logo_url, altText: `${Be2} : ${e3.description_key}` }, e3.translation_key || a3))] })] }) }), X.jsxs(oe, { className: "header " + (ne2 || f(Q2) ? "" : "header-channel-title "), children: [K2 && X.jsx(Ut, { ref: D2, onClick: () => {
        e2(ie.updateUiConfig({ isMiniEpgListVisible: true })), Oe(window.document, "click", ze2), Te2(!ke2);
      }, onMouseOver: ae, onMouseOut: te, id: "mini-epg-btn", className: "transparent", tabIndex: K2 && !x2 ? 0 : -1, "aria-expanded": x2, children: X.jsx(ue, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='20px'%20height='18px'%20viewBox='0%200%2020%2018'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eE75DD2B5-51F9-42C1-915D-923251885C73svg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1533.000000,%20-813.000000)'%20fill='%23FFFFFF'%20fill-rule='nonzero'%3e%3cg%20id='Icon-/-Add'%20transform='translate(1533.000000,%20813.000000)'%3e%3cpath%20d='M19.1905,8.25%20L5.312875,8.25%20C5.002,8.25%204.750375,8.502%204.750375,8.8125%20C4.750375,9.123%205.002,9.375%205.312875,9.375%20L19.1905,9.375%20C19.50175,9.375%2019.753,9.123%2019.753,8.8125%20C19.753,8.502%2019.50175,8.25%2019.1905,8.25%20Z%20M5.312875,2.25%20L19.1905,2.25%20C19.50175,2.25%2019.753,1.998%2019.753,1.6875%20C19.753,1.377%2019.50175,1.125%2019.1905,1.125%20L5.312875,1.125%20C5.002,1.125%204.750375,1.377%204.750375,1.6875%20C4.750375,1.998%205.002,2.25%205.312875,2.25%20Z%20M19.1905,15.375%20L5.312875,15.375%20C5.002,15.375%204.750375,15.627%204.750375,15.9375%20C4.750375,16.248%205.002,16.5%205.312875,16.5%20L19.1905,16.5%20C19.50175,16.5%2019.753,16.248%2019.753,15.9375%20C19.753,15.627%2019.50175,15.375%2019.1905,15.375%20Z%20M2.500375,1.6875%20C2.500375,2.3085%201.99675,2.8125%201.375375,2.8125%20C0.754,2.8125%200.250375,2.3085%200.250375,1.6875%20C0.250375,1.0665%200.754,0.5625%201.375375,0.5625%20C1.99675,0.5625%202.500375,1.0665%202.500375,1.6875%20Z%20M2.500375,8.8125%20C2.500375,9.4335%201.99675,9.9375%201.375375,9.9375%20C0.754,9.9375%200.250375,9.4335%200.250375,8.8125%20C0.250375,8.1915%200.754,7.6875%201.375375,7.6875%20C1.99675,7.6875%202.500375,8.1915%202.500375,8.8125%20Z%20M2.500375,15.9375%20C2.500375,16.5585%201.99675,17.0625%201.375375,17.0625%20C0.754,17.0625%200.250375,16.5585%200.250375,15.9375%20C0.250375,15.3165%200.754,14.8125%201.375375,14.8125%20C1.99675,14.8125%202.500375,15.3165%202.500375,15.9375%20Z'%20id='Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", className: "toggle-btn", altText: `${Ge2}` }) }), Ee2 && xe2 && X.jsxs(oe, { className: "header-icon", children: [X.jsx(oe, { onMouseOver: () => {
        ae();
      }, onMouseOut: () => {
        te();
      }, children: X.jsx(ni, { tabIndex: x2 ? -1 : 0 }) }), X.jsx(ci, { className: "resize-icon transparent", tabIndex: x2 ? -1 : 0 })] })] })] }), !(false !== $2 || !A2 || !S2) && X.jsx(En, { ref: M2, seasonId: A2, seriesId: S2, seasonNumber: I2, closeHandler: Ke2, isAdult: T2, "aria-hidden": ke2 })] });
    }), ui = (e2) => {
      var _a3;
      const { isOnline: a2, onRetry: t2 } = e2 || {}, n2 = V(), i2 = G((e3) => e3.player), s2 = G((e3) => e3.cmsTranslation), r2 = G((e3) => e3.mediaPlayer), o2 = G((e3) => e3.initialConfiguration), l2 = G((e3) => e3.playerOnNow), { data: c2, error: u2 } = l2 || {}, { assets: g2 } = c2 || {}, { bookmark: p2, playerConfig: h2 } = r2 || {}, { volume: f2 } = h2 || {}, { error: b2, data: x2, playbackType: y2 } = i2 || {}, C2 = (_a3 = s2.data.player) == null ? void 0 : _a3.player, E2 = m(C2, "somethingWentWrong"), w2 = m(C2, "retry"), { epgChannels: _2, subscribedChannels: k2 } = o2 || {}, { error: T2 } = _2 || {}, { error: R2 } = k2 || {}, N2 = J() && (T2 || R2), { errorCode: v2, errorMessage: S2, retry: A2 } = N2 || b2 || {}, { end_time: I2 } = (x2 == null ? void 0 : x2.playBackInfoResponse) || {}, L2 = W.useRef(null), [P2] = W.useState(J()), O2 = aa(m(C2, "generalErrorMsg"), [v2]), j2 = S2 || (void 0 !== v2 ? O2 : E2), M2 = t2 || !!N2 || A2, D2 = P2 && !u2 && (g2 == null ? void 0 : g2.length) > 1;
      W.useEffect(() => {
        if (b2) return z2(v2, S2), ca(v2, S2), ta(), da(f2), async () => {
          L2.current && clearTimeout(L2.current), await B2();
        };
      }, [b2, f2]), W.useEffect(() => {
        if (b2 && !(b2 == null ? void 0 : b2.sdkError) && y2 === d.LIVE && I2) {
          const e3 = na(I2) - ia();
          L2.current = setTimeout(() => {
            n2(sa.updatePlayerRetrials({ restartPlayerWithPlayInfo: true })), clearTimeout(L2.current);
          }, 1e3 * e3);
        }
      }, [b2, x2, y2]);
      const B2 = async () => {
        Le() === Pe.castLabs && an && await (async () => {
          if (!an) return;
          const { concurrency_service_url: e3, lock: a3, lock_id: t3, lock_sequence_token: n3 } = an || {};
          if (!a3 || !t3 || !n3) return;
          const i3 = { _encryptedLock: encodeURIComponent(a3), _id: encodeURIComponent(t3), _sequenceToken: encodeURIComponent(n3) };
          try {
            await Xt(i3, e3), an = null;
          } catch (s3) {
            tn(an);
          }
        })();
      }, F2 = () => {
        if (y2 === d.LIVE) {
          const e3 = na(I2);
          if (ia() > e3) return true;
        }
        return false;
      }, z2 = (e3, a3) => {
        n2(sa.updateDuplicateErrorCode(e3));
        const t3 = { errorCode: e3, errorMessage: a3 };
        ra(), Wt(t3);
      };
      return X.jsxs($t, { children: [X.jsx(di, {}), X.jsx(Zt, { className: "loader-center-absolute", children: X.jsxs(oe, { className: "message-wrapper", children: [X.jsx(_e, { text: j2, className: "error-message", "aria-live": oa.ASSERTIVE, role: Be.ROLE_ALERT }), M2 && X.jsx(ce, { text: w2, buttonHandler: async () => {
        if (false === a2) return;
        if (t2) return void t2();
        if (J() && (T2 || R2)) return T2 && n2(la.fetchEpgChannelsContent()), void (R2 && n2(la.fetchSubscribedChannels()));
        L2.current && clearTimeout(L2.current), await B2(), n2(sa.toggleLoading(true));
        const e3 = F2();
        b2 && !x2 || e3 ? n2(sa.updatePlayerRetrials({ restartPlayerWithPlayInfo: true })) : b2 && x2 && (n2(ie.resetMediaPlayerData({ skipTracks: true })), p2 && n2(ie.setMediaPlayerBookmark(p2)), n2(sa.clearAllErrors()), n2(sa.toggleLoading(false)));
      }, className: "theme-btn retry-btn", ariaLabel: w2 })] }) }), D2 && X.jsx(un, {})] });
    }, gi = t.div.withConfig({ componentId: "sc-3c55486-0" })(["text-align:center;overflow:hidden;"]), pi = (e2) => {
      const { message: a2, retryButtonText: t2, retryButtonHandler: n2 } = e2 || {}, i2 = G((e3) => e3.playerOnNow), { data: s2, error: r2 } = i2 || {}, { assets: o2 } = s2 || {}, [l2] = W.useState(J()), c2 = l2 && !r2 && (o2 == null ? void 0 : o2.length) > 1;
      return X.jsxs(gi, { className: "loader-center-absolute", children: [X.jsxs(oe, { className: "message-wrapper", children: [a2 && X.jsx(_e, { text: a2, className: "error-message" }), t2 && X.jsx(ce, { text: t2, buttonHandler: () => {
        n2 && n2();
      }, className: "theme-btn retry-btn" })] }), c2 && X.jsx(un, {})] });
    }, hi = t.div.withConfig({ componentId: "sc-6311c740-0" })([""]), mi = (e2) => {
      var _a3;
      const { fromBinge: a2 } = e2 || {}, t2 = V(), n2 = G((e3) => e3.player), i2 = G((e3) => e3.cmsTranslation), s2 = G((e3) => e3.subscriptionPopup), { showPopup: r2 } = s2 || {}, { playBackInfoResponse: o2 } = (n2 == null ? void 0 : n2.data) || {}, { channel_number: l2 } = o2 || {}, c2 = f(l2) && ua(parseInt(l2)), d2 = (_a3 = i2.data.player) == null ? void 0 : _a3.player, u2 = m(d2, "subscribe"), g2 = m(d2, "subscribeErrorMsg");
      W.useEffect(() => {
        p2(g2), ca("", g2), ta();
      }, []), W.useEffect(() => {
        a2 && h2();
      }, [a2]);
      const p2 = (e3) => {
        const a3 = { errorMessage: e3 };
        ra(), Wt(a3);
      }, h2 = () => {
        t2(Bt.setPopupType(ga.POPUP_SUBSCRIBE_OPTIONS)), t2(Bt.togglePopup(true));
      }, b2 = { channelNumber: l2, channelIdSelected: l2, channelTitle: c2 }, x2 = { retryButtonText: u2, message: g2, retryButtonHandler: h2 };
      return X.jsxs(hi, { children: [X.jsx(di, {}), X.jsx(pi, { ...x2 }), r2 && X.jsx(Dt, { ...b2 })] });
    }, fi = (e2, a2 = false) => {
      const { catalogInfoResponse: t2, securitySettings: n2, parentalSettings: i2, pinActions: s2, enableAdultLockOnChannelChange: r2, playerInAdult: o2 } = e2 || {}, { is_subscribe: c2, is_geo_blocked: d2, is_device_not_compatible: u2, is_blackout: h2, is_adult: m2 } = t2 || {};
      let f2 = g(p.LOCK_STATE) || {};
      ha(m2) && f2.inAdult && r2 && !o2 && (f2 = { ...f2, inAdult: false, adultCategory: false });
      const b2 = ma(t2, n2, i2, f2);
      return a2 || b2.lock && b2.type === fa.ADULT_CONTENT ? (_i(l.PLAYER.ERROR_REASONS.ADULT_CONTENT), s2(b2), false) : bi(d2) ? (_i(l.PLAYER.ERROR_REASONS.GEO_RESTRICTED), false) : Ei(t2) ? (_i(l.PLAYER.ERROR_REASONS.DEVICE_TYPE_RESTRICTED), false) : xi(u2) ? (_i(l.PLAYER.ERROR_REASONS.DEVICE_NOT_COMPATIBLE), false) : wi(c2) ? yi(h2) ? (_i(l.PLAYER.ERROR_REASONS.BLACKOUT), false) : Ci() ? (_i(l.PLAYER.ERROR_REASONS.CATCHUP_RESTRICTED), { isCatchupRestricted: true }) : !b2.lock || (_i(b2.type === fa.AGE_RATING_CONTENT ? l.PLAYER.ERROR_REASONS.AGE_RATING_CONTENT : l.PLAYER.ERROR_REASONS.UNRATED_CONTENT), s2(b2), false) : (_i(l.PLAYER.ERROR_REASONS.CHANNEL_NOT_SUBSCRIBED), { isNotSubscribed: true });
    }, bi = (e2) => {
      var _a3, _b2;
      const a2 = g(p.CMS_TRANSLATION), t2 = (_b2 = (_a3 = a2 == null ? void 0 : a2.data) == null ? void 0 : _a3.player) == null ? void 0 : _b2.error;
      if (e2) {
        const e3 = { errorMessage: m(t2, "geoblockErrorMsg"), retry: false };
        return ba(sa.setPlayerError(e3)), true;
      }
      return false;
    }, xi = (e2) => {
      var _a3, _b2;
      const a2 = g(p.CMS_TRANSLATION), t2 = (_b2 = (_a3 = a2 == null ? void 0 : a2.data) == null ? void 0 : _a3.player) == null ? void 0 : _b2.error;
      if (e2) {
        const e3 = { errorMessage: m(t2, "deviceNotCompatiable"), retry: false };
        return ba(sa.setPlayerError(e3)), true;
      }
      return false;
    }, yi = (e2) => {
      var _a3, _b2;
      const a2 = g(p.CMS_TRANSLATION), t2 = (_b2 = (_a3 = a2 == null ? void 0 : a2.data) == null ? void 0 : _a3.player) == null ? void 0 : _b2.error;
      if (e2) {
        const e3 = { errorMessage: m(t2, "contentBlackoutPlaybackError"), retry: false };
        return ba(sa.setPlayerError(e3)), true;
      }
      return false;
    }, Ci = () => {
      const e2 = g(p.USER_CONSENT), a2 = g(p.CMS_CONFIGURATION), { catchupOptin: t2 } = (a2 == null ? void 0 : a2.data.modules.userConsent) || {}, { enabled: n2 } = t2 || {}, { isCatchupConsentEnabled: i2 } = e2 || {}, s2 = xa();
      return !(!n2 || i2 || s2 !== d.CATCHUP);
    }, Ei = (e2) => {
      var _a3, _b2;
      const a2 = g(p.CMS_TRANSLATION);
      if (Ft(e2)) {
        const t2 = (_b2 = (_a3 = a2 == null ? void 0 : a2.data) == null ? void 0 : _a3.player) == null ? void 0 : _b2.error, { allowed_platforms: n2 } = e2 || {}, i2 = Array.from(Nt(n2));
        let s2 = m(t2, "deviceRestricted");
        if (i2.length) {
          const e3 = vt(i2);
          s2 = aa(m(t2, "deviceRestrictedWithTochpointInfo"), [e3]);
        }
        const r2 = { errorMessage: s2, retry: false };
        return ba(sa.setPlayerError(r2)), true;
      }
      return false;
    }, wi = (e2) => !!e2, _i = (e2) => {
      ((e3) => {
        const a2 = { ...e3, category: l.CATEGORIES.PLAYER, event_action: c.PLAYBACK_NOT_ALLOWED, label_str: l.LABEL_STR.PLAYER, source: pa() };
        o(a2);
      })(Vt({ reason: e2 }));
    }, ki = t.div.withConfig({ componentId: "sc-69f1199e-0" })([".catchup-wrapper{padding:0 15px 15px;}.activate-text{font-size:", ";line-height:", ";opacity:0.6;text-align:center;padding-top:32px;}.popup-header{.popup-title{font-size:28px;}}"], i.heading, H.height28), Ti = t.div.withConfig({ componentId: "sc-69f1199e-1" })(["margin-top:48px;text-align:center;display:flex;.catchup-btn{width:100%;height:48px;&:first-child{margin-right:18px;}}@media (max-width:", "px){flex-direction:column-reverse;margin-top:0px;.catchup-btn{margin-top:8px;}}"], s.mobile), Ri = t.div.withConfig({ componentId: "sc-69f1199e-2" })(["background:rgba(183,28,28,0.96);box-shadow:0 -4px 8px 0 rgba(0,0,0,0.5);border-radius:3px;padding:15px;width:100%;margin-top:25px;p{font-size:", ";line-height:", ";text-align:center;}"], i.heading, H.height28), Ni = (e2) => {
      var _a3;
      const { closeCatchupModal: a2 } = e2 || {}, t2 = V(), n2 = G((e3) => e3.cmsTranslation), i2 = G((e3) => e3.userConsent), { data: s2, error: r2 } = i2 || {}, [o2, l2] = W.useState(false), c2 = (_a3 = n2.data.player) == null ? void 0 : _a3.player, d2 = { catchupEnableMessage: m(c2, "catchupEnableMessage"), catchupConsentDialogCancelBtn: m(c2, "catchupConsentDialogCancelBtn"), catchupConsentDialogEnableBtn: m(c2, "catchupConsentDialogEnableBtn"), catchupConsentDialogTitle: m(c2, "catchupConsentDialogTitle") }, { catchupEnableMessage: u2 = "", catchupConsentDialogCancelBtn: g2 = "" } = d2 || {}, { catchupConsentDialogTitle: p2 = "", catchupConsentDialogEnableBtn: h2 = "" } = d2 || {}, f2 = W.useRef(null);
      W.useEffect(() => (s2 && s2.length && l2(false), () => {
        f2 && f2.current && clearTimeout(f2.current);
      }), [s2]), W.useEffect(() => {
        if (r2 && o2) {
          l2(false);
          const e3 = ya();
          f2.current = setTimeout(() => {
            t2(Ca.clearError());
          }, e3 * Ea.CONSENT_POPUP_DISPLAY_TIMER);
        }
      }, [r2]);
      const b2 = () => {
        a2();
      };
      return X.jsxs(wa, { isOpen: true, close: b2, contentClass: Ra(Ta, "enable-catchup-modal"), children: [o2 && X.jsx(oe, { className: "loader-center-absolute", children: X.jsx(ve, {}) }), X.jsxs(ki, { role: Be.ROLE_REGION, "aria-labelledby": _a, children: [X.jsx(ka, { close: b2, title: p2, closeButtonClass: Ta }), X.jsxs(oe, { className: "catchup-wrapper", children: [X.jsx(_e, { className: "activate-text", text: u2 }), X.jsxs(Ti, { children: [X.jsx(ce, { text: g2, buttonHandler: b2, className: Ra(Ta, "catchup-btn secondary-btn") }), X.jsx(ce, { text: h2, buttonHandler: () => {
        const e3 = Na(va(s2, Ea.CATCHUP_OPT_IN), true);
        e3 && (l2(true), t2(Ca.updateUserConsents([e3])));
      }, className: Ra(Ta, "catchup-btn theme-btn") })] }), r2 && X.jsx(Ri, { children: X.jsx(_e, { text: r2.displayMessage }) })] })] })] });
    }, vi = t.div.withConfig({ componentId: "sc-270453ea-0" })([".loader-center-absolute{text-align:center;}"]), Si = () => {
      var _a3, _b2, _c2, _d, _e2, _f;
      const e2 = V(), a2 = Y(), t2 = G((e3) => e3.bingeNextContentV2), n2 = G((e3) => e3.cmsTranslation), i2 = G((e3) => e3.cmsConfiguration), s2 = G((e3) => e3.rentPurchaseModal), r2 = G((e3) => e3.bingeWrapperV2), o2 = G((e3) => e3.rentPurchaseContent), l2 = G((e3) => e3.player), c2 = G((e3) => e3.login), { onDemand: d2 } = ((_b2 = (_a3 = i2 == null ? void 0 : i2.data) == null ? void 0 : _a3.modules) == null ? void 0 : _b2.transaction) || {}, { rental: u2 = true, purchase: g2 = false } = d2 || {}, { data: p2, loading: h2 } = t2 || {}, { id: f2, episode_name: b2, episode_number: x2, provider_id: y2, actions: C2 } = p2 || {}, { rent: E2, watch: w2, bookmark: _2, purchase: k2 } = C2 || {}, T2 = (_d = (_c2 = n2 == null ? void 0 : n2.data) == null ? void 0 : _c2.player) == null ? void 0 : _d.player, R2 = m(T2, "episodeNotRentedTitle"), N2 = m(T2, "episodeNotPurchasedRentedTitle"), v2 = m(T2, "episodeNotPurchasedTitle"), { showModal: S2 } = s2 || {}, { data: A2 } = r2 || {}, { error: I2, data: L2 } = o2 || {}, { offer_id: P2 } = L2 || {}, [O2, j2] = W.useState(false), [M2, D2] = W.useState(null), { isRecordingEnabled: B2 } = Sa((_f = (_e2 = i2.data) == null ? void 0 : _e2.modules) == null ? void 0 : _f.menu, c2 == null ? void 0 : c2.data), { data: F2 } = l2 || {}, { catalogInfoResponse: z2 } = F2 || {}, H2 = z2 == null ? void 0 : z2.is_adult;
      W.useEffect(() => {
        ((E2 == null ? void 0 : E2.length) || (k2 == null ? void 0 : k2.length)) && (K2(), $2());
      }, [E2, k2]), W.useEffect(() => {
        _2 && e2(ie.setMediaPlayerBookmark(_2));
      }, [_2]), W.useEffect(() => {
        if (w2 == null ? void 0 : w2.length) {
          const t3 = Aa({ watch: w2 });
          (t3 == null ? void 0 : t3.url) && (a2(t3 == null ? void 0 : t3.url, { replace: true }), e2(sa.updatePlayerRetrials({ restartPlayerWithPlayInfo: true }))), j2(false);
        }
      }, [w2]), W.useEffect(() => {
        j2(h2);
      }, [h2]), W.useEffect(() => {
        I2 && (j2(false), e2(St.showRentPurchaseModal(false)));
      }, [I2]), W.useEffect(() => {
        P2 && U2({ id: f2 });
      }, [P2]);
      const K2 = () => {
        e2(St.showRentPurchaseModal(true));
      }, U2 = (a3 = {}) => {
        const { id: t3 } = a3;
        e2(Ia.toggleBingeNextContentLoading()), e2(Ia.fetchBingeNextEpisodeActions(t3, H2)), B2 && e2(Ia.fetchBingeNextEpisodeRecordingActions(t3, H2));
      }, $2 = () => {
        let e3 = "";
        const a3 = !!At(E2), t3 = !!It(k2);
        a3 && t3 ? e3 = N2 : !a3 || g2 && t3 ? !t3 || u2 && a3 || (e3 = v2) : e3 = R2, D2(e3);
      }, Z2 = { showModal: S2, backdropClickHandler: () => {
        e2(St.showRentPurchaseModal(false));
      }, rent: E2, purchase: k2, episodeName: b2, episodeNumber: x2, programId: f2, providerId: y2, isFromBinge: true, onButtonClick: () => {
        j2(true);
      }, bingeData: A2, isAdult: H2 }, q2 = { rent: E2, purchase: k2, updateActiveModal: K2, episodeName: b2, episodeNumber: x2, providerId: y2, isFromBinge: true, showImage: false, showDescription: false, showSeekBar: false, className: "theme-btn retry-btn" };
      return X.jsxs(vi, { children: [X.jsx(di, {}), O2 && X.jsx(oe, { className: "loader-center-absolute", children: X.jsx(ve, {}) }), !O2 && X.jsx(oe, { className: "loader-center-absolute", children: X.jsxs(oe, { className: "message-wrapper", children: [X.jsx(_e, { text: M2, className: "error-message" }), X.jsx(Lt, { ...q2 })] }) }), S2 && X.jsx(Pt, { ...Z2 })] });
    }, Ai = e("p", (e2) => {
      var _a3, _b2;
      const a2 = g(p.PLAYER), { playBackInfoResponse: t2 } = (a2 == null ? void 0 : a2.data) || {};
      if (!t2) return;
      const n2 = ((_b2 = (_a3 = t2 == null ? void 0 : t2.service_items) == null ? void 0 : _a3[0]) == null ? void 0 : _b2.is_trailer) || false;
      return !(void 0 !== e2 ? e2 === d.LIVE : J()) && !n2;
    }), Ii = e("q", (e2) => {
      var _a3, _b2, _c2;
      const a2 = e2 || xa(), t2 = g(p.MEDIA_PLAYER), n2 = g(p.PLAYER), { durations: i2 } = t2 || {}, { playBackInfoResponse: s2, record_state: r2 } = (n2 == null ? void 0 : n2.data) || {}, { program_id: o2, season_id: l2, series_id: c2, title_id: u2, service_items: h2, station_id: m2, start_time: f2, end_time: b2, listing_guid: x2 } = s2 || {}, { start_utc: y2, end_utc: C2 } = r2 || {}, E2 = h2 && ((_a3 = h2[0]) == null ? void 0 : _a3.catchup_id), w2 = h2 && ((_b2 = h2[0]) == null ? void 0 : _b2.recording_id), _2 = h2 && ((_c2 = h2[0]) == null ? void 0 : _c2.media_id), { magentaSeekerValue: k2, contentDuration: T2 } = i2 || {};
      if (k2 <= 0 || T2 <= 0) return false;
      const R2 = { time_seconds: k2, runtime_seconds: T2, program_id: o2, videoType: a2, media_id: _2 };
      return a2 === d.CATCHUP && E2 ? (R2.id = E2, R2.start_time = f2, R2.end_time = b2) : a2 === d.RECORDING && w2 ? (R2.id = w2, R2.start_time = f2 || y2, R2.end_time = b2 || C2, x2 && (R2.listing_guid = x2)) : a2 === d.VOD && u2 && (R2.id = u2), a2 !== d.VOD && (R2.station_id = m2), l2 && c2 && (R2.season_id = l2, R2.series_id = c2), R2;
    }), Li = e("t", (e2, a2) => {
      const t2 = m(a2 == null ? void 0 : a2.player, "retry"), n2 = m(a2 == null ? void 0 : a2.error, "generalMessage"), { errorType: i2, code: s2 = "" } = e2 || {};
      return i2 === La.SELECTOR ? Pa(e2, a2) : i2 === La.SDK_ERROR ? ((e3, a3) => {
        const { code: t3 } = e3 || {}, n3 = Number(t3);
        let i3 = "";
        const s3 = m(a3 == null ? void 0 : a3.error, "generalMessage"), r2 = m(a3 == null ? void 0 : a3.error, "playerErrorTimeout"), o2 = m(a3 == null ? void 0 : a3.player, "retry");
        let l2 = {};
        switch (n3) {
          case 1e3:
          case 1001:
          case 1002:
          default:
            i3 = aa(s3, [n3]), l2 = { errorCode: n3, errorMessage: i3, retry: true, retryMessage: o2 };
            break;
          case 1003:
            i3 = aa(r2, [n3]), l2 = { errorCode: n3, errorMessage: i3, retry: true, retryMessage: o2 };
            break;
          case 1004:
          case 1005:
          case 1006:
          case 1007:
          case 1008:
          case 1009:
          case 1010:
          case 2e3:
          case 2001:
          case 2003:
          case 2004:
          case 2005:
          case 2007:
          case 2008:
          case 2009:
          case 2010:
          case 2011:
          case 3e3:
          case 3001:
          case 3002:
          case 3003:
          case 3004:
          case 3005:
          case 3006:
          case 3007:
          case 3008:
          case 3009:
          case 3010:
          case 3011:
          case 3012:
          case 3013:
          case 3014:
          case 3015:
          case 3016:
          case 3017:
          case 3018:
          case 3019:
          case 3100:
          case 3101:
          case 3102:
          case 3103:
          case 3200:
          case 4e3:
          case 4001:
          case 4002:
          case 4003:
          case 4004:
          case 4005:
          case 4006:
          case 4007:
          case 4008:
          case 4009:
          case 4010:
          case 4011:
          case 4012:
          case 4014:
          case 4015:
          case 4016:
          case 4017:
          case 4018:
          case 4020:
          case 4021:
          case 4023:
          case 4024:
          case 4025:
          case 4026:
          case 4027:
          case 4028:
          case 4030:
          case 4032:
          case 4033:
          case 4034:
          case 4035:
          case 4036:
          case 4037:
          case 4038:
          case 4039:
          case 4040:
          case 5005:
          case 6e3:
          case 6001:
          case 6002:
          case 6003:
          case 6004:
          case 6005:
          case 6006:
          case 6007:
          case 6008:
          case 6010:
          case 6012:
          case 6013:
          case 6014:
          case 6015:
          case 6100:
          case 6101:
          case 6200:
          case 6201:
          case 6202:
          case 7e3:
          case 7001:
          case 7002:
          case 7003:
          case 7100:
          case 7101:
          case 7102:
          case 7103:
          case 7104:
          case 7200:
          case 7300:
          case 8e3:
          case 8001:
          case 8002:
          case 8003:
          case 8004:
          case 9e3:
          case 9001:
          case 9002:
          case 9100:
          case 9101:
          case 9200:
          case 9201:
          case 9300:
          case 9301:
          case 9302:
          case 1e4:
          case 10001:
          case 10003:
          case 11e3:
          case 11001:
          case 12e3:
          case 12001:
            i3 = aa(s3, [n3]), l2 = { errorCode: n3, errorMessage: i3, retry: false, retryMessage: "" };
        }
        return l2;
      })(e2, a2) : { errorCode: s2, errorMessage: aa(n2, [s2]), retry: true, retryMessage: t2 };
    }), Pi = (e2) => {
      const a2 = g(p.PLAYER), t2 = g(p.MEDIA_PLAYER), { data: n2, playbackType: i2 } = a2 || {}, { tracks: s2 } = t2 || {}, { playBackInfoResponse: r2, catalogInfoResponse: c2 } = n2 || {}, { selectedAudioTrack: d2, selectedSubtitleTrack: h2 } = s2 || {}, { channel_number: m2, program_id: b2, season_id: x2, station_id: y2, episode_name: C2, episode_number: E2, service_items: w2, content_type: _2 } = r2 || {}, { age_rating: k2, is_adult: T2, title: R2 } = c2 || {}, { media_id: N2, service_id: v2 } = w2 && w2[0] || {}, { watchedDuration: S2, initiationTime: A2, significantDuration: I2, refUsecaseId: L2 } = e2 || {}, P2 = { watched_duration: S2, content_initiation_time: A2, significant_duration: I2, content_item_id: b2, VOD_type: ji(i2, _2), playback_type: Oi(i2), episode_name: C2 || R2, episode_number: E2 || null, episode_id: b2, seasonName: null, seasonId: x2 || null, content_channel_id: f(m2) ? m2 : null, content_station_id: y2 || null, content_media_id: N2, content_service_id: v2 || null, content_audio_language: d2 || null, content_subtitle_language: h2 || null, content_quality: null, content_genre: null, content_release_year: null, content_age_rating: k2, content_is_new: null, content_is_live: u.LIVE === i2, content_is_adult: T2, content_encoding: null, event_action: l.PLAYER.CONTENT_SIGNIFICANTLY_PLAYED, category: l.CATEGORIES.PLAYER, label_str: l.LABEL_STR.PLAYER, event_value: null, refUsecase: L2 || Oa(ja.REF_USECASE_ID) };
      o(P2);
    }, Oi = (e2) => e2 === u.LIVE ? u.LIVE : e2 === u.VOD ? u.VOD : e2 === u.CATCHUP ? u.CATCHUP : e2 === u.RECORDING ? u.RECORDING : null, ji = (e2, a2) => e2 === u.VOD && a2 ? a2 : null, Mi = (e2, a2) => {
      const t2 = Di() || {};
      t2[e2] = a2, Da(Ba, t2);
    }, Di = () => Fa(Ba), Bi = (e2) => {
      const { programId: a2, videoType: t2, totalDuration: n2, initiationTime: i2, thresholdDuration: s2, significantWatchPercantage: r2, refUsecaseId: o2 } = e2 || {}, l2 = ((e3) => {
        const a3 = Di();
        if (a3) return a3[e3] ? a3[e3] : null;
      })(a2);
      if (l2 && l2.eventSent || !n2) return;
      const c2 = Ma();
      if (c2 < s2 && t2 !== d.VOD && !l2) return;
      const u2 = r2 * n2 / 100;
      let h2, m2 = false;
      if (l2) {
        const { watchedDuration: e3, initiationTime: t3 } = l2 || {}, n3 = c2 + e3;
        return n3 > u2 && (Pi({ watchedDuration: c2, initiationTime: t3, significantDuration: u2, refUsecaseId: o2 }), m2 = true), h2 = { watchedDuration: n3, initiationTime: t3, eventSent: m2 }, void Mi(a2, h2);
      }
      const { precision: f2 } = g(p.INITIAL_CONFIGURATION) || {}, b2 = i2 || +E({ precision: f2 });
      c2 > u2 && (Pi({ watchedDuration: c2, initiationTime: b2, significantDuration: u2, refUsecaseId: o2 }), m2 = true), h2 = { watchedDuration: c2, initiationTime: b2, eventSent: m2 }, Mi(a2, h2);
    }, Fi = e("v", (e2 = l.PLAYER.STOPPED) => {
      var _a3;
      const a2 = g(p.PLAYER), t2 = g(p.MEDIA_PLAYER), n2 = g(p.CMS_CONFIGURATION), { data: i2, error: s2, playbackType: r2 } = a2 || {}, { playBackInfoResponse: o2 } = i2 || {}, { durations: c2 } = t2 || {}, { station_id: d2, start_time: u2, channel_number: h2, program_id: m2, end_time: b2, service_items: x2 } = o2 || {}, { contentDuration: C2, videoInitiationTime: E2 } = c2 || {}, w2 = (_a3 = x2 == null ? void 0 : x2[0]) == null ? void 0 : _a3.media_id, { thresholdDuration: _2, significantWatchPercantage: k2 } = n2.data.modules.recommendation.thinkAnalytics || {}, T2 = Ue(Ye.REF_USECASE_ID);
      if (za(Ye.REF_USECASE_ID), !i2) return;
      let R2 = null;
      if (C2 && E2 && (R2 = { programId: m2, videoType: r2, significantWatchPercantage: k2, thresholdDuration: _2, totalDuration: C2, initiationTime: E2, refUsecaseId: T2 }), Bi(R2), !w2 && !m2 && !d2 && !u2 && !b2 && !f(h2) || s2) return;
      const N2 = Le(), v2 = y(), S2 = N2 === Pe.mediaKind && (v2 == null ? void 0 : v2.getPlayerAnalyticsData()) || null;
      Ha(S2), ta(e2);
    }), zi = () => {
      const e2 = g(p.PLAYER), a2 = g(p.MEDIA_PLAYER), { playbackType: t2 } = e2 || {}, { playBackInfoResponse: n2 } = (e2 == null ? void 0 : e2.data) || {}, { start_time: i2, end_time: s2, program_id: r2, station_id: d2 } = n2 || {}, { isTimeShiftAvailable: u2 } = (a2 == null ? void 0 : a2.trickplay) || {}, m2 = h();
      ((e3) => {
        const a3 = { ...e3, category: l.CATEGORIES.PLAYER, event_action: c.SCREEN_VIEWED, label_str: l.LABEL_STR.PLAYER, start_time: e3.start_time || null, end_time: e3.end_time || null };
        Ka(`${l.PAGE_IDS.PLAYER}${Ua}${a3.content_item_id}`, a3.label_str), o(a3);
      })({ playback_type: Yt(t2.toLocaleUpperCase(), u2), content_item_id: r2, video_id: m2 == null ? void 0 : m2.mediaId, station_id: d2, start_time: i2, end_time: s2, playback_session_id: x() || null });
    }, Hi = t.div.withConfig({ componentId: "sc-60683dfb-0" })([""]), Ki = () => {
      var _a3, _b2;
      const e2 = V(), a2 = Y(), t2 = G((e3) => e3.player), n2 = G((e3) => e3.cmsTranslation), i2 = G((e3) => e3.cmsConfiguration), s2 = G((e3) => e3.rentPurchaseContent), r2 = G((e3) => e3.playerVodSubsciption), { onDemand: o2 } = i2.data.modules.transaction || {}, { rental: l2 = false } = o2 || {}, { playBackInfoResponse: c2, catalogInfoResponse: d2 } = (t2 == null ? void 0 : t2.data) || {}, { program_id: u2, episode_name: g2, series_name: p2 } = c2 || {}, { is_adult: h2 } = d2 || {}, { loading: f2, error: b2, data: x2 } = r2 || {}, { actions: y2, provider_id: C2 } = x2 || {}, { rent: E2, purchase: w2, bookmark: _2, watch: k2 } = y2 || {}, { error: T2, data: R2, loading: N2 } = s2 || {}, { offer_id: v2 } = R2 || {}, [S2, A2] = W.useState(null), I2 = (_a3 = n2.data.player) == null ? void 0 : _a3.player, L2 = (_b2 = n2.data.player) == null ? void 0 : _b2.error, P2 = { tvodEstContentNotPurchasedMessage: m(I2, "tvodEstContentNotPurchasedMessage"), tvodEstContentNotPurchasedNotAllowed: m(I2, "tvodEstContentNotPurchasedNotAllowed"), tvodEstContentPurchaseButtonTitle: m(I2, "tvodEstContentPurchaseButtonTitle"), tvodEstActionsFailed: m(L2, "tvodEstActionsFailed"), tvodEstSubscrptionFailed: m(L2, "tvodEstSubscrptionFailed"), retryText: m(I2, "retry") }, { tvodEstContentNotPurchasedMessage: O2, tvodEstContentNotPurchasedNotAllowed: j2, tvodEstContentPurchaseButtonTitle: M2, tvodEstActionsFailed: D2, tvodEstSubscrptionFailed: B2, retryText: F2 } = P2, z2 = T2 && B2 || b2 && D2 || (l2 ? O2 : j2), H2 = l2 && (b2 || T2 ? F2 : M2), K2 = l2 && (f2 || N2 || x2 && R2);
      W.useEffect(() => {
        e2(sa.toggleLoading(false)), U2(z2), ca("", z2), ta();
      }, []), W.useEffect(() => {
        S2 && (f2 || x2 || e2(Ya.fetchPlayerVodSubscriptionActions(u2, h2)));
      }, [S2, x2]), W.useEffect(() => {
        (T2 || b2) && A2(null);
      }, [T2, b2]), W.useEffect(() => {
        _2 && e2(ie.setMediaPlayerBookmark(_2));
      }, [_2]), W.useEffect(() => {
        v2 && e2(Ya.fetchPlayerVodSubscriptionActions(u2, h2));
      }, [v2]), W.useEffect(() => {
        if (k2 == null ? void 0 : k2.length) {
          const t3 = Aa({ watch: k2 });
          (t3 == null ? void 0 : t3.url) && (a2(t3 == null ? void 0 : t3.url, { replace: true }), e2(sa.updatePlayerRetrials({ restartPlayerWithPlayInfo: true })));
        }
      }, [k2]);
      const U2 = (e3) => {
        const a3 = { errorMessage: e3 };
        ra(), Wt(a3);
      }, $2 = { retryButtonText: H2, message: z2, retryButtonHandler: () => {
        l2 && (T2 || b2 || !R2) && A2(Va.RENT_PURCHASE_MODAL);
      } }, Z2 = { showModal: Va.RENT_PURCHASE_MODAL === S2, backdropClickHandler: () => {
        A2(null);
      }, rent: E2, purchase: w2, programId: u2, providerId: C2, isFromBinge: true, bingeData: { name: g2 || p2 }, isAdult: h2 };
      return X.jsxs(Hi, { children: [X.jsx(di, {}), K2 && X.jsx(oe, { className: "loader-center-absolute", children: X.jsx(ve, {}) }), !K2 && X.jsx(pi, { ...$2 }), Va.RENT_PURCHASE_MODAL === S2 && x2 && X.jsx(Pt, { ...Z2 })] });
    }, Ui = ({ children: e2 }) => X.jsx(cn, { children: e2 }), Yi = t.div.withConfig({ componentId: "sc-65af6181-0" })(["position:relative;width:100%;height:100%;.poster-image{position:absolute;height:100%;width:100%;margin:auto;}"]), Vi = t.section.withConfig({ componentId: "sc-65af6181-1" })(["width:100%;height:100%;position:absolute;top:0;right:0;bottom:0;left:0;background:rgba(0,0,0,0.7);z-index:", ";transition:opacity 200ms ease;pointer-events:all;"], n.OVERLAY), Gi = t.footer.withConfig({ componentId: "sc-65af6181-2" })(["position:absolute;bottom:0;width:100%;padding:48px 32px;@media (max-width:", "px){padding:48px 25px 164px;}@media (max-width:", "px){padding:16px;}p{font-size:", ";line-height:", ";margin-bottom:24px;@media (max-width:", "px){font-size:", ";line-height:", ";}@media (max-width:", "px){font-size:", ";line-height:", ";margin-bottom:16px;}}button{border-radius:3px;padding:10px 16px;font-size:", ";line-height:", ";@media (max-width:", "px){font-size:", ";line-height:", ";width:100%;}}"], s.tabletPortrait, s.mobile, i.heading, H.height26, s.tabletPortrait, i.EIGHTEEN, H.TWENTY_TWO, s.mobile, i.subHeading, H.height20, i.subHeading, H.height28, s.mobile, i.subHeading, H.height20), Wi = t.section.withConfig({ componentId: "sc-30a0f9f4-0" })(["display:flex;align-items:center;justify-content:center;position:absolute;width:100%;height:100%;top:0;left:0;right:0;z-index:", ";.play-pause{img{height:68px;width:56px;margin:0px 159px;}}"], n.MID_SECTION), $i = t.section.withConfig({ componentId: "sc-30a0f9f4-1" })(["display:flex;justify-content:space-evenly;width:100%;align-items:center;img{width:57px;height:57px;&.autoplay-icon{width:81px;height:81px;}}"]), Zi = (e2) => {
      const { image: a2, seekerHandler: t2 } = e2;
      return X.jsx(ue, { image: a2, imageHandler: t2 });
    }, qi = (e2) => {
      const a2 = { playback_duration: 0, event_value: qa.BUTTON, ...e2, category: l.CATEGORIES.PLAYER, event_action: c.CONTENT_FORWARDED, label_str: l.LABEL_STR.PLAYER };
      o(a2);
    }, Qi = (e2) => {
      const a2 = { event_value: qa.BUTTON, ...e2, category: l.CATEGORIES.PLAYER, event_action: c.CONTENT_REWINDED, label_str: l.LABEL_STR.PLAYER };
      o(a2);
    }, Ji = e("a", (e2, a2 = false) => {
      const t2 = Gt();
      if (a2 && (e2 -= t2.current_playback_time, t2.event_value = qa.SEEKBAR), e2) {
        const a3 = Vt({ ...t2, [e2 > 0 ? Qa.FORWARDED_TIME : Qa.REWINDED_TIME]: Math.abs(e2) });
        (e2 > 0 ? qi : Qi)(a3);
      }
    }), Xi = (e2) => {
      const a2 = { event_value: Ja.USER, ...e2, category: l.CATEGORIES.PLAYER, event_action: c.CONTENT_PAUSED, label_str: l.LABEL_STR.PLAYER };
      o(a2);
    }, es = (e2) => {
      const a2 = { event_value: Ja.USER, ...e2, category: l.CATEGORIES.PLAYER, event_action: c.CONTENT_PLAYED, label_str: l.LABEL_STR.PLAYER };
      o(a2);
    }, as = t.div.withConfig({ componentId: "sc-a18a697-0" })(["position:fixed;top:50%;right:32px;display:flex;align-items:center;z-index:", ";transform:translateY(-50%);@media (max-width:", "px){right:13px;}@media (max-width:", "px){right:5px;}span{color:", ";font-size:", ";font-weight:400;line-height:", ";}.controller{display:flex;flex-direction:column;align-items:center;width:80px;div{display:flex;margin:14px 0;height:32px;img{max-height:32px;max-width:80px;padding:0 11px;}}.arrow{width:32px;height:32px;display:inline-block;cursor:pointer;}.down{transform:rotate(180deg);}button{background:none;}}"], n.ZAPPING_CONTROLS, s.tabletPortrait, s.mobileLarge, r.fadedBlack, i.heading, H.height32), ts = "data:image/svg+xml,%3csvg%20width='36'%20height='36'%20viewBox='0%200%2036%2036'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.86073%2023.9903C3.44459%2023.5289%203.48125%2022.8176%203.94262%2022.4014L18.0002%209.72188L32.0616%2022.4013C32.523%2022.8174%2032.5598%2023.5288%2032.1437%2023.9902C31.7276%2024.4516%2031.0162%2024.4884%2030.5548%2024.0723L18%2012.7529L5.44961%2024.0722C5.0212%2024.4586%204.37722%2024.4546%203.95422%2024.0827L3.86073%2023.9903Z'%20fill='%23FCFCFC'/%3e%3c/svg%3e", ns = () => {
      const { zapUp: e2, zapDown: a2, zappedProgram: t2 } = W.useContext(ln), n2 = G((e3) => e3.player), i2 = G((e3) => e3.initialConfiguration), s2 = G((e3) => e3.channelsOrder), r2 = G((e3) => e3.cmsTranslation), o2 = h(), { epgChannels: l2 } = i2 || {}, { hashedList: c2 } = l2 || {}, { catalogInfoResponse: d2, playBackInfoResponse: u2 } = (n2 == null ? void 0 : n2.data) || {}, { channel_logo: g2 } = d2 || {}, { channel_number: p2, call_letters: f2 } = u2 || {}, b2 = u2 ? p2 : o2 == null ? void 0 : o2.channelNumber, x2 = t2 ? t2 == null ? void 0 : t2.channel_logo : g2, y2 = t2 ? t2.channel_number : b2, C2 = c2 && c2[y2], E2 = Mt({ channelNumber: y2, channelPosition: C2 == null ? void 0 : C2.position }), w2 = r2.data.tvCore, _2 = w2 == null ? void 0 : w2.accessibilityCore, k2 = { channelNumber: m(_2, "channelNumber") }, { data: T2 } = s2 || {}, R2 = T2 == null ? void 0 : T2.indexOf(E2), { zapKeyNext: N2, zapKeyPrevious: v2 } = re({ translationKey: ["zapKeyNext", "zapKeyPrevious"], moduleKey: "accessibilityPlayer", tvCoreTranslations: w2 });
      return X.jsx(as, { children: X.jsxs(oe, { className: "controller", children: [X.jsx(ce, { buttonHandler: e2, children: X.jsx(ue, { image: ts, className: "arrow", altText: T2 && aa(v2, [T2[R2 - 1]]) }) }), X.jsxs(oe, { children: [E2 && X.jsx(be, { "aria-description": k2.channelNumber, children: E2 }), x2 && X.jsx(ue, { image: x2, altText: f2 }), !x2 && X.jsx(ue, { image: Ht, altText: f2 })] }), X.jsx(ce, { buttonHandler: a2, children: X.jsx(ue, { image: ts, className: "arrow down", altText: T2 && aa(N2, [T2[R2 + 1]]) }) })] }) });
    }, is = e("M", () => {
      const e2 = V(), a2 = G((e3) => e3.cmsConfiguration), t2 = G((e3) => e3.cmsTranslation), n2 = G((e3) => e3.userConsent), i2 = G((e3) => e3.mediaPlayer), s2 = G((e3) => e3.playerOnNow), r2 = G((e3) => e3.player), { playerConfig: o2, uiConfig: l2, trickplay: c2, durations: d2 } = i2 || {}, { loading: u2 } = r2 || {}, { isPlayingStarted: g2, isSeeking: p2, isAutoPlayBlocked: h2, isPlaying: m2, isCatchupButLiveProgram: f2 = false, playPauseLoading: b2 } = o2 || {}, { isRWEnabled: x2, isFFEnabled: C2, isTimeShiftAvailable: E2 } = c2 || {}, { magentaSeekerValue: w2, aquaSeekerValue: _2, contentDuration: k2 } = d2 || {}, { isMiniEpgListVisible: T2, keyPressed: R2, frequency: N2, longPress: v2, showPlayerElements: S2 } = l2 || {}, { isCatchupConsentEnabled: A2 } = n2 || {}, { catchupOptin: I2 } = a2.data.modules.userConsent || {}, { enabled: L2 } = I2 || {}, [P2, O2] = W.useState(""), j2 = y(), [M2, D2] = W.useState(Ot), [B2, F2] = W.useState(false), [z2] = W.useState(J()), { zapping: H2 } = a2.data.modules.player || {}, { data: K2 } = s2 || {}, U2 = t2.data.tvCore, { rewindIcon: Y2, playIcon: $2, forwardIcon: Z2, pauseIcon: q2 } = re({ translationKey: ["rewindIcon", "playIcon", "forwardIcon", "pauseIcon"], moduleKey: "accessibilityPlayer", tvCoreTranslations: U2 });
      W.useEffect(() => () => {
        te();
      }, []), W.useEffect(() => {
        p2 && te();
      }, [p2]), W.useEffect(() => {
        const e3 = wn(T2);
        O2(e3);
      }, [T2]), W.useEffect(() => {
        D2(m2 ? Xa : Ot);
      }, [m2]), W.useEffect(() => {
        F2(Q2());
      }, [E2]);
      const Q2 = () => {
        const e3 = !(!J() || !E2 || ce2());
        return !!(!J() && E2 || e3);
      };
      W.useEffect(() => {
        R2 !== pe.ARROW_LEFT && R2 !== pe.ARROW_RIGHT || p2 || ee2(R2);
      }, [p2, N2]), W.useEffect(() => (R2 && R2 === pe.SPACE && (B2 || h2) && at(() => {
        ae(), de2(), Ze();
        const e3 = setTimeout(() => {
          te(), clearTimeout(e3);
        }, 0);
      }, it)(), () => {
      }), [R2]);
      const ee2 = (e3) => {
        ae(), e3 === pe.ARROW_LEFT ? se2() : oe2();
        const a3 = document.querySelector(".scrubber-button");
        a3 == null ? void 0 : a3.focus(), Ze(), te();
      }, ne2 = (a3) => {
        if (!k2) return;
        let t3 = w2 + a3;
        if (t3 < 0 && (t3 = 0), ((e3) => {
          const a4 = Le() === Pe.mediaKind ? We.VIDEO_FRAGMENT_THRESHOLD : 0;
          return J() && _2 && e3 > _2 && e3 - _2 + a4 >= nt;
        })(t3)) return Ge(We.ON_LIVE_EDGE), void te();
        if (Ji(a3), !J() && !f2) {
          if (t3 > k2) return void e2(ie.updatePlayerConfig({ isVideoEnded: true }));
          e2(ie.updateDurations({ elapsedDuration: tt(t3) }));
        }
        e2(ie.updateDurations({ magentaSeekerValue: t3 })), j2.seek(t3);
      }, se2 = () => {
        Ge(We.BACKWARD), le2(x2) && 0 != N2 ? ne2(-nt * N2) : le2(x2) && 0 === N2 && ne2(-nt);
      }, oe2 = () => {
        Ge(We.FORWARD), le2(C2) && 0 != N2 ? ne2(nt * N2) : le2(C2) && 0 === N2 && ne2(nt);
      }, le2 = (e3) => !(!e3 || !E2), ce2 = () => et(L2, A2, E2), de2 = () => {
        p2 || b2 || (((e3) => {
          const a3 = Vt();
          (e3 ? Xi : es)(a3);
        })(m2), j2.playPause());
      };
      return X.jsxs(Wi, { className: P2, children: [!v2 && k2 >= 0 && S2 && !u2 && X.jsxs($i, { children: [g2 && !p2 && X.jsx(Ut, { className: "transparent", id: "overlay-rewind-icon", onMouseOver: ae, onMouseOut: te, disabled: !(x2 && E2 && (!J() || !ce2())), onClick: se2, "aria-label": Y2, children: X.jsx(Zi, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e8171DBBB-56A4-4694-92A9-E379AEB9104Csvg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-481.000000,%20-810.000000)'%3e%3cg%20id='Icon-/-Chromecast-Copy-10'%20transform='translate(481.000000,%20810.000000)'%3e%3crect%20id='Helper'%20x='0'%20y='0'%20width='24'%20height='24'%3e%3c/rect%3e%3cg%20id='Mask'%20transform='translate(12.213957,%2012.033169)%20scale(-1,%201)%20translate(-12.213957,%20-12.033169)%20translate(2.713957,%201.533169)'%20fill='%23FFFFFF'%3e%3cpath%20d='M18.3301186,15.8049539%20C15.6329726,20.5306876%209.61021935,22.1321862%204.92294615,19.4280164%20C0.235672954,16.7238465%20-1.38785184,10.685409%201.30929419,5.95967529%20C3.8755108,1.52273642%209.40073228,-0.210032609%2014.0094478,1.99530979%20L15.1616267,1.95399252e-14%20L18.0682598,5.85465899%20L11.5217889,6.30097828%20L13.3286148,3.17674322%20C9.08650167,1.23394158%204.08499787,3.12423507%202.14724247,7.37739541%20C0.20948707,11.6305557%202.0948707,16.6450843%206.33698387,18.5878859%20C10.2910523,20.3994172%2014.9783255,18.8766808%2017.1517539,15.0960938%20C17.3350551,14.7547908%2017.7540292,14.6497745%2018.0944457,14.833553%20C18.4086763,15.0698397%2018.5134198,15.4899049%2018.3301186,15.8049539%20Z%20M12.1491754,14.4303656%20L12.1491754,9.61428573%20C12.2964275,9.72952651%2012.4420769,9.80635254%2012.5861279,9.84476613%20C12.7301788,9.88317972%2012.9494531,9.90398677%2013.2439573,9.9071879%20L13.2439573,9.09570485%20C12.8214078,9.08290032%2012.5157042,8.99006887%2012.3268374,8.81720771%20C12.1379706,8.64434655%2011.9971229,8.33064027%2011.90429,7.87607944%20L11.1456254,7.87607944%20L11.1456254,14.4303656%20L12.1491754,14.4303656%20Z%20M8.06466304,7.73683087%20C6.78421001,7.73683087%206.1439931,8.87961806%206.1439931,11.1652267%20C6.1439931,12.2888242%206.30244679,13.1355111%206.61935891,13.7053127%20C6.9426733,14.2815166%207.41643382,14.5696142%208.04065467,14.5696142%20C9.32430883,14.5696142%209.96612628,13.4252264%209.96612628,11.1364167%20C9.96612628,10.0032157%209.80607205,9.16133049%209.4859588,8.61073569%20C9.14983988,8.02812956%208.67607936,7.73683087%208.06466304,7.73683087%20Z%20M8.05986137,8.62514072%20C8.38317576,8.62514072%208.61525439,8.82440823%208.75610422,9.22294923%20C8.89695405,9.62149024%208.96737791,10.2753118%208.96737791,11.1844334%20C8.96737791,12.0423369%208.90335622,12.6585457%208.77531092,13.0330782%20C8.62485769,13.4652311%208.38157526,13.6813043%208.04545634,13.6813043%20C7.68052723,13.6813043%207.43244318,13.4284186%207.30119674,12.9226397%20C7.19555937,12.5224981%207.14274147,11.9174932%207.14274147,11.1076066%20C7.14274147,10.3329325%207.20196154,9.7375308%207.32040344,9.32138357%20C7.45485101,8.85721935%207.70133452,8.62514072%208.05986137,8.62514072%20Z'%20id='Combined-Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" }) }), (h2 || B2 && g2) && X.jsx(Ut, { className: "transparent", onMouseOver: ae, onMouseOut: te, onClick: de2, id: `footer-${m2 || h2 ? "pause" : "play"}-icon`, "aria-label": `${m2 || h2 ? q2 : $2}`, children: X.jsx(ue, { image: M2 }) }), g2 && !p2 && X.jsx(Ut, { className: "transparent", id: "overlay-forward-icon", onMouseOver: ae, onClick: oe2, onMouseOut: te, disabled: !(C2 && E2 && (!J() || !ce2())), "aria-label": Z2, children: X.jsx(Zi, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e3ED40F36-D8C2-460E-9B51-209512B56A0Csvg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-631.000000,%20-810.000000)'%3e%3cg%20id='Icon-/-Chromecast-Copy-11'%20transform='translate(631.000000,%20810.000000)'%3e%3crect%20id='Helper'%20x='0'%20y='0'%20width='24'%20height='24'%3e%3c/rect%3e%3cg%20id='Mask'%20transform='translate(3.381281,%201.533169)'%20fill='%23FFFFFF'%3e%3cpath%20d='M18.3301186,15.8049539%20C15.6329726,20.5306876%209.61021935,22.1321862%204.92294615,19.4280164%20C0.235672954,16.7238465%20-1.38785184,10.685409%201.30929419,5.95967529%20C3.8755108,1.52273642%209.40073228,-0.210032609%2014.0094478,1.99530979%20L15.1616267,-9.41469125e-14%20L18.0682598,5.85465899%20L11.5217889,6.30097828%20L13.3286148,3.17674322%20C9.08650167,1.23394158%204.08499787,3.12423507%202.14724247,7.37739541%20C0.20948707,11.6305557%202.0948707,16.6450843%206.33698387,18.5878859%20C10.2910523,20.3994172%2014.9783255,18.8766808%2017.1517539,15.0960938%20C17.3350551,14.7547908%2017.7540292,14.6497745%2018.0944457,14.833553%20C18.4086763,15.0698397%2018.5134198,15.4899049%2018.3301186,15.8049539%20Z%20M7.23877497,14.4303656%20L7.23877497,9.61428573%20C7.09152287,9.72952651%206.94587352,9.80635254%206.80182256,9.84476613%20C6.65777159,9.88317972%206.4384973,9.90398677%206.1439931,9.9071879%20L6.1439931,9.09570485%20C6.5665426,9.08290032%206.87224618,8.99006887%207.061113,8.81720771%20C7.24997982,8.64434655%207.39082754,8.33064027%207.48366039,7.87607944%20L8.24232501,7.87607944%20L8.24232501,14.4303656%20L7.23877497,14.4303656%20Z%20M11.3232874,7.73683087%20C12.6037404,7.73683087%2013.2439573,8.87961806%2013.2439573,11.1652267%20C13.2439573,12.2888242%2013.0855036,13.1355111%2012.7685915,13.7053127%20C12.4452771,14.2815166%2011.9715166,14.5696142%2011.3472957,14.5696142%20C10.0636416,14.5696142%209.42182413,13.4252264%209.42182413,11.1364167%20C9.42182413,10.0032157%209.58187836,9.16133049%209.90199162,8.61073569%20C10.2381105,8.02812956%2010.711871,7.73683087%2011.3232874,7.73683087%20Z%20M11.328089,8.62514072%20C11.0047747,8.62514072%2010.772696,8.82440823%2010.6318462,9.22294923%20C10.4909964,9.62149024%2010.4205725,10.2753118%2010.4205725,11.1844334%20C10.4205725,12.0423369%2010.4845942,12.6585457%2010.6126395,13.0330782%20C10.7630927,13.4652311%2011.0063751,13.6813043%2011.3424941,13.6813043%20C11.7074232,13.6813043%2011.9555072,13.4284186%2012.0867537,12.9226397%20C12.192391,12.5224981%2012.2452089,11.9174932%2012.2452089,11.1076066%20C12.2452089,10.3329325%2012.1859889,9.7375308%2012.067547,9.32138357%20C11.9330994,8.85721935%2011.6866159,8.62514072%2011.328089,8.62514072%20Z'%20id='Combined-Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" }) })] }), z2 && H2.enabled && K2 && !T2 && X.jsx(ns, {})] });
    }), ss = ({ playerData: e2 }) => {
      var _a3, _b2, _c2;
      const a2 = Y(), t2 = G((e3) => e3.initialConfiguration), n2 = G((e3) => e3.cmsTranslation), { epgChannels: i2 } = t2 || {}, { catalogInfoResponse: s2, playBackInfoResponse: r2 } = e2 || {}, { channel_id: o2, channel_number: l2, channelType: c2, posterImageUrl: d2, programCTA: u2 } = r2 || {}, { title: g2 } = s2 || {}, p2 = (_a3 = i2 == null ? void 0 : i2.hashedList) == null ? void 0 : _a3[l2], h2 = m((_c2 = (_b2 = n2.data) == null ? void 0 : _b2.player) == null ? void 0 : _c2.player, "syntheticWatchNow");
      return X.jsxs(Yi, { children: [X.jsxs(Vi, { children: [X.jsx(di, {}), X.jsx(is, {}), p2 && X.jsxs(Gi, { children: [(p2 == null ? void 0 : p2.description) && X.jsx(_e, { text: p2.description }), (u2 == null ? void 0 : u2.deeplink) && X.jsx(ce, { className: "theme-btn", buttonHandler: () => {
        const e3 = st(u2.deeplink);
        a2(`/${e3}${-1 === e3.indexOf("?") ? "?" : "&"}${ye.CHANNEL_ID}=${o2 || ""}&${ye.CHANNEL_TYPE}=${c2 || ""}`);
      }, text: p2.cta.title || h2 })] })] }), d2 && X.jsx(ue, { className: "poster-image", image: d2, altText: g2 || "" })] });
    }, rs = t.div.withConfig({ componentId: "sc-ee6ea381-0" })([".mobile-device-message{position:fixed;top:0;left:0;width:100%;height:100%;background-color:#1a1a1a;display:flex;flex-direction:column;z-index:9999;background-color:", ";}.mobile-message-container{width:100%;height:100%;display:flex;flex-direction:column;}.mobile-main-content{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:40px 20px;text-align:center;}.title{font-family:", ";font-size:", ";font-weight:500;line-height:", ";color:", ";}.description{font-family:", ";font-size:", ";line-height:", ";color:", ";margin-bottom:42px;margin-top:10px;}.btn{width:100%;}"], r.darkGray, Ae.regular, i.title, H.height24, r.white, Ae.regular, i.subHeading, H.EIGHTEEN, r.white), os = () => {
      var _a3, _b2;
      const e2 = Y(), a2 = we(), t2 = G((e3) => e3.cmsTranslation), { title: n2, description: i2, gobackbutton: s2 } = ((_b2 = (_a3 = t2.data.player) == null ? void 0 : _a3.error) == null ? void 0 : _b2.mweb) || {};
      return X.jsx(rs, { children: X.jsx(oe, { className: "mobile-device-message", children: X.jsxs(oe, { className: "mobile-message-container", children: [X.jsx(oe, { className: "mobile-message-header", children: X.jsx(rt, { isAndroid: v.isAndroid, isIOs: v.isIOS }) }), X.jsxs(oe, { className: "mobile-main-content", children: [X.jsx(oe, { className: "title", children: n2 }), X.jsx(oe, { className: "description", children: i2 }), X.jsx(ce, { className: "btn secondary-btn", text: s2, buttonHandler: () => {
        _n(e2, a2);
      } })] })] }) }) });
    };
    let ls = false;
    const cs = (e2) => {
      const { moduleLoader: a2, LoadingComponent: t2, moduleModifier: n2 } = e2, [i2, s2] = W.useState(false);
      W.useEffect(() => s2(true), []);
      const r2 = W.useMemo(() => W.lazy(() => a2().then((e3) => n2 ? { default: n2(e3) } : e3)), []);
      return i2 ? X.jsx(W.Suspense, { fallback: t2 ? X.jsx(t2, {}) : X.jsx(X.Fragment, {}), children: X.jsx(r2, {}) }) : null;
    }, ds = se.memo(cs), us = () => X.jsx(ds, { moduleLoader: () => lt(() => a.import("./MediaPlayer-legacy-DJ8S8anM.js"), void 0), moduleModifier: (e2) => e2.MediaPlayer, LoadingComponent: () => X.jsx(oe, { className: "loader-center-absolute" + (J() ? " live" : ""), children: X.jsx(ve, {}) }) }), gs = () => {
      const e2 = Y(), a2 = V(), t2 = (function() {
        const e3 = ot();
        return "PUSH" !== e3 && "REPLACE" !== e3 || (ls = true), "POP" === e3 && ls;
      })(), { abortZap: n2 } = W.useContext(ln), i2 = G((e3) => e3.player), s2 = G((e3) => e3.mediaPlayer), r2 = G((e3) => e3.securitySettings), o2 = G((e3) => e3.parentalSettings), c2 = G((e3) => e3.lockState), u2 = G((e3) => e3.userConsent), g2 = G((e3) => e3.headerInfo), p2 = G((e3) => e3.cmsTranslation), f2 = G((e3) => e3.initialConfiguration), x2 = G((e3) => e3.playerZapping), y2 = G((e3) => e3.cmsConfiguration), { inAdult: C2 } = c2 || {}, { loading: E2, data: w2, error: _2, retrials: k2, additionalErrors: T2, browserBack: R2 } = i2 || {}, { restartPlayerWithPlayInfo: N2, onNowChannelChanged: S2 } = k2 || {}, { errorCount: A2 } = T2 || {}, { catalogInfoResponse: I2, playBackInfoResponse: L2 } = w2 || {}, { isCatchupConsentEnabled: P2 } = u2 || {}, { headers: O2 } = g2 || {}, { bookmark: j2, playerConfig: M2 } = s2 || {}, { endLiveProgram: D2, isVideoEnded: B2, volume: F2 } = M2 || {}, { redirectedFrom: z2, channelChangedCount: H2 } = R2 || {}, [K2, U2] = W.useState(false), [$2, Z2] = W.useState(null), [q2, Q2] = W.useState(false), ee2 = W.useRef(false), [ae2, te2] = W.useState(true), [ne2, se2] = W.useState(xa()), re2 = W.useRef(null), le2 = W.useRef(false), ce2 = W.useRef(null), de2 = W.useRef(null), [ue2, ge2] = W.useState([]), he2 = W.useRef(null), me2 = W.useRef(C2), fe2 = W.useRef(false), [be2, xe2] = W.useState(false), ye2 = we(), { subscribedChannels: Ce2, epgChannels: Ee2 } = f2 || {}, { hashedList: _e2 } = Ce2 || {}, { hashedList: ke2 } = Ee2 || {}, { epgChannels: { isLoading: Re2, data: Ne2, error: Se2 }, subscribedChannels: { isLoading: Ae2, data: Ie2, error: Me2 } } = f2 || {}, De2 = J() ? !Ne2 && Re2 || !Ie2 && Ae2 || !!(Ne2 && Ie2 && E2) : E2, { enableAdultLockOnChannelChange: Be2, enableAdultStore: Fe2 } = y2.data.modules.settings.security.adultContent || {}, { playerInAdult: ze2 } = x2 || {}, { pinPreferences: He2 } = r2 || {}, { adult_content: Ke2 } = He2 || {};
      W.useEffect(() => {
        se2(xa());
      }, [ye2.pathname]), W.useEffect(() => {
        xe2(v.isTablet || v.isMobile);
      }, []), (() => {
        const e3 = V(), a3 = G((e4) => e4.player), t3 = G((e4) => e4.initialConfiguration), n3 = G((e4) => e4.playerOnNow), { epgChannels: i3, subscribedChannels: s3, precision: r3 } = t3 || {}, { data: o3, error: l2, isLoading: c3 } = s3 || {}, { data: d2, error: u3, isLoading: g3 } = i3 || {}, { data: p3 } = a3 || {}, { data: h2 } = n3 || {}, { assets: m2 } = h2 || {}, [f3, b2] = W.useState(J()), x3 = W.useRef(null);
        W.useEffect(() => () => {
          x3.current && clearTimeout(x3.current);
        }, []), W.useEffect(() => {
          p3 && f3 !== J() && b2(J());
        }, [p3]), W.useEffect(() => {
          f3 && (c3 || g3 || (l2 && e3(la.fetchSubscribedChannels()), u3 && e3(la.fetchEpgChannelsContent()), l2 || u3 || e3(Ga.fetchPlayerOnNowChannels())));
        }, [o3, d2, f3]), W.useEffect(() => {
          if (x3.current && clearTimeout(x3.current), m2 == null ? void 0 : m2.length) {
            const a4 = zt(m2, r3);
            a4 && (x3.current = setTimeout(() => {
              e3(Ga.fetchPlayerOnNowChannels());
            }, a4));
          }
        }, [m2]);
      })(), (() => {
        var _a3;
        const e3 = V(), a3 = W.useContext(ln), { zapDown: t3, zapUp: n3 } = a3, i3 = G((e4) => e4.player), s3 = G((e4) => e4.initialConfiguration), r3 = G((e4) => e4.playerZapping), o3 = G((e4) => e4.cmsConfiguration), { epgChannels: l2, subscribedChannels: c3, precision: d2 } = s3 || {}, { data: u3, error: g3, isLoading: p3 } = c3 || {}, { data: h2, error: m2, isLoading: f3, filteredChannelList: b2 } = l2 || {}, { data: x3 } = i3 || {}, { data: y3 } = r3 || {}, { enabled: C3 } = ((_a3 = o3.data.modules.player) == null ? void 0 : _a3.zapping) || {}, [E3, w3] = W.useState(J()), _3 = W.useRef(null);
        W.useEffect(() => {
          if (E3 && C3 && (y3 == null ? void 0 : y3.length)) {
            const e4 = Wa((e5) => {
              var _a4;
              if (e5) {
                e5.stopPropagation();
                const a4 = document.querySelector(".volume");
                if (a4 && !((_a4 = a4.classList) == null ? void 0 : _a4.contains(".hidden"))) return;
                e5.keyCode === pe.ARROW_UP ? n3() : e5.keyCode === pe.ARROW_DOWN && t3();
              }
            }, 400);
            return Oe(window.document, $a, e4), () => {
              e4.cancel(), je(window.document, $a, e4);
            };
          }
        }, [E3, y3, t3, n3]), W.useEffect(() => {
          x3 && E3 !== J() && w3(J());
        }, [x3]), W.useEffect(() => {
          E3 && C3 && (p3 || f3 || (g3 && e3(la.fetchSubscribedChannels()), m2 && e3(la.fetchEpgChannelsContent()), g3 || m2 || e3(Za.fetchPlayerZappingChannels())));
        }, [u3, h2, E3, b2, x3]), W.useEffect(() => {
          if (_3.current && clearTimeout(_3.current), y3 == null ? void 0 : y3.length) {
            const a4 = zt(y3, d2);
            a4 && (_3.current = setTimeout(() => {
              e3(Za.fetchPlayerZappingChannels());
            }, a4));
          } else _3.current && clearTimeout(_3.current);
          return () => {
            _3.current && clearTimeout(_3.current);
          };
        }, [y3]);
      })(), W.useEffect(() => {
        if (!v.isTablet && !v.isMobile) return Ue2(), a2(sa.clearPlayInfoData()), J() || Ve2(), Oe(window, "offline", Qe2), Oe(window, "online", qe2), Oe(window, "beforeunload", Xe2), ne2 && a2(sa.updatePlayerPlaybackType(ne2)), c2.inAdult && a2(Za.setPlayerInAdult(true)), t2 && Ct(), () => {
          xa() && ct(`${dt.PLAYER}:${xa()}`), ta2(), je(window, "offline", Qe2), je(window, "online", qe2), je(window, "beforeunload", Xe2), J() && n2();
        };
      }, []), W.useEffect(() => {
        v.isTablet || v.isMobile || J() && Ne2 && Ie2 && !w2 && Ve2();
      }, [Re2, Ae2]), W.useEffect(() => {
        me2.current = C2;
      }, [C2]), W.useEffect(() => {
        ce2.current = z2, de2.current = H2;
      }, [z2, H2]), W.useEffect(() => {
        var _a3;
        w2 && !le2.current && (zi(), le2.current = true), a2(ut.setSeoTags({ title: (_a3 = w2 == null ? void 0 : w2.catalogInfoResponse) == null ? void 0 : _a3.title }));
      }, [w2]), W.useEffect(() => {
        _2 ? U2(!((_2 == null ? void 0 : _2.sdkError) && !(_2 == null ? void 0 : _2.exceptionalError)) || A2 >= 1) : J() && (Me2 || Se2) ? U2(Me2 || Se2) : U2(false);
      }, [_2, A2, Me2, Se2]), W.useEffect(() => {
        S2 && (Z2(null), a2(sa.updatePlayerRetrials({ onNowChannelChanged: false })));
      }, [S2]), W.useEffect(() => {
        var _a3;
        if (I2) {
          let e3 = false;
          he2.current && (((_a3 = he2.current) == null ? void 0 : _a3.inAdult) && (I2 == null ? void 0 : I2.is_adult) && (e3 = true), he2.current = null), U2(false);
          const a3 = { catalogInfoResponse: I2, securitySettings: r2, parentalSettings: o2, pinActions: Ge2, playerInAdult: ze2, enableAdultLockOnChannelChange: Be2 };
          let t3;
          t3 = (I2 == null ? void 0 : I2.fromBinge) ? ((e4) => {
            const { catalogInfoResponse: a4 } = e4 || {}, { is_rented: t4 } = a4 || {};
            if (false === t4) return { isNotRented: true };
          })(a3) : fi(a3, e3), Z2(t3);
        }
      }, [I2, P2]), W.useEffect(() => {
        if (N2) if (Fi(), a2(ie.resetMediaPlayerData({ skipTracks: true })), a2(sa.resetPlayerData()), a2(gt.resetBingeWrapper()), a2(Ya.resetPlayerVodSubscriptionActions()), a2(Ia.resetBingeNextContent()), ea2(), a2(Te.resetPlayerEpisodesList()), J()) {
          const e3 = h();
          Ve2({ channelNumber: e3 == null ? void 0 : e3.channelNumber });
        } else Ve2();
      }, [N2]), W.useEffect(() => {
        (O2 == null ? void 0 : O2.length) && Ye2() ? Q2(true) : Q2(false);
      }, [O2]), W.useEffect(() => {
        (B2 && ne2 !== d.LIVE || D2) && (_n(e2, ye2), ee2.current = true);
      }, [B2, D2]), W.useEffect(() => {
        if (w2 && ne2 !== d.VOD) {
          const t3 = w2.playBackInfoResponse.channel_number;
          ke2 && !ke2[t3] ? fe2.current || (_n(e2, ye2), fe2.current = true) : _e2 && (($2 == null ? void 0 : $2.isNotSubscribed) && _e2[t3] || !($2 == null ? void 0 : $2.isNotSubscribed) && !_e2[t3]) && (Z2(null), a2(sa.updatePlayerRetrials({ restartPlayerWithPlayInfo: true })));
        }
      }, [_e2, ke2]);
      const Ue2 = () => {
        const e3 = Fa(We.PLAYER_RESTORABLE_ITEMS_AFTER_RELOAD);
        if (!e3) return;
        const { channelChangedCount: t3, redirectedFrom: n3, playbackType: i3, inAdult: s3 } = e3 || {};
        he2.current = e3, a2(sa.updateBrowserBack({ channelChangedCount: t3, redirectedFrom: n3 })), i3 && a2(sa.updatePlayerPlaybackType(i3)), pt(We.PLAYER_RESTORABLE_ITEMS_AFTER_RELOAD), s3 && Fe2 && Ke2 && a2(ht.setInAdult());
      }, Ye2 = () => {
        const e3 = O2.filter((e4) => e4.isPlayer) || [];
        return e3.length && ge2(e3), e3.length;
      }, Ve2 = (e3, t3 = false) => {
        e3 || (e3 = h()), e3.channelChanged = t3, a2(sa.fetchPlayInfo(e3));
      }, Ge2 = (a3) => {
        Et(a3, { onModalClose: Ze2, successCall: $e2 }, { redirectToHome: true, navigate: e2 });
      }, $e2 = () => {
        if (I2 == null ? void 0 : I2.is_locked_content) a2(sa.updatePlayerRetrials({ restartPlayerWithPlayInfo: true }));
        else if (I2 == null ? void 0 : I2.is_adult) {
          a2(Za.setPlayerInAdult(true));
          const e3 = fi({ catalogInfoResponse: I2, securitySettings: r2, parentalSettings: o2, pinActions: Ge2, playerInAdult: true, enableAdultLockOnChannelChange: Be2 });
          Z2(e3);
        } else Z2(true);
      }, Ze2 = () => {
        _n(e2, ye2), (I2 == null ? void 0 : I2.is_adult) && a2(ht.outInAdult());
      }, qe2 = () => {
        te2(true);
      }, Qe2 = () => {
        let e3, a3;
        const t3 = Le(), n3 = p2.data.player || {};
        t3 === Pe.castLabs ? (e3 = { code: 1003, errorType: La.SDK_ERROR }, a3 = Li(e3, n3)) : t3 === Pe.mediaKind && (e3 = { code: "4-73-1200" }, a3 = ((e4, a4) => {
          let t4;
          const n4 = (e4 == null ? void 0 : e4.code) || 0;
          let i3 = "";
          const s3 = a4 == null ? void 0 : a4.error, r3 = m(s3, "noNetworkConnection"), o3 = m(s3, "noSpaceError"), l2 = m(s3, "contentDownloadFailed"), c3 = m(s3, "generalMessage"), d2 = m(s3, "playbackNotAvailablePhone"), u3 = m(s3, "playbackAvailableWifi"), g3 = m(s3, "playbackAvailableTablet"), p3 = m(s3, "playbackAvailableMobileNetworks"), h2 = m(s3, "maxSessionsReached"), f3 = m(s3, "deviceJailbroken"), b2 = m(s3, "setupBoxError"), x3 = m(s3, "playViaHdmi"), y3 = m(s3, "contentPlaybackOutsideHome"), C3 = m(s3, "playbackNotAvailableWeb"), E3 = m(a4 == null ? void 0 : a4.player, "retry");
          switch (n4) {
            case "4-62-2413":
              i3 = aa(h2, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: true, retryMessage: E3 };
              break;
            case "4-73-1200":
            case "4-73-2202":
              i3 = aa(r3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: true, retryMessage: E3 };
              break;
            case "4-75-3002":
              i3 = aa(l2, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: true, retryMessage: E3 };
              break;
            case "4-75-3003":
              i3 = aa(o3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: true, retryMessage: E3 };
              break;
            case "4-80-102":
              i3 = aa(d2, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-103":
              i3 = aa(g3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-100":
              i3 = aa(u3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-101":
              i3 = aa(p3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-104":
              i3 = aa(b2, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-105":
              i3 = aa(f3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-106":
              i3 = aa(y3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-109":
              i3 = aa(C3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            case "4-80-300":
              i3 = aa(x3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: false, retryMessage: "" };
              break;
            default:
              i3 = aa(c3, [n4]), t4 = { errorCode: n4, errorMessage: i3, retry: true, retryMessage: E3 };
          }
          return t4;
        })(e3, n3)), e3 = { ...a3, exceptionalError: true, sdkError: true }, te2(false), Je2(e3);
      }, Je2 = (e3) => {
        a2(sa.setPlayerError(e3));
      }, Xe2 = () => {
        Fi();
        const e3 = { redirectedFrom: ce2.current, channelChangedCount: de2.current, playbackType: xa(), inAdult: me2.current };
        Da(We.PLAYER_RESTORABLE_ITEMS_AFTER_RELOAD, e3);
      }, ea2 = () => {
        const e3 = H2, t3 = z2;
        J() && a2(ie.updatePlayerConfig({ volume: F2 })), a2(sa.updateBrowserBack({ channelChangedCount: e3, redirectedFrom: t3 })), ne2 && a2(sa.updatePlayerPlaybackType(ne2)), j2 && a2(ie.setMediaPlayerBookmark(j2));
      }, ta2 = () => {
        const e3 = xa();
        Ai(e3) && ((e4) => {
          const t3 = Ii(e4);
          t3 && (t3.bookMarksInitialize = !me2.current, t3.adultBookMarksInitialize = me2.current, a2(yt.setBookmarkData(t3)));
        })(e3), ee2.current && e3 !== d.LIVE ? Fi(l.PLAYER.PROGRAM_BOUNDARY_CROSSED) : Fi(), a2(sa.resetPlayerData()), a2(gt.resetBingeWrapper()), a2(Ya.resetPlayerVodSubscriptionActions()), a2(Ia.resetBingeNextContent()), a2(mt.clearHeaderInfo()), a2(ie.resetMediaPlayerData()), a2(Ga.resetPlayerOnNowChannels()), a2(Za.resetPlayerZappingChannels()), da(void 0), a2(ft.resetPlayerBottomSectionContent()), a2(bt.resetRelatedContent()), a2(Te.resetPlayerEpisodesList()), re2.current && clearTimeout(re2.current), (li == null ? void 0 : li.isEnabled) && li.exit();
      };
      return X.jsxs(Kt, { children: [q2 && X.jsx(xt, { customisedHeaders: ue2, className: "header-info-bar" }), be2 && X.jsx(os, {}), !be2 && De2 && X.jsx(oe, { className: J() ? "loader-center-absolute live" : "loader-center-absolute", children: X.jsx(ve, {}) }), !be2 && w2 && !K2 && !S2 && X.jsxs(X.Fragment, { children: [true === $2 && X.jsx(X.Fragment, { children: L2.channelType && L2.channelType === b.SYNTHETIC ? X.jsx(ss, { playerData: w2 }) : X.jsx(us, {}) }), ($2 == null ? void 0 : $2.isNotSubscribed) && (ne2 === d.VOD ? X.jsx(Ki, {}) : X.jsx(mi, { fromBinge: I2 == null ? void 0 : I2.fromBinge })), ($2 == null ? void 0 : $2.isNotRented) && X.jsx(Si, {}), ($2 == null ? void 0 : $2.isCatchupRestricted) && X.jsx(Ni, { closeCatchupModal: () => {
        _n(e2, ye2);
      } })] }), !be2 && !De2 && K2 && X.jsx(ui, { isOnline: ae2 })] });
    }, ps = (e2) => X.jsx(Ui, { children: X.jsx(gs, { ...e2 }) }), hs = Object.freeze(Object.defineProperty({ __proto__: null, Component: ps }, Symbol.toStringTag, { value: "Module" }));
    e("y", hs);
  } };
});
