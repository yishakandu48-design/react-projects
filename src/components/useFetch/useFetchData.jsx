import UseFetch from "./useFetch";

function UseFetchData() {
  const data = UseFetch("https://dummyjson.com/users");
  return (
    <div>
      <Result />
      <RenderName />
    </div>
  );
}
function Result({ names }) {
  return (
    names && (
      <div className="container">
        {names.map((name, i) => (
          <RenderName name={name} key={i} />
        ))}
      </div>
    )
  );
}
function RenderName({ name }) {
  return <h1>{name.firstName}</h1>;
}
export default UseFetchData;
