import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => {
      setProducts(res.data.data);
    });
  }, []);

  return (
    <div>
      <h1>All Products</h1>
      {products.map((p) => (
        <div key={p._id}>
          <Link to={`/product/${p._id}`}>
            <h3>{p.name}</h3>
            <p>${p.price}</p>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Home;