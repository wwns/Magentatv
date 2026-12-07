import { i as n, k as e, gw as s, e$ as t, gx as a } from "./index-Dm4QOFeS.js";
const i = (t2, a2) => {
  const i2 = { next_offset: -1, channels: [] }, l2 = [], { epgChannels: _ } = n(e.INITIAL_CONFIGURATION) || {}, { hashedList: o } = _ || {};
  return t2.forEach((n2) => {
    o && o[n2] && s.includes(o[n2].type) && o[n2].is_adult === a2 && l2.push({ ...o[n2] });
  }), i2.channels = l2, i2;
}, l = (s2) => {
  const i2 = { next_offset: -1, assets: [] }, l2 = [];
  if (null == s2 ? void 0 : s2.length) {
    const { epgChannels: i3 } = n(e.INITIAL_CONFIGURATION) || {}, { hashedList: _ } = i3 || {};
    s2.map((n2) => {
      const e2 = { title: n2.title || n2.name, start_time: n2.start_time, end_time: n2.series_id ? "" : n2.end_time, content_type: n2.series_id ? t.ENTITY_TYPES.SERIES : t.ENTITY_TYPES.PROGRAM, cta: n2.cta, is_adult: n2.is_adult, station_id: n2.station_id };
      if (n2.series_id) {
        const s3 = _ && _[n2.channel_number];
        e2.id = n2.series_id, e2.channel_number = n2.channel_number, e2.channel_id = null == s3 ? void 0 : s3.channel_id, e2.channel_logo = null == s3 ? void 0 : s3.channel_logo;
        const t2 = n2.program_details && Object.values(n2.program_details)[0][0], i4 = null == t2 ? void 0 : t2.show_type;
        e2.type = i4 || a.TV_SHOW;
      } else {
        e2.id = n2.program_id, e2.channel_id = n2.channel_id;
        const s3 = (n2.program_details && n2.program_details[n2.program_id] || []).find((e3) => e3.channel_id === n2.channel_id);
        e2.channel_number = null == s3 ? void 0 : s3.channel_number;
        const t2 = _ && _[e2.channel_number];
        e2.channel_logo = null == t2 ? void 0 : t2.channel_logo, e2.type = (null == s3 ? void 0 : s3.show_type) || a.MOVIE;
      }
      n2.ratings && (e2.ratings = n2.ratings), n2.poster_image_url && (e2.thumbnail = n2.poster_image_url), l2.push(e2);
    });
  }
  return i2.assets = l2, i2;
};
export { i as a, l as m };
