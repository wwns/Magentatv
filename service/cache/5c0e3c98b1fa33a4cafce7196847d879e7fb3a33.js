import { u as e, ic as s, e as t, p as a, R as i, i as r, k as n, T as o, aK as l, f5 as d, dt as c, by as u, id as p, j as m, D as g, L as h, c_ as E, eO as f, a as _, b as v, ax as S, r as b, ad as R, y as x, fi as D, cU as C, a2 as I, e$ as T, _ as y, ay as j, f4 as A, gC as N } from "./index-Dm4QOFeS.js";
import { S as w } from "./SubPageHeader-Cjx1cP9N.js";
import { D as O } from "./DeleteContentRecordings-Bm77dLA-.js";
import { R as k } from "./RecordingsHomeRailModal-CI3SL9gV.js";
import { a as B } from "./actions-C5sFecxM.js";
import { N as L } from "./NoContentAvailable-vI4BTEt8.js";
import { u as M } from "./useFooterContext-kGGhyXA5.js";
import "./Back-CV99xwKH.js";
import "./SelectAll-CrXkLOtX.js";
import "./DeleteMyContentItems-DQAqUlY0.js";
import "./DeleteMyContentModal-Cqxspg7y.js";
const P = e.div.withConfig({ componentId: "sc-b0032c01-0" })(["min-height:", ";padding:", ";margin-bottom:100px;transition:0.2s ease-in;.tabsWrapperClass{text-transform:uppercase;@media (max-width:", "px){font-size:", ";}@media (max-width:", "px){p{font-size:", ";}}}.seriesSubPageHeader{text-transform:uppercase;font-size:", ";@media (max-width:", "px){font-size:", ";}}.seriesTitle{text-transform:uppercase;font-size:", ";margin-bottom:50px;@media (max-width:", "px){font-size:", ";}@media (max-width:", "px){font-size:", ";}}@media (max-width:", "px){padding:", ";}@media (max-width:", "px){padding:", ";}"], (e2) => "calc(100vh - ".concat(e2.footerHeight, ")"), s.WEB, t.tabletPortrait, a.subHeading, t.mobileLarge, a.subHeading, a.heading, t.tabletPortrait, a.subHeading, a.FIFTY_SIX, t.tabletPortrait, a.FORTY, t.mobileLarge, a.largeTitle, t.tabletPortrait, i.TABLET_OR_MOBILE, t.mobileLarge, i.TABLET_OR_MOBILE), H = e.div.withConfig({ componentId: "sc-b0032c01-1" })([".series-recording-subpage-shimmer{width:200px;height:63px;}.series-recording-subpage-title-shimmer-wrapper{margin-bottom:50px;}.series-recording-subpage-tab-shimmer-wrapper{margin-bottom:20px;}"]), G = (e2) => e2 !== l.SCHEDULED && e2 !== l.RECORDED, z = (e2) => {
  const { station_id: s2, program_id: t2, channel_number: a2, item_state: i2, channel_id: r2, listing_guid: n2, scheduled_availability_start_utc: o2 } = e2;
  return { station_id: s2, id: t2, is_series: false, start_time: o2, channel_number: a2, current_state: i2, channel_id: r2, listing_guid: n2 };
}, U = (e2) => ({ type: p.TOGGLE_SERIES_SUBAPAGE_LOADING, response: { loading: e2 } }), F = (e2) => ({ type: p.SET_ACTIVE_SEASON_ID, response: { activeSeasonId: e2 } }), W = (e2) => ({ type: p.SET_SERIES_SUBPAGE_RECORDINGS_DATA, response: { data: e2 } }), V = (e2) => ({ type: p.ERROR_SERIES_SUBPAGE_RECORDINGS, response: { error: e2 } }), Y = () => ({ type: p.RESET_SERIES_SUBPAGE_RECORDINGS_DATA }), q = () => m.jsxs(H, { children: [m.jsx(g, { children: m.jsx(h, { className: "series-recording-subpage-shimmer", wrapperClassName: "series-recording-subpage-title-shimmer-wrapper" }) }), m.jsx(g, { children: m.jsx(h, { className: "series-recording-subpage-shimmer", wrapperClassName: "series-recording-subpage-tab-shimmer-wrapper" }) }), m.jsx(E, { gridType: f })] }), J = () => {
  var e2, s2;
  const t2 = _(), a2 = v((e3) => e3.seriesRecordingsSubPage), i2 = v((e3) => e3.initialConfiguration), h2 = v((e3) => e3.cmsTranslation), E2 = v((e3) => e3.recordings), H2 = v((e3) => e3.deleteRecordings), J2 = o(null == (e2 = h2.data.tvCore) ? void 0 : e2.core, "genericErrorWeb"), { data: $, activeSeasonId: K, loading: X, error: Q } = a2 || {}, { data: Z, error: ee, loading: se } = E2 || {}, { loading: te, data: ae } = H2 || {}, ie = window.location.pathname.split("/")[2], re = S(j.CHANNEL_ID) || null, ne = S(j.TYPE) || l.ALL, [oe, le] = b.useState(null), [de, ce] = b.useState(null), [ue, pe] = b.useState(null), [me, ge] = b.useState(null), [he, Ee] = b.useState(false), [fe, _e] = b.useState(true), [ve] = b.useState(((e3) => {
    var s3, t3, a3, i3;
    const d2 = r(n.CMS_TRANSLATION), c2 = null == (t3 = null == (s3 = null == d2 ? void 0 : d2.data) ? void 0 : s3.myRecording) ? void 0 : t3.recording, u2 = null == (i3 = null == (a3 = null == d2 ? void 0 : d2.data) ? void 0 : a3.myRecording) ? void 0 : i3.seriesSubpage, p2 = { recordedRailTitle: o(c2, "recordedRailTitle"), scheduleRailTitle: o(c2, "scheduleRailTitle"), recordedEmptyDescription: o(u2, "recordedEmptyDescription"), scheduledEmptyDescription: o(u2, "scheduledEmptyDescription") }, { recordedRailTitle: m2, scheduleRailTitle: g2, recordedEmptyDescription: h3, scheduledEmptyDescription: E3 } = p2 || {};
    return e3 === l.SCHEDULED ? { recordingTitle: g2, emptyMessage: E3 } : { recordingTitle: m2, emptyMessage: h3 };
  })(ne)), [Se, be] = b.useState(null), Re = b.useRef(/* @__PURE__ */ new Map()), [xe, De] = b.useState(0), Ce = de && de.length || 0, Ie = X || te || se && 0 == Ce, { error: Te } = ae || {}, { handleFooter: ye } = M(Ie), je = i2.footerHeight, { recordingTitle: Ae, emptyMessage: Ne } = ve || {}, we = "".concat(I.MY_RECORDINGS_SUBAPGE, ":").concat(Ae), Oe = null == (s2 = h2.data.myRecording) ? void 0 : s2.recording, ke = o(Oe, "lblAll");
  b.useEffect(() => {
    const e3 = setTimeout(() => {
      ye(true), clearTimeout(e3);
    }, 10);
    return () => {
      clearTimeout(e3), t2(Y());
    };
  }, []), b.useEffect(() => {
    t2(U(se));
  }, [se]), b.useEffect(() => {
    var e3;
    let s3 = "";
    if ((null == Z ? void 0 : Z.length) < 0) return;
    const a3 = ((e4, s4, t3 = l.ALL) => {
      var a4;
      const i3 = r(n.RECORDINGS), { data: o2, parsedRecordings: c2 } = i3 || {};
      return null == (a4 = (d.includes(t3) ? c2 && c2[t3] : o2) || []) ? void 0 : a4.find((t4) => t4.series_id === e4 && t4.channel_id === parseInt(s4));
    })(ie, re, ne);
    if (a3 && (null == (e3 = Object.keys(a3)) ? void 0 : e3.length) > 0) {
      const e4 = ((e5) => {
        if (e5 && Object.keys(e5).length > 0) {
          const s4 = (null == e5 ? void 0 : e5.program_details) || {}, t3 = /* @__PURE__ */ new Map();
          return Object.values(s4).forEach((s5) => {
            var a4;
            const i4 = [], r3 = s5.reduce((e6, s6) => c(null == e6 ? void 0 : e6.scheduled_availability_start_utc, null == s6 ? void 0 : s6.scheduled_availability_start_utc) ? e6 : s6);
            if (t3.has(r3.season_id)) {
              const e6 = t3.get(r3.season_id);
              (null == (a4 = t3.get(r3.season_id)) ? void 0 : a4.programData).push(r3), t3.set(r3.season_id, e6);
            } else t3.set(r3.season_id, { seasonId: r3.season_id, displaySeasonNumber: r3.display_name, programData: i4.concat(r3), isChecked: e5.checked, seasonNumber: r3.season_number });
          }), JSON.parse(JSON.stringify(u(Array.from(t3.values()), "seasonNumber")));
        }
      })(a3), i3 = e4[0].seasonId, r2 = ((e5) => {
        if (e5) return e5.map((e6) => ({ title: null == e6 ? void 0 : e6.displaySeasonNumber, id: null == e6 ? void 0 : e6.seasonId, enable: true, data: e6, isChecked: false }));
      })(e4);
      if (s3 = ((e5) => null == e5 ? void 0 : e5.title)(a3), ge(a3), le(s3), ce(r2), t2(F(Se || i3)), t2(W(e4)), G(ne)) {
        const { title: e5, cta: s4 } = a3 || {};
        t2(B.showRecordingsHomeRailModal(true)), t2(B.setRecordingsHomeRailAssetData({ cta: s4, title: e5 }));
      }
    }
    t2(R.setSeoTags({ title: "".concat(Ae).concat(s3 ? " - " : "").concat(s3 || "") }));
  }, [Z, ne]), b.useEffect(() => {
    ee && t2(V(ee));
  }, [ee]), b.useEffect(() => {
    if (!K || !$) return;
    const e3 = ((e4, s3) => {
      var t3, a3;
      let i3 = [];
      for (const r2 in e4) if ((null == (t3 = e4[r2]) ? void 0 : t3.seasonId) === s3) {
        i3 = u(null == (a3 = e4[r2]) ? void 0 : a3.programData, p.EPISODE_NUMBER);
        break;
      }
      return i3;
    })($, K);
    pe([...e3]), be(K);
  }, [K, $]), b.useEffect(() => {
    if (!de || !$) return;
    let e3 = true;
    const s3 = de.map((s4) => {
      const t3 = $.find((e4) => e4.seasonId === s4.id);
      if (t3) {
        const a3 = t3.programData.every((e4) => e4.checked);
        s4.isChecked = a3, a3 || (e3 = false);
      }
      return s4;
    });
    ce(s3), Ee(e3);
  }, [$]), b.useEffect(() => {
    if (null === Te) {
      Ge(), t2(Y());
      const e3 = null == de ? void 0 : de.find((e4) => e4.id === K);
      (null == e3 ? void 0 : e3.isChecked) && be(null), pe(null), ce(null), le(null), De(Be());
    }
  }, [Te]);
  const Be = () => {
    let e3 = 0;
    return Re.current.forEach((s3) => {
      e3 += s3.size;
    }), e3;
  }, Le = (e3) => (Re.current.has(e3) || Re.current.set(e3, /* @__PURE__ */ new Map()), Re.current.get(e3)), Me = (e3, s3, t3) => {
    const a3 = Le(t3);
    a3.has(e3) ? a3.delete(e3) : a3.set(e3, s3), De(Be());
  }, Pe = (e3, s3) => {
    const a3 = null == $ ? void 0 : $.map((t3) => ((null == t3 ? void 0 : t3.seasonId) === e3 && t3.programData.forEach((e4) => e4.checked = s3), t3));
    a3 && t2(W(a3));
  }, He = ({ data: e3, event: s3 }) => {
    var t3;
    const { target: { checked: a3 } = {} } = s3;
    Pe(null == e3 ? void 0 : e3.seasonId, a3);
    const i3 = Le(null == e3 ? void 0 : e3.seasonId);
    a3 ? null == (t3 = null == e3 ? void 0 : e3.programData) || t3.forEach((e4, s4) => {
      i3.set(s4, e4);
    }) : !a3 && Re.current.has(null == e3 ? void 0 : e3.seasonId) && Re.current.delete(null == e3 ? void 0 : e3.seasonId), De(Be());
  }, Ge = () => {
    var e3;
    null == (e3 = $ || []) || e3.forEach((e4) => {
      Pe(null == e4 ? void 0 : e4.seasonId, false);
    }), Re.current.clear(), De(Be());
  }, ze = { selectAll: ke };
  return m.jsxs(P, { footerHeight: je, children: [m.jsx(w, { title: Ae, showBackButton: true, enableEditMode: true, itemsLength: Ce, isEditBtnVisible: fe, onSelectAllClick: ({ event: e3 }) => {
    $ && $.forEach((s3) => {
      He({ data: s3, event: e3 });
    });
  }, isSelectAllChecked: he, setEditButtonVisibility: _e, titleClassName: "seriesSubPageHeader", translations: ze }), !Ie && m.jsxs(m.Fragment, { children: [m.jsx(x, { level: "h2", text: oe, className: "seriesTitle" }), (null == de ? void 0 : de.length) > 0 && m.jsx(D, { data: de, onTabClick: (e3) => {
    const { id: s3 } = e3 || {};
    t2(F(s3));
  }, selectedTab: Se, tabClass: "title", paragraphClass: "content-max-width", showEdit: !fe, onCheckBoxClick: He, tabsWrapperClass: "tabsWrapperClass" }), (null == ue ? void 0 : ue.length) > 0 && m.jsx(C, { assets: [...ue], inEditMode: !fe, onAssetEdit: ({ assetData: e3, event: s3, itemIndex: a3 }) => {
    const { target: { checked: i3 } = {} } = s3, r2 = null == $ ? void 0 : $.map((s4) => ((null == s4 ? void 0 : s4.seasonId) === (null == e3 ? void 0 : e3.season_id) && (s4.programData[a3].checked = i3), s4));
    r2 && t2(W(r2)), Me(a3, e3, null == e3 ? void 0 : e3.season_id);
  }, type: T.SERIES_RECORDINGS_SUBPAGE, hasHoverEffects: fe, eventValue: we, gridType: f })] }), Ie && m.jsx(q, {}), !Ie && !$ && Q && m.jsx(g, { className: "screen-center", children: m.jsx(y, { fontSizeDesktop: "30px", message: J2, retryHandler: () => {
    A();
  } }) }), !Ie && !Q && 0 === Ce && m.jsx(g, { children: m.jsx(L, { className: "centre-message", noDataText: Ne }) }), !fe && !!Ce && m.jsx(O, { onDeleteCancel: () => {
    _e(true);
  }, type: ne, clearSelectedRecordings: Ge, getRecordingsToDelete: () => {
    const e3 = [];
    if (he) {
      const s3 = N(me, ne), { uniqueId: t3, ...a3 } = s3;
      e3.push({ ...a3 });
    } else Re.current.forEach((s3) => {
      null == s3 || s3.forEach((s4) => {
        const t3 = ((e4, s5) => e4 || s5 ? [...e4.program_details[s5.program_id]] : [])(me, s4);
        null == t3 || t3.forEach((s5) => {
          e3.push({ ...z(s5) });
        });
      });
    });
    return e3;
  }, selectedRecordingsSize: xe, resetAfterDeleteRecordings: () => {
    _e(true), Re.current.clear(), De(Be());
  }, isSelectAllChecked: he, seriesName: oe, isSeriesSubPage: true }), (null == ue ? void 0 : ue.length) > 0 && G(ne) && m.jsx(k, {})] });
};
export { J as Component };
