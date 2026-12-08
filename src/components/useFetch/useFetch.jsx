import { useEffect, useState } from "react";

function UseFetch(url) {
  const [products, setProducts] = useState([]);
  useEffect(function () {
    async function fetchData() {
      const data = await fetch(url);
      const res = await data.json();
      setProducts(res.users);
    }
  });
  return products;
}

export default UseFetch;
