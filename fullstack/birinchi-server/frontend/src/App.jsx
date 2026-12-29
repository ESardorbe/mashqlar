import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
const EMPTY = { name: "", price: "" };

const errorText = (error) =>
  error.response?.data?.message ?? "Server bilan aloqa yo'q. Birozdan keyin qayta urinib ko'ring.";

const ProductForm = ({ title, submitLabel, initial, onSubmit, onCancel }) => {
  const [form, setForm] = useState(initial);
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    if (await onSubmit(form)) setForm(EMPTY);
  };

  return (
    <form onSubmit={submit}>
      <h2>{title}</h2>
      <input name="name" placeholder="Product Name" aria-label="Product Name" value={form.name} onChange={change} required />
      <input name="price" type="number" min="0" step="any" placeholder="Product Price" aria-label="Product Price" value={form.price} onChange={change} required />
      <button type="submit">{submitLabel}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
};

const App = () => {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/")
      .then((response) => setProducts(response.data))
      .catch((err) => setError(errorText(err)))
      .finally(() => setLoading(false));
  }, []);

  // So'rov o'tsa true qaytaradi, xato bo'lsa uni ekranda ko'rsatadi
  const run = async (action) => {
    setError("");
    try {
      await action();
      return true;
    } catch (err) {
      setError(errorText(err));
      return false;
    }
  };

  const addProduct = (form) => run(async () => {
    const { data } = await api.post("/post", form);
    setProducts((list) => [...list, data.product]);
  });

  const updateProduct = (form) => run(async () => {
    const { data } = await api.put(`/put/${editing.id}`, { name: form.name, price: form.price });
    setProducts((list) => list.map((item) => (item.id === editing.id ? data.product : item)));
    setEditing(null);
  });

  const deleteProduct = (id) => run(async () => {
    await api.delete(`/delete/${id}`);
    setProducts((list) => list.filter((item) => item.id !== id));
    if (editing?.id === id) setEditing(null);
  });

  return (
    <main>
      <h1>Electronics Online Market</h1>
      {error && <p className="error" role="alert">{error}</p>}

      <ProductForm title="Add Product" submitLabel="Add Product" initial={EMPTY} onSubmit={addProduct} />
      {editing && (
        <ProductForm key={editing.id} title="Edit Product" submitLabel="Update Product" initial={editing} onSubmit={updateProduct} onCancel={() => setEditing(null)} />
      )}

      <h2>Product List</h2>
      {loading && <p>Loading...</p>}
      {!loading && !error && products.length === 0 && <p>No products yet</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <span>{product.name} - ${product.price}</span>
            <button onClick={() => setEditing(product)}>Edit</button>
            <button onClick={() => deleteProduct(product.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default App;
