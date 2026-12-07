System.register(["./index-legacy-Bf7P5a3V.js", "./SingleChannelSubscribeOptions-legacy-CQ-ArLML.js"], function(e, n) {
  "use strict";
  var s, t, c, l, a, i, r, u;
  return { setters: [(e2) => {
    s = e2.a, t = e2.b, c = e2.r, l = e2.j, a = e2.bA, i = e2.ff;
  }, (e2) => {
    r = e2.a, u = e2.h;
  }], execute: function() {
    const n2 = (e2) => {
      const n3 = s(), o = t((e3) => e3.subscriptionPopup), { subscribeData: d, loading: b, channelNumber: h, selectedId: p, setSelectedId: g, channelTitle: f } = e2, { showPopup: S } = o;
      c.useEffect(() => () => {
        n3(r.resetPopUp());
      }, []);
      const j = () => {
        n3(r.setPopupType(null)), g(null), n3(r.togglePopup(false)), n3(i.resetChannelSubscriptions());
      }, C = { showModal: S, backdropClickHandler: j, subscribeData: d, channelTitle: f, channelNumber: h };
      return S && h === p && l.jsx(a, { close: j, isOpen: S, children: l.jsx(u, { ...C, loading: b }) });
    };
    e("C", (e2) => {
      const a2 = t((e3) => e3.channelSubscriptions), r2 = s(), { channelNumber: u2, channelIdSelected: o, setChannelId: d = () => {
      }, channelTitle: b } = e2, { loading: h, data: p } = a2;
      return c.useEffect(() => {
        h || r2(i.fetchChannelSubscriptions(u2));
      }, []), l.jsx(n2, { subscribeData: p, loading: h, channelNumber: u2, selectedId: o, setSelectedId: d, channelTitle: b });
    });
  } };
});
