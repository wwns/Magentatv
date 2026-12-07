import { u as a, R as t, cd as i, e as n, S as o, a4 as e, s, f as c, h as d, g as p, E as m, t as r, cy as g } from "./index-Dm4QOFeS.js";
const h = a.section.withConfig({ componentId: "sc-2658d49-0" })(["padding:", ";padding-bottom:", ";overflow:visible;.top-spacing{padding:8% 0 10%;}@media (max-width:", "px){padding:", ";padding-bottom:", ";}@media (max-width:", "px){padding:", ";padding-bottom:", ";}"], t.WEB, i.ROW_BOTTOM, n.tabletPortrait, t.TABLET, i.ROW_BOTTOM, o, t.MOBILE, i.ROW_BOTTOM), l = a.section.withConfig({ componentId: "sc-2658d49-1" })(["overflow:visible;"]), E = a(h).withConfig({ componentId: "sc-2658d49-3" })(["&.hasAssets{margin-top:-60px;@media (max-width:", "px){margin-top:-58px;}@media (max-width:", "px){margin-top:-56px;}}.show-all-back-shimmer-wrapper{display:inline-block;width:fit-content;border-radius:4px;overflow:hidden;}.show-all-back-shimmer{display:block;width:72px;height:23px;}.show-all-title-shimmer{width:280px;height:62px;@media (max-width:", "px){width:200px;height:44px;}@media (max-width:", "px){width:140px;height:30px;}}"], n.tabletPortrait, n.mobileLarge, n.tabletLandscape, n.mobileLarge), _ = (a2) => {
  const { navigation_id: t2, navigation_name: i2 } = a2, n2 = { ...a2, navigation_type: m.RAILS, category: c.CATEGORIES.SUBPAGE, event_action: p.SCREEN_VIEWED, label_str: c.LABEL_STR.SUBPAGE };
  e("".concat(c.PAGE_IDS.SUBPAGE).concat(d).concat(t2), "".concat(n2.label_str, "_").concat(i2)), s(n2);
}, x = (a2) => {
  const t2 = { ...a2, navigation_type: m.RAILS, category: c.CATEGORIES.SUBPAGE, event_action: p.BACK_CLICKED, label_str: c.LABEL_STR.SUBPAGE };
  s(t2);
}, w = (a2) => {
  const t2 = { ...a2, navigation_type: m.RAILS, category: c.CATEGORIES.SUBPAGE, event_action: p.CONTENT_CLICKED, label_str: c.LABEL_STR.SUBPAGE }, i2 = { section: "".concat(t2.navigation_type).concat(d).concat(t2.navigation_name), sectionOrder: 1, column: 1, row: 1, contentLink: t2.item_id, contentLinkType: g(t2.item_type) };
  r(i2), s(t2);
};
export { h as G, E as S, l as a, x as b, w as c, _ as s };
