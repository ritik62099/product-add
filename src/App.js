import ProductForm from "./ProductForm";
import ProductList from "./ProductList";

function App() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Business Product Catalog</h1>
      <ProductForm />
      <hr className="my-6" />
      <ProductList />
    </div>
  );
}

export default App;
