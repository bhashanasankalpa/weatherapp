import fs from "fs";
import axios from "axios";

const data = fs.readFileSync("src/service/cities.json", "utf-8");
const jsonData = JSON.parse(data);
const cityCodes = jsonData.List.map((city) => city.CityCode);

let cache = {
  timestamp: null,
  data: null,
};

// Helper: check if cache is valid
const isCacheValid = () => {
  if (!cache.timestamp) return false;
  const now = Date.now();
  return now - cache.timestamp < 5 * 60 * 1000; // 5 minutes
};

export const chekWeather = async (req, res) => {
  try {
    // If cache is still valid, serve cached data
    if (isCacheValid()) {
      console.log("Serving from cache");
      return res.json(cache.data);
    }
    console.log("Fetching fresh data...");
    const apiKey = process.env.OPENWEATHER_API_KEY;

    const promises = cityCodes.map((code) =>
      axios.get(
        `https://api.openweathermap.org/data/2.5/weather?id=${code}&appid=${apiKey}`
      )
    );

    const responses = await Promise.all(promises);

    // Extract needed data
    const weatherData = responses.map((r) => ({
      id: r.data.id,
      name: r.data.name,
      weatherCondition: r.data.weather[0].description,
      temperature: r.data.main.temp,
      country: r.data.sys.country,
    }));

    cache = {
      timestamp: Date.now(),
      data: weatherData,
    };
    res.json(weatherData);
  } catch (error) {
    console.log(error.message);
    res.json(error);
  }
};
