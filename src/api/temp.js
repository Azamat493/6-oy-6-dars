
import axios from "axios";

const api = axios.create({
  baseURL: "https://691aa27e2d8d7855756f8c58.mockapi.io",
});

let cachedProducts = null;


export const getProducts = async () => {
  if (cachedProducts) return [...cachedProducts]; 
  const res = await api.get("/products");
  cachedProducts = res.data.map(p => ({
    ...p,
    price: Number(p.price) || 0,
  }));
  return [...cachedProducts];
};


export const addProduct = async (product) => {
  const res = await api.post("/products", {
    ...product,
    price: Number(product.price) || 0,
  });
  cachedProducts = [...(cachedProducts || []), res.data];
  return res.data;
};


export const updateProduct = async ({ id, updates }) => {
  const res = await api.put(`/products/${id}`, {
    ...updates,
    price: Number(updates.price) || 0,
  });
  cachedProducts = (cachedProducts || []).map(p =>
    p.id === id ? res.data : p
  );
  return res.data;
};

export const deleteProduct = async (id) => {
  await api.delete(`/products/${id}`);
  cachedProducts = (cachedProducts || []).filter(p => p.id !== id);
  return { ok: true };
};
