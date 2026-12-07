System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, r, s, i;
  return { setters: [(e2) => {
    n = e2.by, r = e2.h$, s = e2.aT, i = e2.aA;
  }], execute: function() {
    e("g", (e2, t2) => {
      let c = null;
      const u = [...e2], l = n(u || [], r);
      if (l && l.length) {
        const e3 = s({ precision: t2 });
        c = i(e3, l[0].end_time);
      }
      return c;
    });
  } };
});
