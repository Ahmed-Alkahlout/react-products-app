export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-lg"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-56 w-full object-cover"
        />
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold text-gray-800">{product.title}</h2>
            <button
              onClick={onClose}
              className="text-xl font-bold text-gray-500 hover:text-gray-800"
            >
              ×
            </button>
          </div>
          <p className="mt-1 text-sm text-blue-600">{product.category}</p>
          <p className="mt-3 text-sm text-gray-600">{product.description}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">
              ${product.price}
            </span>
            <span className="text-sm text-gray-500">
              Rating: {product.rating} / 5
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}