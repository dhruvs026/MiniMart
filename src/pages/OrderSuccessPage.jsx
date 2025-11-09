// src/pages/OrderSuccessPage.jsx
import { Link } from "react-router-dom";

export default function OrderSuccessPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-4xl font-bold text-green-600 mb-4">✅ Order Placed!</h1>
      <p className="text-lg text-gray-700 mb-6">
        Thank you for shopping with <span className="font-semibold">MyShop</span>. 
        Your order has been successfully placed.
      </p>

      <div className="flex gap-4">
        <Link
          to="/products"
          className="text-sm px-4 py-3 bg-black text-white font-extrabold" 
        >
          Continue Shopping
        </Link>
        <Link
          to="/"
          className="text-sm px-4 py-3 bg-black text-white font-extrabold"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
