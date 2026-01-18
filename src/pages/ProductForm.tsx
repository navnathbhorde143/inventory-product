import { useDispatch, useSelector } from "react-redux";
import { addProduct, updateProduct } from "../features/productSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { v4 as uuid } from "uuid";
import type { RootState } from "../app/store";
import type { Material, Product } from "../types/product";

export default function ProductForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const existing = useSelector((s: RootState) =>
    s.products.find((p) => p.id === id)
  );

  const [error, setError] = useState("");

  const [product, setProduct] = useState<Product>(
    existing || {
      id: uuid(),
      name: "",
      unit: "units",
      category: "Finished",
      expiry: "",
      materials: [],
      totalCost: 0,
    }
  );

  const today = new Date().toISOString().split("T")[0];

  const addMaterial = () => {
    const mat: Material = {
      id: uuid(),
      name: "",
      unit: "kg",
      quantity: 0,
      price: 0,
      totalPrice: 0,
      tax: 0,
      totalAmount: 0,
    };
    setProduct({ ...product, materials: [...product.materials, mat] });
  };

  const updateMaterial = (i: number, field: keyof Material, value: any) => {
    const mats = [...product.materials];
    (mats[i]as any) [field] = value;

    mats[i].totalPrice = mats[i].quantity * mats[i].price;
    mats[i].tax = mats[i].totalPrice * 0.1;
    mats[i].totalAmount = mats[i].totalPrice + mats[i].tax;

    const totalCost = mats.reduce((a, b) => a + b.totalAmount, 0);

    setProduct({ ...product, materials: mats, totalCost });
  };

  const save = () => {
    if (!product.name.trim()) {
      setError("Product name is required");
      return;
    }

    if (!product.expiry || product.expiry <= today) {
      setError("Expiry date must be greater than today");
      return;
    }

    setError("");
    existing ? dispatch(updateProduct(product)) : dispatch(addProduct(product));
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          {existing ? "Update Product" : "Add Product"}
        </h2>

        {error && (
          <div className="mb-4 text-red-600 bg-red-100 px-4 py-2 rounded">
            {error}
          </div>
        )}

        {/* Product Info */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Product Name *
            </label>
            <input
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Enter product name"
              value={product.name}
              onChange={(e) =>
                setProduct({ ...product, name: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Expiry Date *
            </label>
            <input
              type="date"
              min={today}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
              value={product.expiry}
              onChange={(e) =>
                setProduct({ ...product, expiry: e.target.value })
              }
            />
          </div>
        </div>

        {/* Materials */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">Materials</h3>
          <button
            onClick={addMaterial}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            + Add Material
          </button>
        </div>

        {product.materials.map((m, i) => (
          <div
            key={m.id}
            className="border rounded-lg p-4 mb-3 bg-gray-50"
          >
            <div className="grid md:grid-cols-3 gap-3">
              <input
                placeholder="Material Name"
                className="border rounded p-2"
                onChange={(e) =>
                  updateMaterial(i, "name", e.target.value)
                }
              />
              <input
                type="number"
                placeholder="Quantity"
                className="border rounded p-2"
                onChange={(e) =>
                  updateMaterial(i, "quantity", +e.target.value)
                }
              />
              <input
                type="number"
                placeholder="Price"
                className="border rounded p-2"
                onChange={(e) =>
                  updateMaterial(i, "price", +e.target.value)
                }
              />
            </div>

            <div className="text-sm text-gray-700 mt-2">
              Total: ₹{m.totalPrice} | Tax: ₹{m.tax} | Amount: ₹{m.totalAmount}
            </div>
          </div>
        ))}

        {/* Total */}
        <div className="text-right font-bold text-lg mt-4">
          Subtotal: ₹ {product.totalCost}
        </div>

        <div className="text-right mt-6">
          <button
            onClick={save}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
