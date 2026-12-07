System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var l, n, i, s, H, c, o;
  return { setters: [(e2) => {
    l = e2.i, n = e2.k, i = e2.T, s = e2.h_, H = e2.eB, c = e2.am, o = e2.gt;
  }], execute: function() {
    let t2 = null, g = "";
    e("g", (e2, s2 = "") => {
      var _a, _b;
      const H2 = l(n.CMS_TRANSLATION), a = i((_b = (_a = H2 == null ? void 0 : H2.data) == null ? void 0 : _a.player) == null ? void 0 : _b.player, "optionGuide");
      t2 && g === a || (g = a, t2 = { channel_logo: "data:image/svg+xml,%3csvg%20width='96'%20height='97'%20viewBox='0%200%2096%2097'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.35156%2016.2144V68.3625C7.35156%2074.2292%2012.1516%2079.0292%2018.0182%2079.0292H45.5738H50.9071H78.4627C84.3293%2079.0292%2089.1293%2074.2292%2089.1293%2068.3625V16.2144H50.9071H45.5738H7.35156ZM45.5738%2021.5477H12.6849V68.3625C12.6849%2071.3847%2014.996%2073.6958%2018.0182%2073.6958H45.5738V21.5477ZM50.9071%2073.6958H78.4627C81.4849%2073.6958%2083.796%2071.3847%2083.796%2068.3625V21.5477H50.9071V73.6958ZM17.3268%2052.6588H26.8083V47.3255H17.3268V52.6588ZM40.9278%2052.6588H31.4463V47.3255H40.9278V52.6588ZM55.5451%2052.6588H65.0266V47.3255H55.5451V52.6588ZM79.1461%2052.6588H69.6646V47.3255H79.1461V52.6588ZM20.9218%2029.8241H17.3268V27.1962H27.3549V29.8241H23.7599V41.2397H20.9218V29.8241ZM37.9085%2027.1962L34.9022%2037.014H34.7761L31.7698%2027.1962H28.8475L33.4096%2041.2397H36.2687L40.8518%2027.1962H37.9085Z'%20fill='%23FCFCFC'/%3e%3c/svg%3e", show_type: o, image_url: "data:image/svg+xml,%3csvg%20width='300'%20height='168'%20viewBox='0%200%20300%20168'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='300'%20height='168'%20rx='16'%20fill='%23FEFEFE'%20fill-opacity='0.15'/%3e%3c/svg%3e", name: a, custom_title: a, cta: { deeplink: c.EPG }, isCustomTile: true });
      const h = r([...e2], s2);
      return [t2, ...h];
    });
    const r = (e2, t3) => {
      const l2 = JSON.parse(s(H.LAST_CHANNEL_WATCHED)) || [];
      let n2;
      (l2 == null ? void 0 : l2.length) && (n2 = l2[(l2 == null ? void 0 : l2.length) - 1], n2 === t3 && (l2 == null ? void 0 : l2.length) > 1 && (n2 = l2[0]));
      const i2 = parseInt(n2);
      return e2.forEach(function(t4, l3) {
        t4.channel_number === i2 && (e2.splice(l3, 1), e2.unshift(t4));
      }), e2;
    };
  } };
});
