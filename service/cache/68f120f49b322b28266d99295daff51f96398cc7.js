import { ar as o } from "./index-Dm4QOFeS.js";
const e = (e2) => {
  const s = e2.data.modules.home.rail;
  return o.isMobileOnly ? s.noOfRailItemsForPhone : o.isTablet || o.isBrowser ? s.noOfRailItemsForTablet : void 0;
};
export { e as g };
