import { useState } from "react";
import axios from "axios";
import './App.css'; // Assuming you have some basic styles

export default function ProductForm() {
  const [businessName, setBusinessName] = useState("");
  const [products, setProducts] = useState([
    { productName: "", sellingPrice: "", mrp: "", quantity: "", images: [] }
  ]);

  const CLOUD_NAME = "dkhiq80st";   // ✅ aapka cloud name
  const UPLOAD_PRESET = "isjapakj"; // ✅ aapka unsigned preset

  const handleAddProduct = () => {
    setProducts([...products, { productName: "", sellingPrice: "", mrp: "", quantity: "", images: [] }]);
  };

  const handleRemoveProduct = (index) => {
    const newProducts = [...products];
    newProducts.splice(index, 1);

    // ✅ Minimum ek product hamesha rahe
    setProducts(newProducts.length ? newProducts : [
      { productName: "", sellingPrice: "", mrp: "", quantity: "", images: [] }
    ]);
  };

  const handleChange = (index, field, value) => {
    const newProducts = [...products];
    newProducts[index][field] = value;
    setProducts(newProducts);
  };

  // ✅ ek ek karke image upload
  const handleImageUpload = async (index, file) => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const url = res.data.secure_url;

      const newProducts = [...products];
      if (!newProducts[index].images) newProducts[index].images = [];

      if (newProducts[index].images.length < 6) {
        newProducts[index].images.push(url);
      } else {
        alert("Maximum 6 images allowed per product!");
      }

      setProducts(newProducts);
    } catch (err) {
      console.error("Image upload failed", err);
      alert("Image upload failed!");
    }
  };

  const handleDeleteImage = (prodIndex, imgIndex) => {
    const newProducts = [...products];
    newProducts[prodIndex].images = newProducts[prodIndex].images.filter((_, i) => i !== imgIndex);
    setProducts(newProducts);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ check min 2 images
    for (let p of products) {
      if (p.images.length < 2) {
        alert(`Product "${p.productName || "Unnamed"}" must have at least 2 images`);
        return;
      }
    }

    try {
      await axios.post("http://localhost:5000/api/products/add", {
        businessName,
        products
      });

      alert("Products added!");
      setBusinessName("");
      setProducts([{ productName: "", sellingPrice: "", mrp: "", quantity: "", images: [] }]);
    } catch (err) {
      console.error(err);
      alert("Error saving products");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded mb-4 max-w-2xl mx-auto">
      <input
        type="text"
        placeholder="Business Name"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        required
        className="border p-2 mb-4 w-full"
      />

      {products.map((p, i) => (
        <div key={i} className="border p-3 mb-3 rounded bg-gray-50 relative">
          
          {/* ❌ Remove button top-right */}
          <button
            type="button"
            onClick={() => handleRemoveProduct(i)}
            className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded"
          >
            Remove
          </button>

          <input type="text" placeholder="Product Name" value={p.productName}
            onChange={(e) => handleChange(i, "productName", e.target.value)}
            className="border p-2 mb-2 w-full" required />

          <input type="number" placeholder="Selling Price" value={p.sellingPrice}
            onChange={(e) => handleChange(i, "sellingPrice", e.target.value)}
            className="border p-2 mb-2 w-full" required />

          <input type="number" placeholder="MRP" value={p.mrp}
            onChange={(e) => handleChange(i, "mrp", e.target.value)}
            className="border p-2 mb-2 w-full" required />

          <input type="number" placeholder="Quantity" value={p.quantity}
            onChange={(e) => handleChange(i, "quantity", e.target.value)}
            className="border p-2 mb-2 w-full" required />

          {/* ✅ ek ek karke image upload */}
          <input 
            type="file" 
            accept="image/*"
            onChange={(e) => handleImageUpload(i, e.target.files[0])}
            className="mb-2"
          />

          {/* ✅ Image preview with delete */}
          <div className="flex gap-2 flex-wrap">
            {p.images.map((img, idx) => (
              <div key={idx} className="relative">
                <img src={img} alt="preview" className="w-16 h-16 object-cover rounded border" />
                <button
                  type="button"
                  onClick={() => handleDeleteImage(i, idx)}
                  className="absolute top-0 right-0 bg-red-500 text-white text-xs px-1 rounded"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <button type="button" onClick={handleAddProduct} className="bg-blue-500 text-white p-2 rounded">
        + Add Product
      </button>
      <button type="submit" className="bg-green-500 text-white p-2 rounded ml-2">
        Submit
      </button>
    </form>
  );
}
