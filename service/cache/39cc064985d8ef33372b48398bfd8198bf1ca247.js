System.register(["./index-legacy-Bf7P5a3V.js"], function(e, n) {
  "use strict";
  var t, s, a, i, _;
  return { setters: [(e2) => {
    t = e2.i, s = e2.k, a = e2.gw, i = e2.e$, _ = e2.gx;
  }], execute: function() {
    e("a", (e2, n2) => {
      const i2 = { next_offset: -1, channels: [] }, _2 = [], { epgChannels: r } = t(s.INITIAL_CONFIGURATION) || {}, { hashedList: l } = r || {};
      return e2.forEach((e3) => {
        l && l[e3] && a.includes(l[e3].type) && l[e3].is_adult === n2 && _2.push({ ...l[e3] });
      }), i2.channels = _2, i2;
    }), e("m", (e2) => {
      const n2 = { next_offset: -1, assets: [] }, a2 = [];
      if (e2 == null ? void 0 : e2.length) {
        const { epgChannels: n3 } = t(s.INITIAL_CONFIGURATION) || {}, { hashedList: r } = n3 || {};
        e2.map((e3) => {
          const n4 = { title: e3.title || e3.name, start_time: e3.start_time, end_time: e3.series_id ? "" : e3.end_time, content_type: e3.series_id ? i.ENTITY_TYPES.SERIES : i.ENTITY_TYPES.PROGRAM, cta: e3.cta, is_adult: e3.is_adult, station_id: e3.station_id };
          if (e3.series_id) {
            const t2 = r && r[e3.channel_number];
            n4.id = e3.series_id, n4.channel_number = e3.channel_number, n4.channel_id = t2 == null ? void 0 : t2.channel_id, n4.channel_logo = t2 == null ? void 0 : t2.channel_logo;
            const s2 = e3.program_details && Object.values(e3.program_details)[0][0], a3 = s2 == null ? void 0 : s2.show_type;
            n4.type = a3 || _.TV_SHOW;
          } else {
            n4.id = e3.program_id, n4.channel_id = e3.channel_id;
            const t2 = (e3.program_details && e3.program_details[e3.program_id] || []).find((n5) => n5.channel_id === e3.channel_id);
            n4.channel_number = t2 == null ? void 0 : t2.channel_number;
            const s2 = r && r[n4.channel_number];
            n4.channel_logo = s2 == null ? void 0 : s2.channel_logo, n4.type = (t2 == null ? void 0 : t2.show_type) || _.MOVIE;
          }
          e3.ratings && (n4.ratings = e3.ratings), e3.poster_image_url && (n4.thumbnail = e3.poster_image_url), a2.push(n4);
        });
      }
      return n2.assets = a2, n2;
    });
  } };
});
