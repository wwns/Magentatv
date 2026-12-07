import { r as e, fb as o } from "./index-Dm4QOFeS.js";
const t = (t2) => {
  const { handleFooterEnable: n, isFooterEnable: s } = e.useContext(o);
  e.useEffect(() => {
    null == t2 ? setTimeout(() => n(true), 0) : t2 || n(true);
  }, [t2]);
  return { handleFooter: (e2) => {
    n(e2);
  }, isFooterEnable: s };
};
export { t as u };
