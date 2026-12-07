System.register(["./index-legacy-Bf7P5a3V.js"], function(e, r) {
  "use strict";
  var t, n, c, i, s;
  return { setters: [(e2) => {
    t = e2.hW, n = e2.hX, c = e2.b1, i = e2.hY, s = e2.hZ;
  }], execute: function() {
    e("g", (e2, r2) => {
      let o;
      if (null == e2 || e2 === Number.MAX_SAFE_INTEGER || !r2) return "";
      const u = (e2 = parseFloat(e2.toFixed(2))) % 1, a = n(), $ = ((e3) => t[e3])(`${c.COUNTRY_CODE}_${r2 == null ? void 0 : r2.toLowerCase()}`) || (a == null ? void 0 : a.isoCode), h = `{price, number,:: ${u ? "" : "precision-integer"} currency/${r2}}`;
      try {
        o = new i(h, $).format({ price: e2 });
      } catch (l) {
        s(l), o = `${e2} ${r2}`;
      }
      return o;
    });
  } };
});
