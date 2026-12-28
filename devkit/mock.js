// Fixed sample weather for browser checks. page(scenario) returns a script to
// run before the app starts; it replaces fetch, so no check calls a live service.
//   normal     everything answers
//   odds-fail  ensemble says "too many requests"; plain chance of rain expected
//   odds-part  ensemble covers only the first 24 hours
//   null-rain  current.precipitation is missing
//   snow       every hour is snow, with a known amount
//   all-fail   every service is down
//   loading    nothing ever answers
const SCENARIOS = ["normal", "odds-fail", "odds-part", "null-rain", "snow", "all-fail", "loading"];
function install(scenario, keepSaved) {
  try {
    if (!keepSaved) localStorage.clear();
    localStorage.setItem("hro.geooff.v1", "true");
  } catch (e) {}
  const H = 3600, now = Math.floor(Date.now() / 1000), h0 = Math.floor(now / H) * H;
  const time = Array.from({ length: 50 }, (_, i) => h0 + i * H);
  const at = (list) => time.map((_, i) => list[i % list.length]);
  // Value i covers the hour before time[i], as Open-Meteo does.
  const amt = at([0, 0.02, 0.15, 0.42, 0.05, 0, 0, 0, 0, 0]);
  const forecast = {
    timezone: "America/New_York",
    hourly: {
      time, precipitation: amt,
      precipitation_probability: time.map((_, i) => (i === 48 ? null : [100, 61, 72, 83, 44, 15, 6, 0, 0, 0][i % 10])),
      temperature_2m: at([52, 51, 49, 47, 30, 28]), apparent_temperature: at([48, 47, 45, 43, 21, 19]),
      relative_humidity_2m: at([88, 91, 100]), wind_speed_10m: at([8, 14, 23]), wind_gusts_10m: at([17, 28, 41]),
      weather_code: at([61, 61, 63, 65, 71, 3, 3, 2, 1, 0]), is_day: at([1, 1, 1, 1, 1, 0, 0, 0])
    },
    current: { time: now - (now % 900), temperature_2m: 52, apparent_temperature: 48, relative_humidity_2m: 88,
      weather_code: 61, precipitation: scenario === "null-rain" ? null : 0.01, wind_speed_10m: 8, is_day: 1 },
    daily: { time: [h0], sunrise: [h0 + 2 * H + 600], sunset: [h0 + 11 * H + 600] },
    minutely_15: { time: at([0]).map((_, i) => h0 + i * 900), precipitation: at([0, 0, 0, 0, 0, 0.01, 0.03]) }
  };
  if (scenario === "snow") {
    const h = forecast.hourly, all = (v) => time.map(() => v);
    Object.assign(h, { precipitation: all(0.08), temperature_2m: all(28), apparent_temperature: all(20), weather_code: all(73) });
    Object.assign(forecast.current, { temperature_2m: 28, apparent_temperature: 20, weather_code: 73, precipitation: 0.02 });
  }
  const ensemble = { timezone: "America/New_York", hourly: { time } };
  for (const model of ["icon_seamless_eps", "ukmo_global_ensemble_20km", "ecmwf_ifs025_ensemble", "ncep_gefs025"]) {
    for (let m = 0; m < 5; m++) {
      const key = "precipitation" + (m ? "_member0" + m : "") + "_" + model;
      ensemble.hourly[key] = amt.map((a, i) => (scenario === "odds-part" && i > 24 ? null : a * [0, 0.5, 1, 1, 2.5][m]));
    }
  }
  const json = (body, status) => new Response(JSON.stringify(body), { status: status || 200 });
  window.fetch = async (url) => {
    const host = new URL(url).host;
    if (scenario === "loading") return new Promise(() => {});
    if (scenario === "all-fail") return json({}, 503);
    if (host === "api.open-meteo.com") return json(forecast);
    if (host === "ensemble-api.open-meteo.com") return scenario === "odds-fail" ? json({ error: true }, 429) : json(ensemble);
    return json({}, 503);
  };
}
module.exports = { SCENARIOS, page: (scenario, keepSaved) => `(${install})(${JSON.stringify(scenario)},${!!keepSaved})` };
