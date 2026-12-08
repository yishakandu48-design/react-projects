import useFetch from "./useFetch";
import { useState } from "react";

function WeatherApp() {
  const [countryName, setCountryName] = useState("London");
  const data = useFetch(countryName);
  console.log(data);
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
