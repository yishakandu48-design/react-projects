import { useEffect, useState } from "react";

function useFetch(Name) {
  const locationUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${Name}&count=5&language=en&format=json`;
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  useEffect(
    function () {
      async function fetchLocation() {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);
        const { latitude, longitude } = data.results[0];
        console.log(latitude, longitude);
        setLocation({ latitude, longitude });
      }
      fetchLocation();
    },
    [Name],
  );
  useEffect(
    function () {
      async function fetchWeather() {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);
        const { latitude, longitude } = data.results[0];
        console.log(latitude, longitude);
        setLocation({ latitude, longitude });
      }
      fetchLocation();
    },
    [Name],
  );
  return <div></div>;
}

export default useFetch;
