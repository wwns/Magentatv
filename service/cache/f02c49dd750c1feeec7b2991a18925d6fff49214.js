System.register(["./index-legacy-Bf7P5a3V.js"], function(t, i) {
  "use strict";
  var e, a, n, o, d, p, s, c, r, m, g, l, h;
  return { setters: [(t2) => {
    e = t2.u, a = t2.R, n = t2.cd, o = t2.e, d = t2.S, p = t2.a4, s = t2.s, c = t2.f, r = t2.h, m = t2.g, g = t2.E, l = t2.t, h = t2.cy;
  }], execute: function() {
    const i2 = t("G", e.section.withConfig({ componentId: "sc-2658d49-0" })(["padding:", ";padding-bottom:", ";overflow:visible;.top-spacing{padding:8% 0 10%;}@media (max-width:", "px){padding:", ";padding-bottom:", ";}@media (max-width:", "px){padding:", ";padding-bottom:", ";}"], a.WEB, n.ROW_BOTTOM, o.tabletPortrait, a.TABLET, n.ROW_BOTTOM, d, a.MOBILE, n.ROW_BOTTOM));
    t("a", e.section.withConfig({ componentId: "sc-2658d49-1" })(["overflow:visible;"])), t("S", e(i2).withConfig({ componentId: "sc-2658d49-3" })(["&.hasAssets{margin-top:-60px;@media (max-width:", "px){margin-top:-58px;}@media (max-width:", "px){margin-top:-56px;}}.show-all-back-shimmer-wrapper{display:inline-block;width:fit-content;border-radius:4px;overflow:hidden;}.show-all-back-shimmer{display:block;width:72px;height:23px;}.show-all-title-shimmer{width:280px;height:62px;@media (max-width:", "px){width:200px;height:44px;}@media (max-width:", "px){width:140px;height:30px;}}"], o.tabletPortrait, o.mobileLarge, o.tabletLandscape, o.mobileLarge)), t("s", (t2) => {
      const { navigation_id: i3, navigation_name: e2 } = t2, a2 = { ...t2, navigation_type: g.RAILS, category: c.CATEGORIES.SUBPAGE, event_action: m.SCREEN_VIEWED, label_str: c.LABEL_STR.SUBPAGE };
      p(`${c.PAGE_IDS.SUBPAGE}${r}${i3}`, `${a2.label_str}_${e2}`), s(a2);
    }), t("b", (t2) => {
      const i3 = { ...t2, navigation_type: g.RAILS, category: c.CATEGORIES.SUBPAGE, event_action: m.BACK_CLICKED, label_str: c.LABEL_STR.SUBPAGE };
      s(i3);
    }), t("c", (t2) => {
      const i3 = { ...t2, navigation_type: g.RAILS, category: c.CATEGORIES.SUBPAGE, event_action: m.CONTENT_CLICKED, label_str: c.LABEL_STR.SUBPAGE }, e2 = { section: `${i3.navigation_type}${r}${i3.navigation_name}`, sectionOrder: 1, column: 1, row: 1, contentLink: i3.item_id, contentLinkType: h(i3.item_type) };
      l(e2), s(i3);
    });
  } };
});
