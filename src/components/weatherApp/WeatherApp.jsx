function WeatherApp() {
  return (
    <div className="wrapper">
      <div>
        <Input />
        <SearchButton />
      </div>
      <Contents>
        <h3></h3>
        <p></p>
        <h1></h1>
        <p></p>
        <div className="flex horiz">
          <div className="flex ver"></div>
          <div className="flex ver"></div>
        </div>
      </Contents>
    </div>
  );
}

function Input() {
  return <input type="text" placeholder="London" />;
}
function SearchButton() {
  return <button className="btn">Search</button>;
}
function Contents({ children }) {
  return;
}

export default WeatherApp;
