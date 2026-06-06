import { motion } from 'framer-motion';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col"
    >
      {/* Product Image Container */}
      <div className="relative overflow-hidden bg-gray-100 h-48">
        <motion.img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300?text=Product+Image';
          }}
        />
      </div>
      
      {/* Product Info */}
      <div className="p-3 sm:p-4 flex flex-col flex-grow">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
          {product.category}
        </p>
        
        <p className="text-gray-600 text-xs sm:text-sm mt-2 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        {/* Price and Button */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <motion.span 
            className="text-xl sm:text-2xl font-bold text-blue-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            ${product.price}
          </motion.span>
          
          <motion.button
            onClick={() => {
              onAddToCart(product);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base font-medium whitespace-nowrap"
          >
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}