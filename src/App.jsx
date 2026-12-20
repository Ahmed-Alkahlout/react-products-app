import { useEffect, useState } from 'react';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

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

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-blue-600">Products Store</h1>
          <span className="text-sm text-gray-500">Week 3 Task</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {loading && (
          <p className="py-10 text-center text-gray-600">Loading products...</p>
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
          <p className="py-10 text-center text-gray-600">No products found.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <ProductList
            products={products}
            onSelectProduct={setSelectedProduct}
          />
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}