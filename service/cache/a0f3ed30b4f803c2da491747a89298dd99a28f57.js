const n = "end_point=", s = (s2) => {
  const t = s2.indexOf(n);
  if (-1 === t) return "";
  const e = s2.substring(t + 10), i = e.indexOf("&"), r = -1 !== i ? e.substring(0, i) : e;
  return r.includes("?") ? e : r;
};
export { s as e };
