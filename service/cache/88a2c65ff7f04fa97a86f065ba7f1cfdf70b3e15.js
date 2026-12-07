System.register([], function(n, t) {
  "use strict";
  return { execute: function() {
    const t2 = "end_point=";
    n("e", (n2) => {
      const e = n2.indexOf(t2);
      if (-1 === e) return "";
      const s = n2.substring(e + 10), i = s.indexOf("&"), r = -1 !== i ? s.substring(0, i) : s;
      return r.includes("?") ? s : r;
    });
  } };
});
