import { u as e, N as t, e as n, Z as a, n as i, p as r, q as o, a4 as l, f as s, h as c, s as p, g as u, cc as d, S as m, r as f, a as h, Q as g, b as T, T as b, io as x, gq as E, ip as y, bz as _, j as A, f3 as S, gr as w, gs as N, _ as v, V as R, f0 as C, f1 as I, iq as D, ir as O, W as k, dq as L, eE as M, is as z, B as P, D as H, it as U, a3 as F, am as j, cz as W, cW as B, iu as G, ad as Y, ak as X, $ as q } from "./index-Dm4QOFeS.js";
import { N as V } from "./NoContentAvailable-vI4BTEt8.js";
import { D as $, b as K } from "./DefaultAssets-Cnzbsyl9.js";
import { H as Z, R as Q } from "./RailsHeader-egY5TIYn.js";
import { g as J } from "./getNumberOfRailsInRow-BLbdripa.js";
import "./extractEndPointFromDeeplinkQuery-DNVU5mzu.js";
const ee = e.section.withConfig({ componentId: "sc-97df6b9e-0" })(["", " height:100%;overflow:hidden;padding-top:", "px;@media (max-width:", "px){background-position:top left;}.loader{position:absolute;top:0px;bottom:0px;right:0px;left:0px;display:flex;justify-content:center;align-items:center;}"], (e3) => e3.bgImage ? "background: url(".concat(e3.bgImage, ") no-repeat top right / cover;") : "", t, n.tabletPortrait), te = e.h2.withConfig({ componentId: "sc-97df6b9e-1" })(["font-size:", ";line-height:", ";padding:0 92px;@media (max-width:", "px){font-size:", ";line-height:", ";padding:0 65px 8px;}@media (max-width:", "px){font-size:", ";line-height:", ";}@media (max-width:", "px){padding:0 16px 8px;}"], r.THIRTY_TWO, o.height40, n.tabletPortrait, r.title, o.height28, n.mobileLandscape, r.heading, o.height28, n.mobile), ne = e.div.withConfig({ componentId: "sc-97df6b9e-2" })(["position:fixed;left:48px;top:50%;display:flex;flex-direction:column;transform:translateY(-50%);z-index:", ";@media (max-width:", "px){left:32px;}@media (max-width:", "px){top:auto;bottom:6px;left:50%;flex-direction:row;transform:translateX(-50%);span + span{margin:0 0 0 10px;}}"], a.ONE, n.tabletPortrait, n.mobile), ae = e.span.withConfig({ componentId: "sc-97df6b9e-3" })(["width:8px;height:8px;border-radius:50%;opacity:0.5;display:block;border:1px solid ", ";&.active{opacity:1;background:", ";}+ span{margin:10px 0 0 0;}"], i.white, i.white), ie = e.div.withConfig({ componentId: "sc-97df6b9e-4" })(["padding:32px 40% 32px 92px;height:100%;overflow-y:auto;overflow-x:hidden;font-size:", ";line-height:", ";color:", ";-webkit-mask-image:linear-gradient(to top,black 96%,transparent);mask-image:linear-gradient(to top,black 96%,transparent);> *{margin-top:12px;&:first-of-type{margin-top:0;h1{padding:0;}}}.space{height:12px;}> .space{margin-top:0;}h1{font-size:", ";line-height:", ";padding:16px 0;}h2{font-size:", ";line-height:", ";}img{max-width:100%;}ul,ol{list-style:none;margin:0 0 0 16px;padding:0;}li{list-style-position:outside;list-style-type:disc;}button{border-radius:3.5px;padding:10px 16px;margin:10px 10px 0 0;font-weight:700;font-size:", ";line-height:", ";letter-spacing:0.5px;}@media (max-width:", "px){font-size:", ";line-height:", ";}@media (max-width:", "px){padding:32px 65px;h1{font-size:", ";line-height:", ";padding:12px 0;}h2{font-size:", ";line-height:", ";}button{margin:6px 6px 0 0;}}@media (max-width:", "px){font-size:", ";line-height:", ";h1{font-size:", ";line-height:", ";}h2{font-size:", ";line-height:", ";}}@media (max-width:", "px){padding:32px 16px;> *{margin-top:8px;}.space{height:8px;}}"], r.heading, o.height26, i.primaryBackgroundColor, r.FIFTY_SIX, o.SIXTY_TWO, r.THIRTY_TWO, o.height40, r.subHeading, o.height28, n.tabletLandscape, r.EIGHTEEN, o.TWENTY_TWO, n.tabletPortrait, r.FORTY, o.FORTY_FOUR, r.title, o.height28, n.mobileLandscape, r.subHeading, o.height20, r.largeTitle, o.height32, r.heading, o.height28, n.mobile), re = e.div.withConfig({ componentId: "sc-97df6b9e-5" })(["padding:6px 0 16px;@media (max-width:", "px){padding:6px 0 12px;}@media (max-width:", "px){padding:0 0 6px;}"], n.tabletPortrait, n.mobile), { entries: oe, setPrototypeOf: le, isFrozen: se, getPrototypeOf: ce, getOwnPropertyDescriptor: pe } = Object;
let { freeze: ue, seal: de, create: me } = Object, { apply: fe, construct: he } = "undefined" != typeof Reflect && Reflect;
ue || (ue = function(e3) {
  return e3;
}), de || (de = function(e3) {
  return e3;
}), fe || (fe = function(e3, t2) {
  for (var n2 = arguments.length, a2 = new Array(n2 > 2 ? n2 - 2 : 0), i2 = 2; i2 < n2; i2++) a2[i2 - 2] = arguments[i2];
  return e3.apply(t2, a2);
}), he || (he = function(e3) {
  for (var t2 = arguments.length, n2 = new Array(t2 > 1 ? t2 - 1 : 0), a2 = 1; a2 < t2; a2++) n2[a2 - 1] = arguments[a2];
  return new e3(...n2);
});
const ge = De(Array.prototype.forEach), Te = De(Array.prototype.lastIndexOf), be = De(Array.prototype.pop), xe = De(Array.prototype.push), Ee = De(Array.prototype.splice), ye = De(String.prototype.toLowerCase), _e = De(String.prototype.toString), Ae = De(String.prototype.match), Se = De(String.prototype.replace), we = De(String.prototype.indexOf), Ne = De(String.prototype.trim), ve = De(Object.prototype.hasOwnProperty), Re = De(RegExp.prototype.test), Ce = (Ie = TypeError, function() {
  for (var e3 = arguments.length, t2 = new Array(e3), n2 = 0; n2 < e3; n2++) t2[n2] = arguments[n2];
  return he(Ie, t2);
});
var Ie;
function De(e3) {
  return function(t2) {
    t2 instanceof RegExp && (t2.lastIndex = 0);
    for (var n2 = arguments.length, a2 = new Array(n2 > 1 ? n2 - 1 : 0), i2 = 1; i2 < n2; i2++) a2[i2 - 1] = arguments[i2];
    return fe(e3, t2, a2);
  };
}
function Oe(e3, t2) {
  let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ye;
  le && le(e3, null);
  let a2 = t2.length;
  for (; a2--; ) {
    let i2 = t2[a2];
    if ("string" == typeof i2) {
      const e4 = n2(i2);
      e4 !== i2 && (se(t2) || (t2[a2] = e4), i2 = e4);
    }
    e3[i2] = true;
  }
  return e3;
}
function ke(e3) {
  for (let t2 = 0; t2 < e3.length; t2++) {
    ve(e3, t2) || (e3[t2] = null);
  }
  return e3;
}
function Le(e3) {
  const t2 = me(null);
  for (const [n2, a2] of oe(e3)) {
    ve(e3, n2) && (Array.isArray(a2) ? t2[n2] = ke(a2) : a2 && "object" == typeof a2 && a2.constructor === Object ? t2[n2] = Le(a2) : t2[n2] = a2);
  }
  return t2;
}
function Me(e3, t2) {
  for (; null !== e3; ) {
    const n2 = pe(e3, t2);
    if (n2) {
      if (n2.get) return De(n2.get);
      if ("function" == typeof n2.value) return De(n2.value);
    }
    e3 = ce(e3);
  }
  return function() {
    return null;
  };
}
const ze = ue(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), Pe = ue(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "enterkeyhint", "exportparts", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "inputmode", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "part", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), He = ue(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), Ue = ue(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), Fe = ue(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), je = ue(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), We = ue(["#text"]), Be = ue(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), Ge = ue(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), Ye = ue(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Xe = ue(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), qe = de(/\{\{[\w\W]*|[\w\W]*\}\}/gm), Ve = de(/<%[\w\W]*|[\w\W]*%>/gm), $e = de(/\$\{[\w\W]*/gm), Ke = de(/^data-[\-\w.\u00B7-\uFFFF]+$/), Ze = de(/^aria-[\-\w]+$/), Qe = de(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Je = de(/^(?:\w+script|data):/i), et = de(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), tt = de(/^html$/i), nt = de(/^[a-z][.\w]*(-[.\w]+)+$/i);
var at = Object.freeze({ __proto__: null, ARIA_ATTR: Ze, ATTR_WHITESPACE: et, CUSTOM_ELEMENT: nt, DATA_ATTR: Ke, DOCTYPE_NAME: tt, ERB_EXPR: Ve, IS_ALLOWED_URI: Qe, IS_SCRIPT_OR_DATA: Je, MUSTACHE_EXPR: qe, TMPLIT_EXPR: $e });
const it = 1, rt = 3, ot = 7, lt = 8, st = 9;
var ct = (function e2() {
  let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "undefined" == typeof window ? null : window;
  const n2 = (t3) => e2(t3);
  if (n2.version = "3.3.3", n2.removed = [], !t2 || !t2.document || t2.document.nodeType !== st || !t2.Element) return n2.isSupported = false, n2;
  let { document: a2 } = t2;
  const i2 = a2, r2 = i2.currentScript, { DocumentFragment: o2, HTMLTemplateElement: l2, Node: s2, Element: c2, NodeFilter: p2, NamedNodeMap: u2 = t2.NamedNodeMap || t2.MozNamedAttrMap, HTMLFormElement: d2, DOMParser: m2, trustedTypes: f2 } = t2, h2 = c2.prototype, g2 = Me(h2, "cloneNode"), T2 = Me(h2, "remove"), b2 = Me(h2, "nextSibling"), x2 = Me(h2, "childNodes"), E2 = Me(h2, "parentNode");
  if ("function" == typeof l2) {
    const e3 = a2.createElement("template");
    e3.content && e3.content.ownerDocument && (a2 = e3.content.ownerDocument);
  }
  let y2, _2 = "";
  const { implementation: A2, createNodeIterator: S2, createDocumentFragment: w2, getElementsByTagName: N2 } = a2, { importNode: v2 } = i2;
  let R2 = { afterSanitizeAttributes: [], afterSanitizeElements: [], afterSanitizeShadowDOM: [], beforeSanitizeAttributes: [], beforeSanitizeElements: [], beforeSanitizeShadowDOM: [], uponSanitizeAttribute: [], uponSanitizeElement: [], uponSanitizeShadowNode: [] };
  n2.isSupported = "function" == typeof oe && "function" == typeof E2 && A2 && void 0 !== A2.createHTMLDocument;
  const { MUSTACHE_EXPR: C2, ERB_EXPR: I2, TMPLIT_EXPR: D2, DATA_ATTR: O2, ARIA_ATTR: k2, IS_SCRIPT_OR_DATA: L2, ATTR_WHITESPACE: M2, CUSTOM_ELEMENT: z2 } = at;
  let { IS_ALLOWED_URI: P2 } = at, H2 = null;
  const U2 = Oe({}, [...ze, ...Pe, ...He, ...Fe, ...We]);
  let F2 = null;
  const j2 = Oe({}, [...Be, ...Ge, ...Ye, ...Xe]);
  let W2 = Object.seal(me(null, { tagNameCheck: { writable: true, configurable: false, enumerable: true, value: null }, attributeNameCheck: { writable: true, configurable: false, enumerable: true, value: null }, allowCustomizedBuiltInElements: { writable: true, configurable: false, enumerable: true, value: false } })), B2 = null, G2 = null;
  const Y2 = Object.seal(me(null, { tagCheck: { writable: true, configurable: false, enumerable: true, value: null }, attributeCheck: { writable: true, configurable: false, enumerable: true, value: null } }));
  let X2 = true, q2 = true, V2 = false, $2 = true, K2 = false, Z2 = true, Q2 = false, J2 = false, ee2 = false, te2 = false, ne2 = false, ae2 = false, ie2 = true, re2 = false, le2 = true, se2 = false, ce2 = {}, pe2 = null;
  const de2 = Oe({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let fe2 = null;
  const he2 = Oe({}, ["audio", "video", "img", "source", "image", "track"]);
  let Ie2 = null;
  const De2 = Oe({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), ke2 = "http://www.w3.org/1998/Math/MathML", qe2 = "http://www.w3.org/2000/svg", Ve2 = "http://www.w3.org/1999/xhtml";
  let $e2 = Ve2, Ke2 = false, Ze2 = null;
  const Je2 = Oe({}, [ke2, qe2, Ve2], _e);
  let et2 = Oe({}, ["mi", "mo", "mn", "ms", "mtext"]), nt2 = Oe({}, ["annotation-xml"]);
  const ct2 = Oe({}, ["title", "style", "font", "a", "script"]);
  let pt2 = null;
  const ut2 = ["application/xhtml+xml", "text/html"];
  let dt2 = null, mt2 = null;
  const ft2 = a2.createElement("form"), ht = function(e3) {
    return e3 instanceof RegExp || e3 instanceof Function;
  }, gt = function() {
    let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    if (!mt2 || mt2 !== e3) {
      if (e3 && "object" == typeof e3 || (e3 = {}), e3 = Le(e3), pt2 = -1 === ut2.indexOf(e3.PARSER_MEDIA_TYPE) ? "text/html" : e3.PARSER_MEDIA_TYPE, dt2 = "application/xhtml+xml" === pt2 ? _e : ye, H2 = ve(e3, "ALLOWED_TAGS") ? Oe({}, e3.ALLOWED_TAGS, dt2) : U2, F2 = ve(e3, "ALLOWED_ATTR") ? Oe({}, e3.ALLOWED_ATTR, dt2) : j2, Ze2 = ve(e3, "ALLOWED_NAMESPACES") ? Oe({}, e3.ALLOWED_NAMESPACES, _e) : Je2, Ie2 = ve(e3, "ADD_URI_SAFE_ATTR") ? Oe(Le(De2), e3.ADD_URI_SAFE_ATTR, dt2) : De2, fe2 = ve(e3, "ADD_DATA_URI_TAGS") ? Oe(Le(he2), e3.ADD_DATA_URI_TAGS, dt2) : he2, pe2 = ve(e3, "FORBID_CONTENTS") ? Oe({}, e3.FORBID_CONTENTS, dt2) : de2, B2 = ve(e3, "FORBID_TAGS") ? Oe({}, e3.FORBID_TAGS, dt2) : Le({}), G2 = ve(e3, "FORBID_ATTR") ? Oe({}, e3.FORBID_ATTR, dt2) : Le({}), ce2 = !!ve(e3, "USE_PROFILES") && e3.USE_PROFILES, X2 = false !== e3.ALLOW_ARIA_ATTR, q2 = false !== e3.ALLOW_DATA_ATTR, V2 = e3.ALLOW_UNKNOWN_PROTOCOLS || false, $2 = false !== e3.ALLOW_SELF_CLOSE_IN_ATTR, K2 = e3.SAFE_FOR_TEMPLATES || false, Z2 = false !== e3.SAFE_FOR_XML, Q2 = e3.WHOLE_DOCUMENT || false, te2 = e3.RETURN_DOM || false, ne2 = e3.RETURN_DOM_FRAGMENT || false, ae2 = e3.RETURN_TRUSTED_TYPE || false, ee2 = e3.FORCE_BODY || false, ie2 = false !== e3.SANITIZE_DOM, re2 = e3.SANITIZE_NAMED_PROPS || false, le2 = false !== e3.KEEP_CONTENT, se2 = e3.IN_PLACE || false, P2 = e3.ALLOWED_URI_REGEXP || Qe, $e2 = e3.NAMESPACE || Ve2, et2 = e3.MATHML_TEXT_INTEGRATION_POINTS || et2, nt2 = e3.HTML_INTEGRATION_POINTS || nt2, W2 = e3.CUSTOM_ELEMENT_HANDLING || {}, e3.CUSTOM_ELEMENT_HANDLING && ht(e3.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (W2.tagNameCheck = e3.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e3.CUSTOM_ELEMENT_HANDLING && ht(e3.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (W2.attributeNameCheck = e3.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e3.CUSTOM_ELEMENT_HANDLING && "boolean" == typeof e3.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && (W2.allowCustomizedBuiltInElements = e3.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), K2 && (q2 = false), ne2 && (te2 = true), ce2 && (H2 = Oe({}, We), F2 = me(null), true === ce2.html && (Oe(H2, ze), Oe(F2, Be)), true === ce2.svg && (Oe(H2, Pe), Oe(F2, Ge), Oe(F2, Xe)), true === ce2.svgFilters && (Oe(H2, He), Oe(F2, Ge), Oe(F2, Xe)), true === ce2.mathMl && (Oe(H2, Fe), Oe(F2, Ye), Oe(F2, Xe))), ve(e3, "ADD_TAGS") || (Y2.tagCheck = null), ve(e3, "ADD_ATTR") || (Y2.attributeCheck = null), e3.ADD_TAGS && ("function" == typeof e3.ADD_TAGS ? Y2.tagCheck = e3.ADD_TAGS : (H2 === U2 && (H2 = Le(H2)), Oe(H2, e3.ADD_TAGS, dt2))), e3.ADD_ATTR && ("function" == typeof e3.ADD_ATTR ? Y2.attributeCheck = e3.ADD_ATTR : (F2 === j2 && (F2 = Le(F2)), Oe(F2, e3.ADD_ATTR, dt2))), e3.ADD_URI_SAFE_ATTR && Oe(Ie2, e3.ADD_URI_SAFE_ATTR, dt2), e3.FORBID_CONTENTS && (pe2 === de2 && (pe2 = Le(pe2)), Oe(pe2, e3.FORBID_CONTENTS, dt2)), e3.ADD_FORBID_CONTENTS && (pe2 === de2 && (pe2 = Le(pe2)), Oe(pe2, e3.ADD_FORBID_CONTENTS, dt2)), le2 && (H2["#text"] = true), Q2 && Oe(H2, ["html", "head", "body"]), H2.table && (Oe(H2, ["tbody"]), delete B2.tbody), e3.TRUSTED_TYPES_POLICY) {
        if ("function" != typeof e3.TRUSTED_TYPES_POLICY.createHTML) throw Ce('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if ("function" != typeof e3.TRUSTED_TYPES_POLICY.createScriptURL) throw Ce('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        y2 = e3.TRUSTED_TYPES_POLICY, _2 = y2.createHTML("");
      } else void 0 === y2 && (y2 = (function(e4, t3) {
        if ("object" != typeof e4 || "function" != typeof e4.createPolicy) return null;
        let n3 = null;
        const a3 = "data-tt-policy-suffix";
        t3 && t3.hasAttribute(a3) && (n3 = t3.getAttribute(a3));
        const i3 = "dompurify" + (n3 ? "#" + n3 : "");
        try {
          return e4.createPolicy(i3, { createHTML: (e5) => e5, createScriptURL: (e5) => e5 });
        } catch (r3) {
          return null;
        }
      })(f2, r2)), null !== y2 && "string" == typeof _2 && (_2 = y2.createHTML(""));
      ue && ue(e3), mt2 = e3;
    }
  }, Tt = Oe({}, [...Pe, ...He, ...Ue]), bt = Oe({}, [...Fe, ...je]), xt = function(e3) {
    xe(n2.removed, { element: e3 });
    try {
      E2(e3).removeChild(e3);
    } catch (t3) {
      T2(e3);
    }
  }, Et = function(e3, t3) {
    try {
      xe(n2.removed, { attribute: t3.getAttributeNode(e3), from: t3 });
    } catch (a3) {
      xe(n2.removed, { attribute: null, from: t3 });
    }
    if (t3.removeAttribute(e3), "is" === e3) if (te2 || ne2) try {
      xt(t3);
    } catch (a3) {
    }
    else try {
      t3.setAttribute(e3, "");
    } catch (a3) {
    }
  }, yt = function(e3) {
    let t3 = null, n3 = null;
    if (ee2) e3 = "<remove></remove>" + e3;
    else {
      const t4 = Ae(e3, /^[\r\n\t ]+/);
      n3 = t4 && t4[0];
    }
    "application/xhtml+xml" === pt2 && $e2 === Ve2 && (e3 = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e3 + "</body></html>");
    const i3 = y2 ? y2.createHTML(e3) : e3;
    if ($e2 === Ve2) try {
      t3 = new m2().parseFromString(i3, pt2);
    } catch (o3) {
    }
    if (!t3 || !t3.documentElement) {
      t3 = A2.createDocument($e2, "template", null);
      try {
        t3.documentElement.innerHTML = Ke2 ? _2 : i3;
      } catch (o3) {
      }
    }
    const r3 = t3.body || t3.documentElement;
    return e3 && n3 && r3.insertBefore(a2.createTextNode(n3), r3.childNodes[0] || null), $e2 === Ve2 ? N2.call(t3, Q2 ? "html" : "body")[0] : Q2 ? t3.documentElement : r3;
  }, _t = function(e3) {
    return S2.call(e3.ownerDocument || e3, e3, p2.SHOW_ELEMENT | p2.SHOW_COMMENT | p2.SHOW_TEXT | p2.SHOW_PROCESSING_INSTRUCTION | p2.SHOW_CDATA_SECTION, null);
  }, At = function(e3) {
    return e3 instanceof d2 && ("string" != typeof e3.nodeName || "string" != typeof e3.textContent || "function" != typeof e3.removeChild || !(e3.attributes instanceof u2) || "function" != typeof e3.removeAttribute || "function" != typeof e3.setAttribute || "string" != typeof e3.namespaceURI || "function" != typeof e3.insertBefore || "function" != typeof e3.hasChildNodes);
  }, St = function(e3) {
    return "function" == typeof s2 && e3 instanceof s2;
  };
  function wt(e3, t3, a3) {
    ge(e3, (e4) => {
      e4.call(n2, t3, a3, mt2);
    });
  }
  const Nt = function(e3) {
    let t3 = null;
    if (wt(R2.beforeSanitizeElements, e3, null), At(e3)) return xt(e3), true;
    const a3 = dt2(e3.nodeName);
    if (wt(R2.uponSanitizeElement, e3, { tagName: a3, allowedTags: H2 }), Z2 && e3.hasChildNodes() && !St(e3.firstElementChild) && Re(/<[/\w!]/g, e3.innerHTML) && Re(/<[/\w!]/g, e3.textContent)) return xt(e3), true;
    if (e3.nodeType === ot) return xt(e3), true;
    if (Z2 && e3.nodeType === lt && Re(/<[/\w]/g, e3.data)) return xt(e3), true;
    if (!(Y2.tagCheck instanceof Function && Y2.tagCheck(a3)) && (!H2[a3] || B2[a3])) {
      if (!B2[a3] && Rt(a3)) {
        if (W2.tagNameCheck instanceof RegExp && Re(W2.tagNameCheck, a3)) return false;
        if (W2.tagNameCheck instanceof Function && W2.tagNameCheck(a3)) return false;
      }
      if (le2 && !pe2[a3]) {
        const t4 = E2(e3) || e3.parentNode, n3 = x2(e3) || e3.childNodes;
        if (n3 && t4) {
          for (let a4 = n3.length - 1; a4 >= 0; --a4) {
            const i3 = g2(n3[a4], true);
            i3.__removalCount = (e3.__removalCount || 0) + 1, t4.insertBefore(i3, b2(e3));
          }
        }
      }
      return xt(e3), true;
    }
    return e3 instanceof c2 && !(function(e4) {
      let t4 = E2(e4);
      t4 && t4.tagName || (t4 = { namespaceURI: $e2, tagName: "template" });
      const n3 = ye(e4.tagName), a4 = ye(t4.tagName);
      return !!Ze2[e4.namespaceURI] && (e4.namespaceURI === qe2 ? t4.namespaceURI === Ve2 ? "svg" === n3 : t4.namespaceURI === ke2 ? "svg" === n3 && ("annotation-xml" === a4 || et2[a4]) : Boolean(Tt[n3]) : e4.namespaceURI === ke2 ? t4.namespaceURI === Ve2 ? "math" === n3 : t4.namespaceURI === qe2 ? "math" === n3 && nt2[a4] : Boolean(bt[n3]) : e4.namespaceURI === Ve2 ? !(t4.namespaceURI === qe2 && !nt2[a4]) && !(t4.namespaceURI === ke2 && !et2[a4]) && !bt[n3] && (ct2[n3] || !Tt[n3]) : !("application/xhtml+xml" !== pt2 || !Ze2[e4.namespaceURI]));
    })(e3) ? (xt(e3), true) : "noscript" !== a3 && "noembed" !== a3 && "noframes" !== a3 || !Re(/<\/no(script|embed|frames)/i, e3.innerHTML) ? (K2 && e3.nodeType === rt && (t3 = e3.textContent, ge([C2, I2, D2], (e4) => {
      t3 = Se(t3, e4, " ");
    }), e3.textContent !== t3 && (xe(n2.removed, { element: e3.cloneNode() }), e3.textContent = t3)), wt(R2.afterSanitizeElements, e3, null), false) : (xt(e3), true);
  }, vt = function(e3, t3, n3) {
    if (G2[t3]) return false;
    if (ie2 && ("id" === t3 || "name" === t3) && (n3 in a2 || n3 in ft2)) return false;
    if (q2 && !G2[t3] && Re(O2, t3)) ;
    else if (X2 && Re(k2, t3)) ;
    else if (Y2.attributeCheck instanceof Function && Y2.attributeCheck(t3, e3)) ;
    else if (!F2[t3] || G2[t3]) {
      if (!(Rt(e3) && (W2.tagNameCheck instanceof RegExp && Re(W2.tagNameCheck, e3) || W2.tagNameCheck instanceof Function && W2.tagNameCheck(e3)) && (W2.attributeNameCheck instanceof RegExp && Re(W2.attributeNameCheck, t3) || W2.attributeNameCheck instanceof Function && W2.attributeNameCheck(t3, e3)) || "is" === t3 && W2.allowCustomizedBuiltInElements && (W2.tagNameCheck instanceof RegExp && Re(W2.tagNameCheck, n3) || W2.tagNameCheck instanceof Function && W2.tagNameCheck(n3)))) return false;
    } else if (Ie2[t3]) ;
    else if (Re(P2, Se(n3, M2, ""))) ;
    else if ("src" !== t3 && "xlink:href" !== t3 && "href" !== t3 || "script" === e3 || 0 !== we(n3, "data:") || !fe2[e3]) {
      if (V2 && !Re(L2, Se(n3, M2, ""))) ;
      else if (n3) return false;
    } else ;
    return true;
  }, Rt = function(e3) {
    return "annotation-xml" !== e3 && Ae(e3, z2);
  }, Ct = function(e3) {
    wt(R2.beforeSanitizeAttributes, e3, null);
    const { attributes: t3 } = e3;
    if (!t3 || At(e3)) return;
    const a3 = { attrName: "", attrValue: "", keepAttr: true, allowedAttributes: F2, forceKeepAttr: void 0 };
    let i3 = t3.length;
    for (; i3--; ) {
      const o3 = t3[i3], { name: l3, namespaceURI: s3, value: c3 } = o3, p3 = dt2(l3), u3 = c3;
      let d3 = "value" === l3 ? u3 : Ne(u3);
      if (a3.attrName = p3, a3.attrValue = d3, a3.keepAttr = true, a3.forceKeepAttr = void 0, wt(R2.uponSanitizeAttribute, e3, a3), d3 = a3.attrValue, !re2 || "id" !== p3 && "name" !== p3 || (Et(l3, e3), d3 = "user-content-" + d3), Z2 && Re(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, d3)) {
        Et(l3, e3);
        continue;
      }
      if ("attributename" === p3 && Ae(d3, "href")) {
        Et(l3, e3);
        continue;
      }
      if (a3.forceKeepAttr) continue;
      if (!a3.keepAttr) {
        Et(l3, e3);
        continue;
      }
      if (!$2 && Re(/\/>/i, d3)) {
        Et(l3, e3);
        continue;
      }
      K2 && ge([C2, I2, D2], (e4) => {
        d3 = Se(d3, e4, " ");
      });
      const m3 = dt2(e3.nodeName);
      if (vt(m3, p3, d3)) {
        if (y2 && "object" == typeof f2 && "function" == typeof f2.getAttributeType) if (s3) ;
        else switch (f2.getAttributeType(m3, p3)) {
          case "TrustedHTML":
            d3 = y2.createHTML(d3);
            break;
          case "TrustedScriptURL":
            d3 = y2.createScriptURL(d3);
        }
        if (d3 !== u3) try {
          s3 ? e3.setAttributeNS(s3, l3, d3) : e3.setAttribute(l3, d3), At(e3) ? xt(e3) : be(n2.removed);
        } catch (r3) {
          Et(l3, e3);
        }
      } else Et(l3, e3);
    }
    wt(R2.afterSanitizeAttributes, e3, null);
  }, It = function e3(t3) {
    let n3 = null;
    const a3 = _t(t3);
    for (wt(R2.beforeSanitizeShadowDOM, t3, null); n3 = a3.nextNode(); ) wt(R2.uponSanitizeShadowNode, n3, null), Nt(n3), Ct(n3), n3.content instanceof o2 && e3(n3.content);
    wt(R2.afterSanitizeShadowDOM, t3, null);
  };
  return n2.sanitize = function(e3) {
    let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a3 = null, r3 = null, l3 = null, c3 = null;
    if (Ke2 = !e3, Ke2 && (e3 = "<!-->"), "string" != typeof e3 && !St(e3)) {
      if ("function" != typeof e3.toString) throw Ce("toString is not a function");
      if ("string" != typeof (e3 = e3.toString())) throw Ce("dirty is not a string, aborting");
    }
    if (!n2.isSupported) return e3;
    if (J2 || gt(t3), n2.removed = [], "string" == typeof e3 && (se2 = false), se2) {
      if (e3.nodeName) {
        const t4 = dt2(e3.nodeName);
        if (!H2[t4] || B2[t4]) throw Ce("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (e3 instanceof s2) a3 = yt("<!---->"), r3 = a3.ownerDocument.importNode(e3, true), r3.nodeType === it && "BODY" === r3.nodeName || "HTML" === r3.nodeName ? a3 = r3 : a3.appendChild(r3);
    else {
      if (!te2 && !K2 && !Q2 && -1 === e3.indexOf("<")) return y2 && ae2 ? y2.createHTML(e3) : e3;
      if (a3 = yt(e3), !a3) return te2 ? null : ae2 ? _2 : "";
    }
    a3 && ee2 && xt(a3.firstChild);
    const p3 = _t(se2 ? e3 : a3);
    for (; l3 = p3.nextNode(); ) Nt(l3), Ct(l3), l3.content instanceof o2 && It(l3.content);
    if (se2) return e3;
    if (te2) {
      if (ne2) for (c3 = w2.call(a3.ownerDocument); a3.firstChild; ) c3.appendChild(a3.firstChild);
      else c3 = a3;
      return (F2.shadowroot || F2.shadowrootmode) && (c3 = v2.call(i2, c3, true)), c3;
    }
    let u3 = Q2 ? a3.outerHTML : a3.innerHTML;
    return Q2 && H2["!doctype"] && a3.ownerDocument && a3.ownerDocument.doctype && a3.ownerDocument.doctype.name && Re(tt, a3.ownerDocument.doctype.name) && (u3 = "<!DOCTYPE " + a3.ownerDocument.doctype.name + ">\n" + u3), K2 && ge([C2, I2, D2], (e4) => {
      u3 = Se(u3, e4, " ");
    }), y2 && ae2 ? y2.createHTML(u3) : u3;
  }, n2.setConfig = function() {
    gt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}), J2 = true;
  }, n2.clearConfig = function() {
    mt2 = null, J2 = false;
  }, n2.isValidAttribute = function(e3, t3, n3) {
    mt2 || gt({});
    const a3 = dt2(e3), i3 = dt2(t3);
    return vt(a3, i3, n3);
  }, n2.addHook = function(e3, t3) {
    "function" == typeof t3 && xe(R2[e3], t3);
  }, n2.removeHook = function(e3, t3) {
    if (void 0 !== t3) {
      const n3 = Te(R2[e3], t3);
      return -1 === n3 ? void 0 : Ee(R2[e3], n3, 1)[0];
    }
    return be(R2[e3]);
  }, n2.removeHooks = function(e3) {
    R2[e3] = [];
  }, n2.removeAllHooks = function() {
    R2 = { afterSanitizeAttributes: [], afterSanitizeElements: [], afterSanitizeShadowDOM: [], beforeSanitizeAttributes: [], beforeSanitizeElements: [], beforeSanitizeShadowDOM: [], uponSanitizeAttribute: [], uponSanitizeElement: [], uponSanitizeShadowNode: [] };
  }, n2;
})();
const pt = e(Z).withConfig({ componentId: "sc-863d6583-0" })(["width:100vw;margin-left:-92px;margin-right:0;margin-bottom:48px;.slick-slider{position:relative;}.arrow.arrow-prev{left:0;}.arrow.arrow-next{right:0;}@media (max-width:", "px){margin:", ";margin-bottom:30px;width:100vw;}@media (max-width:", "px){margin:", ";margin-bottom:30px;width:100vw;}"], n.tabletPortrait, d.TABLET, m, d.MOBILE), ut = ({ railItem: e3, articleId: t2 }) => {
  var n2;
  const a2 = h(), i2 = g(), r2 = T((e4) => e4.cmsConfiguration), o2 = T((e4) => e4.cmsTranslation), l2 = T((e4) => e4.articleRails), [c2, p2] = f.useState(false), [u2, d2] = f.useState(""), m2 = b(null == (n2 = o2.data.tvCore) ? void 0 : n2.core, "genericErrorWeb"), { data: M2, error: z2, loading: P2, rail: H2 } = (null == l2 ? void 0 : l2[e3.id]) || {}, U2 = "".concat(s.CATEGORIES.ARTICLE, ":").concat(e3.title), { id: F2, template_id: j2, title: W2, content_details: B2, cta: G2, is_adult: Y2, is_portrait: X2, store_id: q2 } = H2 || {}, { tag: V2, rail_type: Z2, auth: ee2 } = B2 || {}, { deeplink: te2 } = G2 || {}, ne2 = f.useRef(null), ae2 = J(r2), ie2 = x(te2), re2 = X2 && (null == M2 ? void 0 : M2.every((e4) => E in e4)), oe2 = X2 ? { ...w, showPortrait: X2 } : { ...N };
  f.useEffect(() => (M2 || a2(y.getRailsData(e3, t2, U2, ae2)), () => {
    a2(y.clearRailsData(e3));
  }), []), f.useEffect(() => {
    if (M2) {
      const e4 = (e5) => {
        p2(e5.flag), d2(e5.id);
      }, t3 = _(e4, 300, { id: F2, flag: true }), n3 = _(e4, 300, { id: F2, flag: false }), a3 = () => {
        ne2.current && (k(ne2.current, C, t3), k(ne2.current, I, n3), k(ne2.current, D, t3), k(ne2.current, O, n3));
      };
      return (() => {
        ne2.current && (R(ne2.current, C, t3), R(ne2.current, I, n3), R(ne2.current, D, t3), R(ne2.current, O, n3));
      })(), () => {
        a3();
      };
    }
  }, [M2]);
  const le2 = ((e4) => {
    if (e4 && e4.length > ae2) {
      return e4.slice(0, ae2);
    }
    return e4;
  })(M2);
  return A.jsxs(A.Fragment, { children: [P2 && A.jsx(S, { ...oe2 }), !P2 && !!(null == M2 ? void 0 : M2.length) && A.jsxs(pt, { ref: ne2, overflowAllowed: true, showPortrait: re2, children: [A.jsx(Q, { className: "rails-header", appendItemIdInRoute: false, title: W2, cta: G2, id: F2, subType: ie2, railType: j2, store_id: q2, auth: ee2, tag: V2, isAdult: Y2, rail_type: Z2, visible: c2 && u2 === F2 }), A.jsx($, { assets: le2, sliderSettings: K, className: "assetWrapper", overflowAllowed: true, gridView: false, eventValue: U2, isPortrait: X2, showPortrait: re2, railType: j2, tag: V2, clickHandler: (e4) => {
    const t3 = L(e4.cta.deeplink);
    i2("/".concat(t3));
  } }, F2)] }), !P2 && z2 && A.jsx(v, { message: m2, retryHandler: () => {
    a2(y.getRailsData(e3, t2, U2, ae2));
  } })] });
}, dt = f.memo(ut), mt = ({ article: e3, articleId: t2 }) => {
  const { title: n2, lanes: a2 } = e3, i2 = g(), r2 = T((e4) => e4.category), o2 = T((e4) => e4.articleRails), [l2, s2] = f.useState(Array(0)), [c2, p2] = f.useState(0), u2 = f.useRef(null), d2 = f.useRef(null), m2 = M(), { categoryList: h2, defaultCategoryId: b2 } = r2 || {};
  f.useEffect(() => {
    if (d2.current) {
      E2(d2.current);
      const e4 = d2.current.querySelectorAll("img");
      return e4.forEach((e5) => e5.addEventListener("load", x2)), () => {
        e4.forEach((e5) => {
          e5.removeEventListener("load", x2);
        });
      };
    }
  }, [m2]), f.useEffect(() => {
    const e4 = setTimeout(() => {
      d2.current && E2(d2.current);
    }, 0);
    return () => {
      clearTimeout(e4);
    };
  }, [o2]);
  const x2 = () => {
    E2(d2.current);
  }, E2 = (e4) => {
    const t3 = e4.clientHeight, n3 = e4.scrollHeight / t3, a3 = Math.ceil(n3);
    s2(Array(a3).fill(null));
    const i3 = e4.scrollTop / t3;
    let r3 = Math.floor(i3);
    i3 - r3 > 0.15 && (r3 += 1), p2(r3);
  };
  return A.jsxs(A.Fragment, { children: [l2.length > 1 && A.jsx(ne, { children: l2.map((e4, t3) => A.jsx(ae, { className: t3 === c2 ? "active" : "" }, t3)) }), n2 && A.jsx(te, { ref: u2, children: n2 }), A.jsx(ie, { ref: d2, style: { paddingBottom: u2.current ? "".concat(u2.current.clientHeight + 32, "px") : "32px" }, onScroll: (e4) => E2(e4.target), children: a2 && a2.map((e4, n3) => {
    var a3, r3, o3;
    switch (e4.lane_type) {
      case z.TEXT:
        return null == (r3 = null == (a3 = e4.lane_text_details) ? void 0 : a3.bb_code_html) ? void 0 : r3.map((e5, t3) => {
          const n4 = ct.sanitize(e5.replace(/<br\s*\/?>/gi, '<div class="space"></div>'));
          return A.jsx(H, { className: n4 ? "" : "space", contentHTML: n4 }, t3);
        });
      case z.BUTTON:
        return (null == (o3 = e4.lane_button_details) ? void 0 : o3.buttons) && A.jsx(re, { children: e4.lane_button_details.buttons.map((e5, t3) => A.jsx(P, { text: e5.title, className: "theme-btn", buttonHandler: () => ((e6) => {
          const t4 = e6.includes(U), n4 = F({ deeplink: e6, navigate: i2, isCategory: t4 }) || b2;
          if (t4 && n4 && (null == h2 ? void 0 : h2.length)) {
            const e7 = h2.find((e8) => e8.id === n4);
            e7 && i2("".concat(j.CATEGORIES, "/").concat(W((e7.title || "").toLowerCase())));
          }
        })(e5.cta_url) }, t3)) }, n3);
      case z.CONTENT:
        return e4.lane_content_details && A.jsx(dt, { articleId: t2, railItem: e4.lane_content_details }, n3);
      default:
        return "";
    }
  }) })] });
}, ft = () => {
  var e3;
  const t2 = h(), { articleId: n2 } = B(), a2 = T((e4) => e4.cmsTranslation), i2 = T((e4) => e4.articlePage), { data: r2, loading: o2, error: d2 } = i2, m2 = r2 && !Object.keys(r2).length, g2 = b(null == (e3 = a2.data.tvCore) ? void 0 : e3.core, "genericErrorWeb");
  f.useEffect(() => (((e4) => {
    const t3 = { ...e4, category: s.CATEGORIES.ARTICLE, event_action: u.SCREEN_VIEWED, label_str: s.LABEL_STR.ARTICLE };
    l("".concat(s.PAGE_IDS.ARTICLE).concat(c).concat(e4.article_id), t3.label_str), p(t3);
  })({ article_id: n2 }), r2 && r2.articleId === n2 || t2(G.getArticlePage(n2 || "")), () => {
    t2(G.clearArticlePage());
  }), [n2]), f.useEffect(() => {
    t2(Y.setSeoTags({ title: null == r2 ? void 0 : r2.title, image: null == r2 ? void 0 : r2.background_image_url }));
  }, [r2, d2]);
  return A.jsxs(ee, { bgImage: null == r2 ? void 0 : r2.background_image_url, children: [o2 && A.jsx(H, { className: "loader", children: A.jsx(X, { visible: o2 }) }), r2 && !m2 && A.jsx(mt, { article: r2, articleId: n2 }), d2 && A.jsx(H, { className: "loader cover-screen", children: A.jsx(v, { message: q(d2, g2), retryHandler: () => {
    t2(G.getArticlePage(n2 || ""));
  } }) }), m2 && A.jsx(V, { className: "loader" })] });
};
export { ft as Component };
