import ProductCard from "./productcard";

function ProductList(props) {
  var products = props.products;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {products.map(function (product) {
        return (
          <ProductCard
            key={product.id}
            product={product}
          />
        );
      })}
    </div>
  );
}

export default ProductList;
