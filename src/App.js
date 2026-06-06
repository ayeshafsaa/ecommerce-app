import { useState } from 'react';
import { motion,AnimatePresence  } from 'framer-motion';
import { products } from './products';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(500);
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = product.price <= maxPrice;
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Add to cart
  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  // Remove from cart
  const handleRemoveFromCart = (index) => {
    const newCart = cartItems.filter((_, i) => i !== index);
    setCartItems(newCart);
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl sm:text-3xl">🛍️</span>
            <h1 className="text-xl sm:text-3xl font-bold text-white">
              E-Commerce Store
            </h1>
          </div>
          
          <motion.button
            onClick={() => setShowCart(!showCart)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative bg-white text-blue-600 px-3 sm:px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            <span>🛒</span>
            <span className="hidden sm:inline">Cart</span>
            {/* Cart Badge */}
            {cartItems.length > 0 && (
              <motion.span
                key={cartItems.length}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold"
              >
                {cartItems.length}
              </motion.span>
            )}
          </motion.button>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        <AnimatePresence>
          {showCart ? (
            // Cart Page
            <motion.div
              key="cart"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setShowCart(false)}
                className="text-blue-600 hover:text-blue-800 font-semibold mb-4 flex items-center gap-2"
              >
                ← Back to Shopping
              </button>
              <Cart 
                cartItems={cartItems}
                onRemoveFromCart={handleRemoveFromCart}
              />
              
              {/* Cart Summary */}
              {cartItems.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 bg-white rounded-lg shadow-md p-6"
                >
                  <p className="text-gray-700 mb-2">
                    <span className="font-semibold">Items in cart:</span> {cartItems.length}
                  </p>
                  <p className="text-gray-700 mb-4">
                    <span className="font-semibold">Total value:</span> <span className="text-2xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    ✨ Free shipping on orders over $100!
                  </p>
                </motion.div>
              )}
            </motion.div>
          ) : (
            // Products Page
            <motion.div
              key="products"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Welcome Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                  Welcome to Our Store! 👋
                </h2>
                <p className="text-gray-600">
                  Explore our amazing collection of products
                </p>
              </motion.div>

              {/* Filter Bar */}
              <FilterBar
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                maxPrice={maxPrice}
                onMaxPriceChange={setMaxPrice}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />

              {/* Products Count */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-6"
              >
                <p className="text-gray-700 font-semibold text-lg">
                  📦 Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                </p>
              </motion.div>

              {/* Product Grid or Empty State */}
              {filteredProducts.length > 0 ? (
                <ProductList
                  products={filteredProducts}
                  onAddToCart={handleAddToCart}
                />
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-lg shadow-md p-12 text-center"
                >
                  <p className="text-5xl mb-4">😞</p>
                  <p className="text-xl text-gray-600 mb-4">
                    No products found
                  </p>
                  <p className="text-gray-500 mb-6">
                    Try adjusting your filters or search term
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                      setMaxPrice(500);
                    }}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Reset Filters
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gray-800 text-white py-8 mt-12"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 E-Commerce Store. All rights reserved. ❤️
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </motion.footer>
    </div>
  );
}