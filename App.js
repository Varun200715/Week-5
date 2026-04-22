import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="weather-card">
        <h1>🌦 Weather App</h1>
        <SearchBar />
        <WeatherCard />
      </div>
    </div>
  );
}

export default App;