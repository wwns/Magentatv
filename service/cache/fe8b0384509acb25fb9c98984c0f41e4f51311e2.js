System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, r;
  return { setters: [(e2) => {
    n = e2.r, r = e2.fb;
  }], execute: function() {
    e("u", (e2) => {
      const { handleFooterEnable: t2, isFooterEnable: o } = n.useContext(r);
      return n.useEffect(() => {
        null == e2 ? setTimeout(() => t2(true), 0) : e2 || t2(true);
      }, [e2]), { handleFooter: (e3) => {
        t2(e3);
      }, isFooterEnable: o };
    });
  } };
});
