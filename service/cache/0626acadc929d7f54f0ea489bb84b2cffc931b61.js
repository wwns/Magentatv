import { hW as c, hX as o, b1 as t, hY as e, hZ as n } from "./index-Dm4QOFeS.js";
const r = (r2, a) => {
  let s;
  if (null == r2 || r2 === Number.MAX_SAFE_INTEGER || !a) return "";
  const i = (r2 = parseFloat(r2.toFixed(2))) % 1, l = o(), u = ((o2) => c[o2])("".concat(t.COUNTRY_CODE, "_").concat(null == a ? void 0 : a.toLowerCase())) || (null == l ? void 0 : l.isoCode), p = "{price, number,:: ".concat(i ? "" : "precision-integer", " currency/").concat(a, "}");
  try {
    s = new e(p, u).format({ price: r2 });
  } catch (d) {
    n(d), s = "".concat(r2, " ").concat(a);
  }
  return s;
};
export { r as g };
