
import { useState, useEffect } from "react";
import axios from "axios";

const cities = {
  Kathmandu: { latitude: 27.7172, longitude: 85.3240 },
  London: { latitude: 51.5072, longitude: -0.1276 },
  "New York": { latitude: 40.7128, longitude: -74.0060 },
  Tokyo: { latitude: 35.6762, longitude: 139.6503 },
  Dubai: { latitude: 25.2048, longitude: 55.2708 },
  Sydney: { latitude: -33.8688, longitude: 151.2093 },
};

function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("temperatureUnit") || "C";
  });

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError("");

        const { latitude, longitude } = cities[city];

        const response = await axios.get(
          "https://api.open-meteo.com/v1/forecast",
          {
            params: {
              latitude,
              longitude,
              current: "temperature_2m,relative_humidity_2m,weather_code",
              timezone: "auto",
            },
          }
        );

        setWeather(response.data.current);
      } catch (err) {
        setError("Unable to fetch weather information.");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  const changeUnit = (newUnit) => {
    setUnit(newUnit);
    localStorage.setItem("temperatureUnit", newUnit);
  };

  const temperature = weather
    ? weather.temperature_2m
    : null;

  const displayedTemperature =
    temperature !== null
      ? unit === "C"
        ? temperature
        : (temperature * 9) / 5 + 32
      : null;

  const getCondition = (code) => {
    if (code === 0) return "Clear Sky";
    if ([1, 2, 3].includes(code)) return "Partly Cloudy";
    if ([45, 48].includes(code)) return "Foggy";
    if ([51, 53, 55, 61, 63, 65].includes(code)) return "Rainy";
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snowy";
    if ([80, 81, 82].includes(code)) return "Rain Showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";
    return "Unknown Conditions";
  };

  return (
    <div className="weather-container">
      <h1>Weather Dashboard</h1>
      <p>Check live weather information around the world.</p>

      <label htmlFor="city">Select City:</label>

      <select
        id="city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        {Object.keys(cities).map((cityName) => (
          <option key={cityName} value={cityName}>
            {cityName}
          </option>
        ))}
      </select>

      <div className="unit-buttons">
        <button onClick={() => changeUnit("C")}>
          Celsius °C
        </button>

        <button onClick={() => changeUnit("F")}>
          Fahrenheit °F
        </button>
      </div>

      {loading && <p>Loading weather information...</p>}

      {error && <p>{error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>{city}</h2>

          <h1>
            {displayedTemperature.toFixed(1)}°{unit}
          </h1>

          <p>
            Conditions: {getCondition(weather.weather_code)}
          </p>

          <p>
            Humidity: {weather.relative_humidity_2m}%
          </p>
        </div>
      )}
    </div>
  );
}

export default Home;
