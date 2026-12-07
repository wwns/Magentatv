System.register([], function(t, e) {
  "use strict";
  return { execute: function() {
    const e2 = "DEVICE_RESTRICTED";
    t("i", (t2, i = e2) => (t2 == null ? void 0 : t2.is_restricted) && (t2.restriction_type || []).includes(i));
  } };
});
