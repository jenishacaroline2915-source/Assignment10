import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import productsData from "./data/products";

const App = () => {
  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All"
      ? productsData
      : productsData.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen flex flex-col">
      <Header setFilter={setFilter} />
      <ProductList products={filteredProducts} />
      <Footer />
    </div>
  );
};

export default App;