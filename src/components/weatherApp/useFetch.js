import { useEffect, useState } from "react";

function useFetch(Name) {
  const locationUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${Name}&count=5&language=en&format=json`;
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [data, setData] = useState(null);
  useEffect(
    function () {
      try {
        async function fetchLocation() {
          const res = await fetch(locationUrl);
          const data = await res.json();
          console.log(data);
          const { latitude, longitude } = data.results[0];
          console.log(latitude, longitude);
          setLocation({ latitude, longitude });
        }
        fetchLocation();
      } catch (err) {
        console.log(err);
      }
    },
    [Name],
  );
  useEffect(
    function () {
      async function fetchWeather() {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`,
        );
        const data = await res.json();
        console.log(data);
        setData(data);
      }
      fetchWeather();
    },
    [location],
  );
  return <div></div>;
}

export default useFetch;
