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
      />
    </div>
  );
}

function Input() {
  return <input type="text" placeholder="London" />;
}
function SearchButton() {
  return <button className="btn">Search</button>;
}
function Contents({ data, error, name, date }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{date}</p>
      <h1></h1>
      <p></p>
      <div className="flex horiz">
        <div className="flex ver"></div>
        <div className="flex ver"></div>
      </div>
    </div>
  );
}

export default WeatherApp;
