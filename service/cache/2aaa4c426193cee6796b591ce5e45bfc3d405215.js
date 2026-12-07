System.register(["./index-legacy-Bf7P5a3V.js", "./SubPageHeader-legacy-CtIK3g6U.js", "./DeleteContentRecordings-legacy-C_QdlBN8.js", "./RecordingsHomeRailModal-legacy-DtKYhTVc.js", "./actions-legacy-Ce3PK6qb.js", "./NoContentAvailable-legacy-6-aeDWxR.js", "./useFooterContext-legacy-DjL8pAhB.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js", "./DeleteMyContentItems-legacy-BAanyRO5.js", "./DeleteMyContentModal-legacy-B-Zc9a2N.js"], function(e, t) {
  "use strict";
  var s, a, r, i, n, o, c, l, d, g, u, p, m, h, E, _, f, S, b, R, x, y, D, C, I, T, j, A, N, w, O, k, v, B, L, M, P, H;
  return { setters: [(e2) => {
    s = e2.u, a = e2.ic, r = e2.e, i = e2.p, n = e2.R, o = e2.i, c = e2.k, l = e2.T, d = e2.aK, g = e2.f5, u = e2.dt, p = e2.by, m = e2.id, h = e2.j, E = e2.D, _ = e2.L, f = e2.c_, S = e2.eO, b = e2.a, R = e2.b, x = e2.ax, y = e2.r, D = e2.ad, C = e2.y, I = e2.fi, T = e2.cU, j = e2.a2, A = e2.e$, N = e2._, w = e2.ay, O = e2.f4, k = e2.gC;
  }, (e2) => {
    v = e2.S;
  }, (e2) => {
    B = e2.D;
  }, (e2) => {
    L = e2.R;
  }, (e2) => {
    M = e2.a;
  }, (e2) => {
    P = e2.N;
  }, (e2) => {
    H = e2.u;
  }, null, null, null, null], execute: function() {
    const t2 = s.div.withConfig({ componentId: "sc-b0032c01-0" })(["min-height:", ";padding:", ";margin-bottom:100px;transition:0.2s ease-in;.tabsWrapperClass{text-transform:uppercase;@media (max-width:", "px){font-size:", ";}@media (max-width:", "px){p{font-size:", ";}}}.seriesSubPageHeader{text-transform:uppercase;font-size:", ";@media (max-width:", "px){font-size:", ";}}.seriesTitle{text-transform:uppercase;font-size:", ";margin-bottom:50px;@media (max-width:", "px){font-size:", ";}@media (max-width:", "px){font-size:", ";}}@media (max-width:", "px){padding:", ";}@media (max-width:", "px){padding:", ";}"], (e2) => `calc(100vh - ${e2.footerHeight})`, a.WEB, r.tabletPortrait, i.subHeading, r.mobileLarge, i.subHeading, i.heading, r.tabletPortrait, i.subHeading, i.FIFTY_SIX, r.tabletPortrait, i.FORTY, r.mobileLarge, i.largeTitle, r.tabletPortrait, n.TABLET_OR_MOBILE, r.mobileLarge, n.TABLET_OR_MOBILE), G = s.div.withConfig({ componentId: "sc-b0032c01-1" })([".series-recording-subpage-shimmer{width:200px;height:63px;}.series-recording-subpage-title-shimmer-wrapper{margin-bottom:50px;}.series-recording-subpage-tab-shimmer-wrapper{margin-bottom:20px;}"]), z = (e2) => e2 !== d.SCHEDULED && e2 !== d.RECORDED, U = (e2) => {
      const { station_id: t3, program_id: s2, channel_number: a2, item_state: r2, channel_id: i2, listing_guid: n2, scheduled_availability_start_utc: o2 } = e2;
      return { station_id: t3, id: s2, is_series: false, start_time: o2, channel_number: a2, current_state: r2, channel_id: i2, listing_guid: n2 };
    }, $ = (e2) => ({ type: m.TOGGLE_SERIES_SUBAPAGE_LOADING, response: { loading: e2 } }), F = (e2) => ({ type: m.SET_ACTIVE_SEASON_ID, response: { activeSeasonId: e2 } }), W = (e2) => ({ type: m.SET_SERIES_SUBPAGE_RECORDINGS_DATA, response: { data: e2 } }), V = (e2) => ({ type: m.ERROR_SERIES_SUBPAGE_RECORDINGS, response: { error: e2 } }), Y = () => ({ type: m.RESET_SERIES_SUBPAGE_RECORDINGS_DATA }), q = () => h.jsxs(G, { children: [h.jsx(E, { children: h.jsx(_, { className: "series-recording-subpage-shimmer", wrapperClassName: "series-recording-subpage-title-shimmer-wrapper" }) }), h.jsx(E, { children: h.jsx(_, { className: "series-recording-subpage-shimmer", wrapperClassName: "series-recording-subpage-tab-shimmer-wrapper" }) }), h.jsx(f, { gridType: S })] });
    e("Component", () => {
      var _a, _b;
      const e2 = b(), s2 = R((e3) => e3.seriesRecordingsSubPage), a2 = R((e3) => e3.initialConfiguration), r2 = R((e3) => e3.cmsTranslation), i2 = R((e3) => e3.recordings), n2 = R((e3) => e3.deleteRecordings), _2 = l((_a = r2.data.tvCore) == null ? void 0 : _a.core, "genericErrorWeb"), { data: f2, activeSeasonId: G2, loading: J, error: K } = s2 || {}, { data: X, error: Q, loading: Z } = i2 || {}, { loading: ee, data: te } = n2 || {}, se = window.location.pathname.split("/")[2], ae = x(w.CHANNEL_ID) || null, re = x(w.TYPE) || d.ALL, [ie, ne] = y.useState(null), [oe, ce] = y.useState(null), [le, de] = y.useState(null), [ge, ue] = y.useState(null), [pe, me] = y.useState(false), [he, Ee] = y.useState(true), [_e] = y.useState(((e3) => {
        var _a2, _b2, _c, _d;
        const t3 = o(c.CMS_TRANSLATION), s3 = (_b2 = (_a2 = t3 == null ? void 0 : t3.data) == null ? void 0 : _a2.myRecording) == null ? void 0 : _b2.recording, a3 = (_d = (_c = t3 == null ? void 0 : t3.data) == null ? void 0 : _c.myRecording) == null ? void 0 : _d.seriesSubpage, r3 = { recordedRailTitle: l(s3, "recordedRailTitle"), scheduleRailTitle: l(s3, "scheduleRailTitle"), recordedEmptyDescription: l(a3, "recordedEmptyDescription"), scheduledEmptyDescription: l(a3, "scheduledEmptyDescription") }, { recordedRailTitle: i3, scheduleRailTitle: n3, recordedEmptyDescription: g2, scheduledEmptyDescription: u2 } = r3 || {};
        return e3 === d.SCHEDULED ? { recordingTitle: n3, emptyMessage: u2 } : { recordingTitle: i3, emptyMessage: g2 };
      })(re)), [fe, Se] = y.useState(null), be = y.useRef(/* @__PURE__ */ new Map()), [Re, xe] = y.useState(0), ye = oe && oe.length || 0, De = J || ee || Z && 0 == ye, { error: Ce } = te || {}, { handleFooter: Ie } = H(De), Te = a2.footerHeight, { recordingTitle: je, emptyMessage: Ae } = _e || {}, Ne = `${j.MY_RECORDINGS_SUBAPGE}:${je}`, we = (_b = r2.data.myRecording) == null ? void 0 : _b.recording, Oe = l(we, "lblAll");
      y.useEffect(() => {
        const t3 = setTimeout(() => {
          Ie(true), clearTimeout(t3);
        }, 10);
        return () => {
          clearTimeout(t3), e2(Y());
        };
      }, []), y.useEffect(() => {
        e2($(Z));
      }, [Z]), y.useEffect(() => {
        var _a2;
        let t3 = "";
        if ((X == null ? void 0 : X.length) < 0) return;
        const s3 = ((e3, t4, s4 = d.ALL) => {
          var _a3;
          const a3 = o(c.RECORDINGS), { data: r3, parsedRecordings: i3 } = a3 || {}, n3 = g.includes(s4) ? i3 && i3[s4] : r3;
          return (_a3 = n3 || []) == null ? void 0 : _a3.find((s5) => s5.series_id === e3 && s5.channel_id === parseInt(t4));
        })(se, ae, re);
        if (s3 && ((_a2 = Object.keys(s3)) == null ? void 0 : _a2.length) > 0) {
          const a3 = ((e3) => {
            if (e3 && Object.keys(e3).length > 0) {
              const t4 = (e3 == null ? void 0 : e3.program_details) || {}, s4 = /* @__PURE__ */ new Map();
              return Object.values(t4).forEach((t5) => {
                var _a3;
                const a4 = [], r4 = t5.reduce((e4, t6) => u(e4 == null ? void 0 : e4.scheduled_availability_start_utc, t6 == null ? void 0 : t6.scheduled_availability_start_utc) ? e4 : t6);
                if (s4.has(r4.season_id)) {
                  const e4 = s4.get(r4.season_id), t6 = (_a3 = s4.get(r4.season_id)) == null ? void 0 : _a3.programData;
                  t6.push(r4), s4.set(r4.season_id, e4);
                } else s4.set(r4.season_id, { seasonId: r4.season_id, displaySeasonNumber: r4.display_name, programData: a4.concat(r4), isChecked: e3.checked, seasonNumber: r4.season_number });
              }), JSON.parse(JSON.stringify(p(Array.from(s4.values()), "seasonNumber")));
            }
          })(s3), r3 = a3[0].seasonId, i3 = ((e3) => {
            if (e3) return e3.map((e4) => ({ title: e4 == null ? void 0 : e4.displaySeasonNumber, id: e4 == null ? void 0 : e4.seasonId, enable: true, data: e4, isChecked: false }));
          })(a3);
          if (t3 = ((e3) => e3 == null ? void 0 : e3.title)(s3), ue(s3), ne(t3), ce(i3), e2(F(fe || r3)), e2(W(a3)), z(re)) {
            const { title: t4, cta: a4 } = s3 || {};
            e2(M.showRecordingsHomeRailModal(true)), e2(M.setRecordingsHomeRailAssetData({ cta: a4, title: t4 }));
          }
        }
        e2(D.setSeoTags({ title: `${je}${t3 ? " - " : ""}${t3 || ""}` }));
      }, [X, re]), y.useEffect(() => {
        Q && e2(V(Q));
      }, [Q]), y.useEffect(() => {
        if (!G2 || !f2) return;
        const e3 = ((e4, t3) => {
          var _a2, _b2;
          let s3 = [];
          for (const a3 in e4) if (((_a2 = e4[a3]) == null ? void 0 : _a2.seasonId) === t3) {
            s3 = p((_b2 = e4[a3]) == null ? void 0 : _b2.programData, m.EPISODE_NUMBER);
            break;
          }
          return s3;
        })(f2, G2);
        de([...e3]), Se(G2);
      }, [G2, f2]), y.useEffect(() => {
        if (!oe || !f2) return;
        let e3 = true;
        const t3 = oe.map((t4) => {
          const s3 = f2.find((e4) => e4.seasonId === t4.id);
          if (s3) {
            const a3 = s3.programData.every((e4) => e4.checked);
            t4.isChecked = a3, a3 || (e3 = false);
          }
          return t4;
        });
        ce(t3), me(e3);
      }, [f2]), y.useEffect(() => {
        if (null === Ce) {
          Pe(), e2(Y());
          const t3 = oe == null ? void 0 : oe.find((e3) => e3.id === G2);
          (t3 == null ? void 0 : t3.isChecked) && Se(null), de(null), ce(null), ne(null), xe(ke());
        }
      }, [Ce]);
      const ke = () => {
        let e3 = 0;
        return be.current.forEach((t3) => {
          e3 += t3.size;
        }), e3;
      }, ve = (e3) => (be.current.has(e3) || be.current.set(e3, /* @__PURE__ */ new Map()), be.current.get(e3)), Be = (e3, t3, s3) => {
        const a3 = ve(s3);
        a3.has(e3) ? a3.delete(e3) : a3.set(e3, t3), xe(ke());
      }, Le = (t3, s3) => {
        const a3 = f2 == null ? void 0 : f2.map((e3) => ((e3 == null ? void 0 : e3.seasonId) === t3 && e3.programData.forEach((e4) => e4.checked = s3), e3));
        a3 && e2(W(a3));
      }, Me = ({ data: e3, event: t3 }) => {
        var _a2;
        const { target: { checked: s3 } = {} } = t3;
        Le(e3 == null ? void 0 : e3.seasonId, s3);
        const a3 = ve(e3 == null ? void 0 : e3.seasonId);
        s3 ? (_a2 = e3 == null ? void 0 : e3.programData) == null ? void 0 : _a2.forEach((e4, t4) => {
          a3.set(t4, e4);
        }) : !s3 && be.current.has(e3 == null ? void 0 : e3.seasonId) && be.current.delete(e3 == null ? void 0 : e3.seasonId), xe(ke());
      }, Pe = () => {
        var _a2;
        (_a2 = f2 || []) == null ? void 0 : _a2.forEach((e3) => {
          Le(e3 == null ? void 0 : e3.seasonId, false);
        }), be.current.clear(), xe(ke());
      }, He = { selectAll: Oe };
      return h.jsxs(t2, { footerHeight: Te, children: [h.jsx(v, { title: je, showBackButton: true, enableEditMode: true, itemsLength: ye, isEditBtnVisible: he, onSelectAllClick: ({ event: e3 }) => {
        f2 && f2.forEach((t3) => {
          Me({ data: t3, event: e3 });
        });
      }, isSelectAllChecked: pe, setEditButtonVisibility: Ee, titleClassName: "seriesSubPageHeader", translations: He }), !De && h.jsxs(h.Fragment, { children: [h.jsx(C, { level: "h2", text: ie, className: "seriesTitle" }), (oe == null ? void 0 : oe.length) > 0 && h.jsx(I, { data: oe, onTabClick: (t3) => {
        const { id: s3 } = t3 || {};
        e2(F(s3));
      }, selectedTab: fe, tabClass: "title", paragraphClass: "content-max-width", showEdit: !he, onCheckBoxClick: Me, tabsWrapperClass: "tabsWrapperClass" }), (le == null ? void 0 : le.length) > 0 && h.jsx(T, { assets: [...le], inEditMode: !he, onAssetEdit: ({ assetData: t3, event: s3, itemIndex: a3 }) => {
        const { target: { checked: r3 } = {} } = s3, i3 = f2 == null ? void 0 : f2.map((e3) => ((e3 == null ? void 0 : e3.seasonId) === (t3 == null ? void 0 : t3.season_id) && (e3.programData[a3].checked = r3), e3));
        i3 && e2(W(i3)), Be(a3, t3, t3 == null ? void 0 : t3.season_id);
      }, type: A.SERIES_RECORDINGS_SUBPAGE, hasHoverEffects: he, eventValue: Ne, gridType: S })] }), De && h.jsx(q, {}), !De && !f2 && K && h.jsx(E, { className: "screen-center", children: h.jsx(N, { fontSizeDesktop: "30px", message: _2, retryHandler: () => {
        O();
      } }) }), !De && !K && 0 === ye && h.jsx(E, { children: h.jsx(P, { className: "centre-message", noDataText: Ae }) }), !he && !!ye && h.jsx(B, { onDeleteCancel: () => {
        Ee(true);
      }, type: re, clearSelectedRecordings: Pe, getRecordingsToDelete: () => {
        const e3 = [];
        if (pe) {
          const t3 = k(ge, re), { uniqueId: s3, ...a3 } = t3;
          e3.push({ ...a3 });
        } else be.current.forEach((t3) => {
          t3 == null ? void 0 : t3.forEach((t4) => {
            const s3 = ((e4, t5) => e4 || t5 ? [...e4.program_details[t5.program_id]] : [])(ge, t4);
            s3 == null ? void 0 : s3.forEach((t5) => {
              e3.push({ ...U(t5) });
            });
          });
        });
        return e3;
      }, selectedRecordingsSize: Re, resetAfterDeleteRecordings: () => {
        Ee(true), be.current.clear(), xe(ke());
      }, isSelectAllChecked: pe, seriesName: ie, isSeriesSubPage: true }), (le == null ? void 0 : le.length) > 0 && z(re) && h.jsx(L, {})] });
    });
  } };
});
