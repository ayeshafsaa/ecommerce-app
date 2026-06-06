import { motion } from 'framer-motion';

export default function FilterBar({ 
  selectedCategory, 
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  searchTerm,
  onSearchChange
}) {
  const categories = ['All', 'Electronics', 'Clothing', 'Books', 'Home'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-8"
    >
      <h3 className="text-lg font-bold text-gray-800 mb-4 sm:mb-6">
        🔍 Filter Products
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Search Products
          </label>
          <motion.input
            type="text"
            placeholder="Type product name..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            whileFocus={{ scale: 1.02 }}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category
          </label>
          <motion.select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            whileFocus={{ scale: 1.02 }}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </motion.select>
        </motion.div>

        {/* Price Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Max Price: <motion.span 
              key={maxPrice}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-blue-600 font-bold"
            >
              ${maxPrice}
            </motion.span>
          </label>
          <motion.input
            type="range"
            min="0"
            max="500"
            step="10"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            whileFocus={{ scale: 1.02 }}
            className="w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>$0</span>
            <span>$500</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}