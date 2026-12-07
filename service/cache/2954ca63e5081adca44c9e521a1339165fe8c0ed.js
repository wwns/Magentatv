import { by as s, h$ as n, aT as t, aA as e } from "./index-Dm4QOFeS.js";
const a = (a2, o) => {
  let i = null;
  const r = [...a2], c = s(r || [], n);
  if (c && c.length) {
    const s2 = t({ precision: o });
    i = e(s2, c[0].end_time);
  }
  return i;
};
export { a as g };
