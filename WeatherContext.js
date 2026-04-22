import { createContext, useState } from "react";

export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

const fetchWeather = async (city) => {
  try {
    setLoading(true);
    setError("");

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=3d10eaf735e7a6d9bff75b755a35d3c8&units=metric`
    );

    const data = await res.json();

    if (data.cod === "404") {
      setError("City not found");
      setWeather(null);
    } else if (data.cod === 401) {
      setError("Invalid API key");
      setWeather(null);
    } else {
      setWeather(data);
    }
  } catch (err) {
    setError("Something went wrong");
    setWeather(null);
  } finally {
    setLoading(false);
  }
};

  return (
    <WeatherContext.Provider value={{ weather, fetchWeather, loading, error }}>
      {children}
    </WeatherContext.Provider>
  );
};