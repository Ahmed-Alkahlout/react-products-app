export default function ProductCard({ product, onSelect }) {
  return (
    <div
      onClick={() => onSelect(product)}
      className="cursor-pointer overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-44 w-full object-cover"
      />
      <div className="p-4">
        <span className="text-xs font-medium text-blue-600">
          {product.category}
        </span>
        <h2 className="mt-1 truncate font-semibold text-gray-800">
          {product.title}
        </h2>
        <p className="mt-2 font-bold text-gray-900">${product.price}</p>
      </div>
    </div>
  );
}