import { useEffect, useState } from "react";

function useFetch(url) {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  useEffect(
    function () {
      async function fetchCountry() {
        const res = await fetch(url);
        const data = await res.json();
        const { latitude, longitude } = data;
        setLocation({ latitude, longitude });
        console.log(latitude, longitude);
      }
    },
    [url],
  );
  return <div></div>;
}

export default useFetch;
