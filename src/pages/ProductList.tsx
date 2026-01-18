import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../app/store";
import type { Product } from "../types/product";

export default function ProductList() {
  const products = useSelector((state: RootState) => state.products);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <h1 className="text-3xl font-bold text-gray-800">
            Product Inventory
          </h1>

          <Link
            to="/add"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
          >
            + Add Product
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
              <tr>
                <th className="px-6 py-3">Product Name</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3 text-right">Total Cost</th>
                <th className="px-6 py-3 text-center">
                  Raw Materials
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {products.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No products added yet
                  </td>
                </tr>
              )}

              {products.map((p: Product) => (
                <tr
                  key={p.id}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium text-blue-600">
                    <Link
                      to={`/edit/${p.id}`}
                      className="hover:underline"
                    >
                      {p.name}
                    </Link>
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {p.category}
                  </td>

                  <td className="px-6 py-4 text-right font-semibold text-gray-800">
                    ₹ {p.totalCost.toFixed(2)}
                  </td>

                  <td className="px-6 py-4 text-center text-gray-700">
                    {p.materials.length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
