function ProductCard(props) {
  var product = props.product;

  return (
    <div className="bg-white p-4 rounded-lg shadow card-hover">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-40 object-contain mb-2"
      />
      <h3 className="text-lg font-semibold">
        {product.title}
      </h3>
      <p className="text-gray-500 capitalize">
        {product.category}
      </p>
      <p className="text-blue-600 font-bold mt-1">
        ${product.price}
      </p>
    </div>
  );
}

export default ProductCard;
