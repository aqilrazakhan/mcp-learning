// A type describes the shape of the data we expect back
type Forecast = {
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38" +
  "&daily=temperature_2m_max,temperature_2m_min&timezone=auto";

async function getForecast(): Promise<Forecast> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return (await response.json()) as Forecast;
}

const forecast = await getForecast();
forecast.daily.time.forEach((day, i) => {
  console.log(`${day}: high ${forecast.daily.temperature_2m_max[i]}°C, low ${forecast.daily.temperature_2m_min[i]}°C`);
});