System.register(["./index-legacy-Bf7P5a3V.js"], function(e, s) {
  "use strict";
  var t;
  return { setters: [(e2) => {
    t = e2.ie;
  }], execute: function() {
    e("a", { showRecordingsHomeRailModal: (e2) => ({ type: t.SHOW_RECORDINGS_HOME_PAGE_MODAL, response: { showPopup: e2 } }), setRecordingsHomeRailAssetData: (e2) => ({ type: t.SET_RECORDINGS_HOME_RAIL_DATA, response: { data: e2 } }), resetRecordingsHomeRailData: () => ({ type: t.RESET_RECORDINGS_HOME_RAIL_DATA }) });
  } };
});
