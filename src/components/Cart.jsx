import { motion, AnimatePresence } from 'framer-motion';

export default function Cart({ cartItems, onRemoveFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  const itemCount = cartItems.length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-md p-4 sm:p-6"
    >
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">
        🛒 Shopping Cart ({itemCount})
      </h2>

      {cartItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <p className="text-5xl mb-4">🛍️</p>
          <p className="text-gray-600 text-lg">Your cart is empty</p>
          <p className="text-gray-500 text-sm mt-2">
            Add some products to get started!
          </p>
        </motion.div>
      ) : (
        <>
          {/* Cart Items */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3 sm:space-y-4 mb-6"
          >
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  exit="exit"
                  className="flex justify-between items-center border-b pb-3 sm:pb-4"
                >
                  <div className="flex-grow">
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  
                  <motion.button
                    onClick={() => onRemoveFromCart(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-red-600 text-white px-2 sm:px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors whitespace-nowrap ml-2"
                  >
                    Remove
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Total */}
          <div className="border-t pt-4 sm:pt-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-base sm:text-lg font-bold text-gray-800">
                Subtotal:
              </span>
              <motion.span 
                key={total}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-2xl sm:text-3xl font-bold text-blue-600"
              >
                ${total.toFixed(2)}
              </motion.span>
            </div>

            {/* Free Shipping Info */}
            {total > 0 && total < 100 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-sm text-blue-700"
              >
                ✨ Add ${(100 - total).toFixed(2)} more for free shipping!
              </motion.div>
            )}

            {total >= 100 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 text-sm text-green-700"
              >
                ✅ You qualify for free shipping!
              </motion.div>
            )}

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors text-base sm:text-lg"
            >
              Proceed to Checkout
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  );
}