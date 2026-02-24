const BASE_URL = 'https://dummyjson.com';

export const getProducts = async () => {
  const response = await fetch(`${BASE_URL}/products?limit=100`);
  if (!response.ok) throw new Error('Failed to fetch products');
  const data = await response.json();
  return data.products;
};

export const getProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) throw new Error('Failed to fetch product');
  return response.json();
};

export const getCategories = async () => {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
};

export const searchProducts = async (query) => {
  const response = await fetch(`${BASE_URL}/products/search?q=${query}`);
  if (!response.ok) throw new Error('Failed to search products');
  const data = await response.json();
  return data.products;
};
