import { MapPin, ShoppingCart, User, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className='bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group'
    >
      <div className='relative h-48 overflow-hidden'>
        <img 
          src={product.image}
          alt={product.title}
          className='w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500'
        />
        <div className='absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-700 shadow-sm'>
          {product.category}
        </div>
      </div>

      <div className='p-5'>
        <div className='flex justify-between items-start mb-2'>
          <h3 className='font-bold text-lg text-gray-800 line-clamp-1'>{product.title}</h3>
          <span className='font-bold text-primary-600 text-lg'>₹{product.price}</span>
        </div>

        <p className='text-gray-500 text-sm mb-4 line-clamp-2 h-10'>{product.description}</p>

        <div className='space-y-2 mb-4'>
          <div className='flex items-center text-xs text-gray-500'>
            <MapPin className='w-3 h-3 mr-1 text-secondary-500' />
            {product.location}
          </div>
          <div className='flex items-center text-xs text-gray-500'>
            <User className='w-3 h-3 mr-1 text-secondary-500' />
            {product.farmer?.name || 'Unknown Farmer'}
          </div>
          <div className='flex items-center text-xs font-mono text-primary-500'>
            <CreditCard className='w-3 h-3 mr-1' />
            UPI: {product.upi}
          </div>
        </div>

        <Link to={`/products/${product._id}`} className='block w-full'>
          <button className='w-full bg-gray-50 hover:bg-primary-600 hover:text-white text-gray-800 font-medium py-2.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-primary-600 group-hover:text-white'>
            <ShoppingCart className='w-4 h-4' />
            View Details
          </button>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
