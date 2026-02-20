import { useEffect, useState } from "react";
import api from "../../services/api";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: ""
  });

  useEffect(() => {
    api.get("/products").then((res) => {
      setProducts(res.data.data);
    });
  }, []);

  const createProduct = async () => {
    await api.post("/products", form);
    const updated = await api.get("/products");
    setProducts(updated.data.data);
  };

  return (
    <div>
      <h2>Manage Products</h2>

      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Price"
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      <input
        placeholder="Description"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <button onClick={createProduct}>Create</button>

      <hr />

      {products.map((p) => (
        <div key={p._id}>
          {p.name} - ${p.price}
        </div>
      ))}
    </div>
  );
};

export default ManageProducts;