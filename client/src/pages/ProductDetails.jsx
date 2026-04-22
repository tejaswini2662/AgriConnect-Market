import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as api from '../services/api';
import { ArrowLeft, User, MapPin, MessageCircle, Truck, CreditCard, Copy } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const { data } = await api.fetchProductById(id);
        setProduct(data);
      } catch (error) {
        console.error(error);
      }
    };
    loadProduct();
  }, [id]);

  const copyUpi = () => {
    navigator.clipboard.writeText(product.upi);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!product) return <div className='min-h-screen flex items-center justify-center'>Loading...</div>;

  return (
    <div className='pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen'>
      <Link to='/marketplace' className='inline-flex items-center text-gray-500 hover:text-primary-600 mb-8 transition-colors'>
        <ArrowLeft className='w-5 h-5 mr-2' /> Back to Marketplace
      </Link>

      <div className='bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden grid grid-cols-1 md:grid-cols-2'>
        <div className='h-96 md:h-full relative'>
             <img src={product.image} alt={product.title} className='absolute inset-0 w-full h-full object-cover' />
             <div className='absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full font-bold text-gray-800 shadow-md'>
                 {product.category}
             </div>
        </div>

        <div className='p-8 md:p-12 flex flex-col justify-center'>
            <h1 className='text-4xl font-extrabold text-gray-900 mb-4'>{product.title}</h1>
            <div className='flex items-center text-primary-600 text-3xl font-bold mb-6'>
                ₹{product.price} <span className='text-sm text-gray-500 font-normal ml-2'>/ {product.quantity}</span>
            </div>

            <p className='text-gray-600 text-lg leading-relaxed mb-8 border-b border-gray-100 pb-8'>
                {product.description}
            </p>

            <div className='grid grid-cols-2 gap-6 mb-8'>
                <div className='flex items-center space-x-3'>
                    <div className='bg-primary-50 p-3 rounded-full'>
                        <User className='w-6 h-6 text-primary-600' />
                    </div>
                    <div>
                        <p className='text-xs text-gray-500 uppercase tracking-wide font-semibold'>Farmer</p>
                        <p className='font-medium text-gray-900'>{product.farmer?.name}</p>
                    </div>
                </div>
                <div className='flex items-center space-x-3'>
                    <div className='bg-primary-50 p-3 rounded-full'>
                        <MapPin className='w-6 h-6 text-primary-600' />
                    </div>
                    <div>
                        <p className='text-xs text-gray-500 uppercase tracking-wide font-semibold'>Location</p>
                        <p className='font-medium text-gray-900'>{product.location}</p>
                    </div>
                </div>
            </div>

            {/* Payment Section */}
            <div className='bg-emerald-50 rounded-2xl p-6 mb-8 border border-emerald-100'>
                <label className='block text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2'>Pay to Farmer via UPI</label>
                <div className='flex items-center justify-between bg-white p-3 rounded-xl border border-emerald-200'>
                    <p className='text-lg font-mono font-bold text-gray-800'>{product.upi}</p>
                    <button 
                        onClick={copyUpi}
                        className='flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-bold text-sm'
                    >
                        {copied ? 'Copied!' : <><Copy className='w-4 h-4' /> Copy</>}
                    </button>
                </div>
                <p className='text-xs text-emerald-600 mt-2'>Please pay the amount above and then contact the farmer to confirm delivery.</p>
            </div>

            <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${product.farmer?.email}&su=${encodeURIComponent(`Order Confirmation: ${product.title}`)}&body=${encodeURIComponent(`Hi, I have paid ₹${product.price} via UPI to ${product.upi} for the ${product.title}. Please confirm receipt.`)}`}
                target='_blank'
                rel='noopener noreferrer'
                className='w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1'
            >
                <MessageCircle className='w-6 h-6' />
                Contact Farmer to Confirm Order
            </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
