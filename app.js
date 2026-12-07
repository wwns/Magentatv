(function () {
  var SERVICE_ID = "magentatv0.Service";
  var PROXY_URL = "http://127.0.0.2:18080/";

  var statusEl = document.getElementById("status");
  var spinnerEl = document.getElementById("spinner");
  var failed = false;
  var launchError = "";

  function exitApp() {
    try {
      if (window.tizen && tizen.application) {
        tizen.application.getCurrentApplication().exit();
      }
    } catch (e) {}
  }

  function setStatus(text, hideSpinner) {
    if (statusEl) { statusEl.textContent = text; }
    if (spinnerEl) { spinnerEl.className = hideSpinner ? "spinner hidden" : "spinner"; }
  }

  function startService(cb) {
    try {
      if (window.tizen && tizen.application && window.tizen.ApplicationControl) {
        var ctrl = new tizen.ApplicationControl("http://tizen.org/appcontrol/operation/view");
        tizen.application.launchAppControl(ctrl, SERVICE_ID, function () {
          console.log("[mtv-app] service launched:", SERVICE_ID);
          cb();
        }, function (err) {
          launchError = err && err.message ? err.message : "launch failed";
          console.error("[mtv-app] service launch error:", launchError);
          cb();
        });
        return;
      }
    } catch (e) {
      launchError = e && e.message ? e.message : "launch error";
    }
    cb();
  }

  function pingOnce(onOk, onFail) {
    var xhr = new XMLHttpRequest();
    xhr.timeout = 1500;
    xhr.onload = function () {
      if (xhr.status === 200) { onOk(); } else { onFail(); }
    };
    xhr.onerror = onFail;
    xhr.ontimeout = onFail;
    try {
      xhr.open("GET", PROXY_URL + "__ping?t=" + new Date().getTime(), true);
      xhr.send();
    } catch (e) {
      onFail();
    }
  }

  function connect() {
    failed = false;
    launchError = "";
    setStatus("Uruchamianie usługi MagentaTV...", false);
    startService(function () {
      var tries = 0;
      var maxTries = 30; // ~12s
      function step() {
        pingOnce(function () {
          setStatus("Łączenie z MagentaTV...", false);
          window.location.replace(PROXY_URL);
        }, function () {
          tries++;
          if (tries >= maxTries) {
            failed = true;
            var extra = launchError ? " (" + launchError + ")" : "";
            setStatus("Nie udało się uruchomić lokalnego serwera" + extra + ". Naciśnij OK, aby ponowić.", true);
            return;
          }
          setTimeout(step, 400);
        });
      }
      step();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.keyCode === 10009 || e.keyCode === 10182) {
      exitApp();
    } else if (e.keyCode === 13 && failed) {
      connect();
    }
  });

  window.addEventListener("load", connect);
})();
