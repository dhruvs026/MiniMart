export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between bg-white shadow-md px-4 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img 
            src="/public/images/bg.png" 
            alt="Mini Mart Logo" 
            className="w-24 h-24"
          />
          <h1 className="text-2xl font-bold text-gray-800">Mini Mart</h1>
        </div>

        {/* Nav Links */}
        <nav className="space-x-6">
          <a href="/" className="text-gray-700 hover:text-green-600">Home</a>
          <a href="/products" className="text-gray-700 hover:text-green-600">Products</a>
          <a href="/about" className="text-gray-700 hover:text-green-600">About Us</a>
          <a href="/contact" className="text-gray-700 hover:text-green-600">Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center p-10 bg-green-50">
        <h2 className="text-4xl font-bold text-gray-950 mb-4">
          Welcome to Mini Mart 🛒
        </h2>
        <p className="text-lg text-gray-700 mb-6 max-w-xl">
          Your one-stop shop for all essentials. Browse our wide range of products and enjoy a seamless shopping experience.
        </p>
        <a
          href="/products"
          className="text-sm px-4 py-3 bg-black text-white font-extrabold rounded-md"
        >
          Shop Now
        </a>
      </main>
    </div>
  );
}
