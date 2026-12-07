System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, r;
  return { setters: [(e2) => {
    n = e2.b, r = e2.r;
  }], execute: function() {
    e("u", ({ task: e2, cleanup: t2 }) => {
      const s = n((e3) => e3.initialConfiguration), { subscribedChannels: u } = s || {}, { hashedList: i } = u || {}, c = r.useRef(false);
      r.useEffect(() => {
        if (i) return c.current ? e2() : c.current = true, t2;
      }, [i]);
    });
  } };
});
