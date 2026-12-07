import { b as s, r as e } from "./index-Dm4QOFeS.js";
const n = ({ task: n2, cleanup: r }) => {
  const t = s((s2) => s2.initialConfiguration), { subscribedChannels: i } = t || {}, { hashedList: a } = i || {}, u = e.useRef(false);
  e.useEffect(() => {
    if (a) return u.current ? n2() : u.current = true, r;
  }, [a]);
};
export { n as u };
