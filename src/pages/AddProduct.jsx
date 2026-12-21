import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddProduct({ onAddProduct }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !price || !category.trim()) {
      setError('Please fill in title, price, and category.');
      return;
    }

    if (Number(price) <= 0) {
      setError('Price must be greater than 0.');
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      price: Number(price),
      category: category.trim(),
      description: description.trim() || 'No description provided.',
      thumbnail: 'https://placehold.co/400x300?text=New+Product',
      rating: 5,
    };

    onAddProduct(newProduct);
    navigate('/');
  }

  return (
    <div className="mx-auto max-w-md rounded-lg border bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold text-gray-800">Add New Product</h1>

      {error && (
        <p className="mt-3 rounded bg-red-50 p-2 text-sm text-red-600">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            placeholder="e.g. Wireless Headphones"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Price ($) *</label>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            placeholder="e.g. 49.99"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category *</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            placeholder="e.g. electronics"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            placeholder="Short product description..."
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}