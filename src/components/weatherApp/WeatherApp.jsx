import useFetch from "./useFetch";
import { useState } from "react";
import "./style.css";
const defaultCity = "London";
function WeatherApp() {
  const [countryName, setCountryName] = useState("");
  const [searchByCountryName, setSearchByCountryName] = useState(defaultCity);

  function handleSearch() {
    if (!countryName.trim()) return;

    setSearchByCountryName(countryName.trim());
  }
  let { data, err, isLoading } = useFetch(searchByCountryName);

  const formattedDate = data
    ? new Date(data.current.time).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  console.log(data);
  function getWeatherDescription(code) {
    const weatherDescriptions = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast clouds",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      80: "Slight rain showers",
      81: "Moderate rain showers",
      82: "Violent rain showers",
      95: "Thunderstorm",
      96: "Thunderstorm with hail",
      99: "Thunderstorm with heavy hail",
    };

    return weatherDescriptions[code] || "Unknown weather";
  }
  return (
    <div className="wrapper ">
      <div>
        <Input countryName={countryName} setCountryName={setCountryName} />
        <SearchButton countryName={countryName} handleSearch={handleSearch} />
      </div>
      <Contents
        data={data}
        error={err}
        name={searchByCountryName}
        date={formattedDate}
        getWeatherDescription={getWeatherDescription}
        isLoading={isLoading}
      />
    </div>
  );
}

function Input({ countryName, setCountryName }) {
  return (
    <input
      onChange={(e) => setCountryName(e.currentTarget.value)}
      id="input"
      type="text"
      placeholder="Enter City Name"
    />
  );
}
function SearchButton({ countryName, handleSearch }) {
  return (
    <button onClick={(e) => handleSearch(e)} className="btn">
      Search
    </button>
  );
}
function Contents({
  data,
  error,
  name,
  date,
  getWeatherDescription,
  isLoading,
}) {
  return (
    <div className="content">
      {error && <h3>{error}</h3>}
      {isLoading && <h3 className="loader">...Loading</h3>}
      {data && (
        <>
          <h3 className="countryName">{name}</h3>
          <p className="date">{date}</p>
          <h1 className="temperature">{data.current.temperature_2m}</h1>
          <p className="description">
            {getWeatherDescription(data.current.weather_code)}
          </p>
          <div className="flex horiz">
            <div className="flex ver">
              <h3>{data.current.wind_speed_10m}</h3>
              <h3>Wind Speed</h3>
            </div>
            <div className="flex ver">
              <h3>{data.current.relative_humidity_2m}</h3>
              <h3>Humidity</h3>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default WeatherApp;
