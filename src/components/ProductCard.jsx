const ProductCard = ({ product }) => {
  const { title, price, image, inStock } = product;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition">
      <img src={image} alt={title} className="w-full h-100 object-cover rounded" />

      <h2 className="text-lg font-semibold mt-2">{title}</h2>
      <p className="text-gray-700">₹{price}</p>

      {/* Conditional Rendering */}
      {!inStock && (
        <span className="text-red-600 font-bold">Sold Out ❌</span>
      )}

      {price > 1000 && (
        <span className="ml-2 bg-yellow-400 text-black px-2 py-1 text-xs rounded">
          Premium 💎
        </span>
      )}
    </div>
  );
};

export default ProductCard;