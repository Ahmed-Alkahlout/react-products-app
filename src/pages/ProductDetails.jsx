import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function ProductDetails({ products }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // 1. Check if the product is already in state (including newly added items)
    const found = products.find((p) => String(p.id) === String(id));
    if (found) {
      setProduct(found);
      setLoading(false);
      setError('');
      return;
    }

    // 2. Otherwise fetch from DummyJSON (e.g., when refreshing the page directly)
    async function fetchProduct() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Could not load product');
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id, products]);

  if (loading) {
    return <p className="py-10 text-center text-gray-600">Loading product...</p>;
  }

  if (error || !product) {
    return (
      <div className="py-10 text-center">
        <p className="text-red-600">{error || 'Product not found'}</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl rounded-lg border bg-white p-6 shadow-sm">
      <Link to="/" className="text-sm text-blue-600 hover:underline">
        ← Back to Products
      </Link>

      <img
        src={product.thumbnail}
        alt={product.title}
        className="mt-4 h-64 w-full rounded object-cover"
      />

      <p className="mt-4 text-sm font-medium text-blue-600">{product.category}</p>
      <h1 className="mt-1 text-2xl font-bold text-gray-800">{product.title}</h1>
      <p className="mt-3 text-gray-600">{product.description}</p>

      <div className="mt-5 flex items-center justify-between border-t pt-4">
        <span className="text-2xl font-bold text-gray-900">${product.price}</span>
        {product.rating && (
          <span className="text-sm text-gray-500">Rating: {product.rating} / 5</span>
        )}
      </div>
    </div>
  );
}