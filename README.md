# MagentaTV dla Samsung Smart TV (Tizen 5.0)

Samowystarczalna aplikacja `.wgt` uruchamiająca polską platformę **MagentaTV** (`magentatv.pl`) na starszych telewizorach **Samsung Smart TV z systemem Tizen 5.0** (roczniki 2019, silnik Chromium 63).

> [!NOTE]
> Projekt nieoficjalny, stworzony do użytku prywatnego. Nie jest powiązany z T-Mobile Polska ani Deutsche Telekom.

## Jak to działa

Oficjalna aplikacja MagentaTV Polska w Samsung Apps jest wspierana dopiero od roczników 2022 (Tizen 6.5+), a sama strona `magentatv.pl` używa nowoczesnego JavaScriptu (m.in. `catch {}`, `?.`, `??`, `globalThis`, `Request.signal`, `\p{White_Space}`), który nie uruchamia się na silniku **Chromium 63** w Tizen 5.0.

Paczka rozwiązuje to całkowicie lokalnie na telewizorze bez potrzeby włączonego komputera:
* **`<tizen:service>` (`service/service.js`)** — wbudowana usługa Node.js działająca w tle na `http://127.0.0.2:18080`.
* **`service/cache/`** — 132 wstępnie przetranspilowane pod Chrome 63 paczki JS (`esbuild`) z mapą `manifest.json` + czysty fallback JS.
* **`service/polyfills.js`** — polyfille runtime dla Chromium 63 (`globalThis`, `AbortController`, `AbortSignal.timeout`/`any`, `Request.prototype.signal`, `ResizeObserver`, `Promise.allSettled`/`any`, `Array.at`/`flat`, `String.replaceAll`/`matchAll`, `Object.fromEntries`/`hasOwn`), przekierowanie zapytań API przez `/__p/...` (omija CORS) oraz obsługa pilota TV (D-pad, Enter, Wstecz / EPG).
* **`app.js` / `index.html`** — uruchamia usługę `magentatv0.Service` przez `launchAppControl`, czeka na `/__ping` i przekierowuje na `http://127.0.0.2:18080/`.

## Instalacja na telewizorze

1. Włącz **Tryb deweloperski** na telewizorze Samsung (panel **Apps** → wpisz z pilota `12345`, włącz *Developer Mode* i podaj IP komputera/telefonu).
2. Pobierz `MagentaTV.wgt` (z [Releases](https://github.com/wwns/Magentatv/releases/latest)) i wgraj paczkę za pomocą **[Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung)** — możesz też dodać bezpośrednio to repozytorium w Apps2Samsung pod adresem:
   `https://wwns.github.io/Magentatv/`
3. Po instalacji możesz zmienić *Host PC IP* w trybie deweloperskim TV z powrotem na `127.0.0.1` i zrestartować telewizor.

## Struktura repozytorium

* `config.xml` — manifest Tizen 5.0 (`tv-samsung`, `<tizen:service>`, uprawnienia).
* `index.html`, `style.css`, `app.js` — ekran startowy i launcher usługi.
* `icon.png` — ikona aplikacji (`512 × 423`, 24-bit RGB PNG).
* `service/` — wbudowany serwer proxy (`service.js`), polyfille (`polyfills.js`) oraz przetranspilowany cache (`cache/`).
* `proxy/` — narzędzia deweloperskie na PC (`server.js`, `package.json` z `esbuild`) do odświeżania cache w razie aktualizacji `magentatv.pl`.

## Budowanie paczki `.wgt`

```bash
zip -X -9 -r MagentaTV.wgt config.xml index.html style.css app.js icon.png service
```

## Licencja

[MIT](LICENSE)
