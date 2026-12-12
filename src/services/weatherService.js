import axios from "axios";

export const getWeather = async (city) => {
  try {
    // Step 1: Get latitude & longitude
    const geoResponse = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    if (!geoResponse.data.results) {
      throw new Error("City not found");
    }

    const { latitude, longitude, name, country } =
      geoResponse.data.results[0];

    // Step 2: Get weather
    const weatherResponse = await axios.get(
  `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m&hourly=temperature_2m,wind_speed_10m,relative_humidity_2m&daily=precipitation_probability_max&forecast_days=1`
);
    const aqiResponse = await axios.get(
  `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi`
);

   return {
  city: name,
  country,
  latitude,
  longitude,

  temperature: weatherResponse.data.current.temperature_2m,
  windspeed: weatherResponse.data.current.wind_speed_10m,
  humidity: weatherResponse.data.current.relative_humidity_2m,

  rainChance:
    weatherResponse.data.daily.precipitation_probability_max[0],

  aqi: aqiResponse.data.current.us_aqi,

  hourly: {
    time: weatherResponse.data.hourly.time,
    temperature: weatherResponse.data.hourly.temperature_2m,
    wind: weatherResponse.data.hourly.wind_speed_10m,
    humidity: weatherResponse.data.hourly.relative_humidity_2m,
  },
};
  } catch (error) {
    console.error(error);
    return null;
  }
};