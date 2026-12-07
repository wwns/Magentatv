System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var r;
  return { setters: [(e2) => {
    r = e2.ar;
  }], execute: function() {
    e("g", (e2) => {
      const t2 = e2.data.modules.home.rail;
      return r.isMobileOnly ? t2.noOfRailItemsForPhone : r.isTablet || r.isBrowser ? t2.noOfRailItemsForTablet : void 0;
    });
  } };
});
