import useFetch from "./useFetch";
import { useState } from "react";

function WeatherApp() {
  const [countryName, setCountryName] = useState("London");
  const { data, err } = useFetch(countryName);
  console.log(data);
  return (
    <div className="wrapper">
      <div>
        <Input />
        <SearchButton />
      </div>
      <Contents data={data} error={err} name={countryName} />
    </div>
  );
}

function Input() {
  return <input type="text" placeholder="London" />;
}
function SearchButton() {
  return <button className="btn">Search</button>;
}
function Contents({ data, error, name }) {
  return;
  <div>
    <h3>{name}</h3>
    <p>{}</p>
    <h1></h1>
    <p></p>
    <div className="flex horiz">
      <div className="flex ver"></div>
      <div className="flex ver"></div>
    </div>
  </div>;
}

export default WeatherApp;
