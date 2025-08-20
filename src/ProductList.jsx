import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products/list")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {products.map(p => (
        <div key={p._id} className="border p-3 rounded shadow">
          <h3 className="font-bold">{p.businessName}</h3>
          <p>{p.productName}</p>
          <p>Selling: ₹{p.sellingPrice} | MRP: ₹{p.mrp}</p>
          <p>Qty: {p.quantity}</p>
          <div className="flex gap-2 overflow-x-auto">
            {p.images.map((img, idx) => (
              <img key={idx} src={img} alt="" className="w-20 h-20 object-cover" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
