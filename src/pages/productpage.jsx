import { useEffect,useState } from "react";
import axios from "axios";
import ProductList from "../components/productList";
import CategoryFilter from "../components/categoryfilter";

function ProductsPage() {
  var [products, setProducts] = useState([]);
  var [selectedCategory, setSelectedCategory] = useState("All");
  var [loading, setLoading] = useState(true);

  useEffect(function () {
    axios
      .get("https://fakestoreapi.com/products")
      .then(function (response) {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(function (error) {
        console.error("API Error:", error);
        setLoading(false);
      });
  }, []);

  var categories = Array.from(
    new Set(
      products.map(function (item) {
        return item.category;
      })
    )
  );

  var filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(function (item) {
          return item.category === selectedCategory;
        });

  if (loading) {
    return (
      <div className="min-h-screen flex-row items-center justify-center text-xl font-semibold">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Product Store
      </h1>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default ProductsPage;
