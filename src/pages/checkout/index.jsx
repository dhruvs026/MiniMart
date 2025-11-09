import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you could add validation or saving data later
    navigate("/order-success"); // ✅ Redirects to success page
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🛒 Checkout</h1>
        <p className="text-gray-600">Complete your order and enjoy shopping!</p>
      </div>

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8 mb-10">
        <h2 className="text-xl font-semibold mb-6 text-gray-700">Billing Details</h2>
        <form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" className="border rounded-lg px-4 py-2" />
          <input type="email" placeholder="Email Address" className="border rounded-lg px-4 py-2" />
          <input type="text" placeholder="Address" className="border rounded-lg px-4 py-2" />
          <input type="text" placeholder="City" className="border rounded-lg px-4 py-2" />
          <input type="text" placeholder="Postal Code" className="border rounded-lg px-4 py-2" />
          <input type="text" placeholder="Phone Number" className="border rounded-lg px-4 py-2" />

          <button
            type="submit"
           className="text-sm px-4 py-3 bg-black text-white font-extrabold"
          >
            Place Order
          </button>
        </form>
      </div>

      <footer className="bg-black text-white py-4 text-center">
        © 2025 MyShop. All rights reserved.
      </footer>
    </div>
  );
}
