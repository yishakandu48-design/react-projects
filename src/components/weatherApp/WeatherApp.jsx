import useFetch from "./useFetch";
import { useState } from "react";

function WeatherApp() {
  const [countryName, setCountryName] = useState("London");
  const { data, err } = useFetch(countryName);
  if (!data) return <p>Loading...</p>;
  const date = new Date(data.current.time);
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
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
    <div className="wrapper">
      <div>
        <Input />
        <SearchButton />
      </div>
      <Contents
        data={data}
        error={err}
        name={countryName}
        date={formattedDate}
        getWeatherDescription={getWeatherDescription}
      />
    </div>
  );
}

function Input() {
  return <input type="text" placeholder="Enter City Name" />;
}
function SearchButton() {
  return <button className="btn">Search</button>;
}
function Contents({ data, error, name, date, getWeatherDescription }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{date}</p>
      <h1>{data.current.temperature_2m}</h1>
      <p>{getWeatherDescription(data.current.weather_code)}</p>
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
    </div>
  );
}

export default WeatherApp;
