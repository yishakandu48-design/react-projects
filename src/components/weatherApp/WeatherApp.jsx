import useFetch from "./useFetch";
import { useState } from "react";

const url =
  "https://geocoding-api.open-meteo.com/v1/search?name=Addis%20Ababa&count=5&language=en&format=json";

function WeatherApp() {
  const { data } = useFetch(url, countryName);
  const [countryName, setCountryName] = useState("London");
  return (
    <div className="wrapper">
      <div>
        <Input />
        <SearchButton />
      </div>
      <Contents />
    </div>
  );
}

function Input() {
  return <input type="text" placeholder="London" />;
}
function SearchButton() {
  return <button className="btn">Search</button>;
}
function Contents() {
  return;
  <div>
    <h3></h3>
    <p></p>
    <h1></h1>
    <p></p>
    <div className="flex horiz">
      <div className="flex ver"></div>
      <div className="flex ver"></div>
    </div>
  </div>;
}

export default WeatherApp;
