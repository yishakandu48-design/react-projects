import { useEffect, useState } from "react";

function useFetch(Name) {
  const locationUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${Name}&count=5&language=en&format=json`;
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [data, setData] = useState(null);
  const [err, setErr] = useState([]);
  useEffect(
    function () {
      async function fetchLocation() {
        try {
          const res = await fetch(locationUrl);
          if (!res) throw new Error("Failed to fetch weather data!");
          const data = await res.json();
          console.log(data);
          const { latitude, longitude } = data.results[0];
          console.log(latitude, longitude);
          setLocation({ latitude, longitude });
        } catch (err) {
          console.log(err);
        }
      }
      fetchLocation();
    },
    [Name],
  );
  useEffect(
    function () {
      async function fetchWeather() {
        if (location.latitude == null || location.longitude == null) return;
        try {
          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`,
          );
          if (!res) throw new Error("Failed to fetch weather data!");
          const data = await res.json();

          setData(data);
        } catch (err) {
          console.log(err);
        }
      }
      fetchWeather();
    },
    [location],
  );
  return { data, err };
}

export default useFetch;
