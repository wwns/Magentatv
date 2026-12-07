import { a as e, b as n, r as s, j as a, bA as l, ff as t } from "./index-Dm4QOFeS.js";
import { a as c, h as o } from "./SingleChannelSubscribeOptions-DLEkjm7X.js";
const i = (i2) => {
  const r2 = e(), u = n((e2) => e2.subscriptionPopup), { subscribeData: d, loading: p, channelNumber: b, selectedId: h, setSelectedId: f, channelTitle: m } = i2, { showPopup: S } = u;
  s.useEffect(() => () => {
    r2(c.resetPopUp());
  }, []);
  const g = () => {
    r2(c.setPopupType(null)), f(null), r2(c.togglePopup(false)), r2(t.resetChannelSubscriptions());
  }, j = { showModal: S, backdropClickHandler: g, subscribeData: d, channelTitle: m, channelNumber: b };
  return S && b === h && a.jsx(l, { close: g, isOpen: S, children: a.jsx(o, { ...j, loading: p }) });
}, r = (l2) => {
  const c2 = n((e2) => e2.channelSubscriptions), o2 = e(), { channelNumber: r2, channelIdSelected: u, setChannelId: d = () => {
  }, channelTitle: p } = l2, { loading: b, data: h } = c2;
  return s.useEffect(() => {
    b || o2(t.fetchChannelSubscriptions(r2));
  }, []), a.jsx(i, { subscribeData: h, loading: b, channelNumber: r2, selectedId: u, setSelectedId: d, channelTitle: p });
};
export { r as C };
