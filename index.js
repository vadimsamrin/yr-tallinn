const lat = 59.4370; // широта Таллина
const lon = 24.7536; // долгота Таллина

const USER_AGENT = "TallinnWeatherSchoolTask/1.0 (student@example.com)"; // информация о программе для API

async function getForecast() {
  // ссылка для запроса к API
  const url = `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`;

  try {
    // отправляем запрос
    const response = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "application/json"
      }
    });

    // если сервер вернул ошибку
    if (!response.ok) {
      console.log(`HTTP error: ${response.status} ${response.statusText}`);
      return;
    }

    // превращаем ответ в JSON
    const data = await response.json();

    // берём массив прогнозов
    const timeseries = data.properties.timeseries;

    // текущая температура
    console.log("Praegune temperatuur:");
    console.log(`${timeseries[0].time} ${timeseries[0].data.instant.details.air_temperature}C`);

    console.log("");
    console.log("Järgmiste tundide ilmaennustus:");

    // прогноз на следующие 12 часов
    for (let i = 0; i < 12 && i < timeseries.length; i++) {
      const forecast = timeseries[i];
      console.log(`${forecast.time} ${forecast.data.instant.details.air_temperature}C`);
    }
  } catch (error) {
    // если произошла ошибка
    console.log("Request failed:");
    console.log(error.message);
  }
}

getForecast();