import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

const WeatherCard = () => {
  const { weather, loading, error } = useContext(WeatherContext);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  if (!weather) return null;

  return (
    <div>
      <h2>{weather.name}</h2>
      <h1>{weather.main.temp}°C</h1>

      <p>{weather.weather[0].description} 🌤️</p>

      <hr />

      <p>💧 Humidity: {weather.main.humidity || "N/A"}%</p>
      <p>🌬 Wind: {weather.wind?.speed || "N/A"} km/h</p>
    </div>
  );
};

export default WeatherCard;