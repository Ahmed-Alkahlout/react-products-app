import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetails from './pages/ProductDetails';
import AddProduct from './pages/AddProduct';
import NotFound from './pages/NotFound';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchProducts() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://dummyjson.com/products');

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      const data = await response.json();
      setProducts(data.products || []);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleAddProduct(newProduct) {
    setProducts((prev) => [newProduct, ...prev]);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <>
                {loading && (
                  <p className="py-10 text-center text-gray-600">
                    Loading products...
                  </p>
                )}

                {!loading && error && (
                  <div className="py-10 text-center">
                    <p className="text-red-600">{error}</p>
                    <button
                      onClick={fetchProducts}
                      className="mt-3 rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                    >
                      Retry
                    </button>
                  </div>
                )}

                {!loading && !error && products.length === 0 && (
                  <p className="py-10 text-center text-gray-600">
                    No products found.
                  </p>
                )}

                {!loading && !error && products.length > 0 && (
                  <ProductList products={products} />
                )}
              </>
            }
          />
          <Route
            path="/items/:id"
            element={<ProductDetails products={products} />}
          />
          <Route
            path="/add"
            element={<AddProduct onAddProduct={handleAddProduct} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}