import { useState, useEffect, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import * as api from '../services/api';
import { Plus, Trash2, MapPin, Package, CreditCard } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: '',
    quantity: '',
    upi: '',
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80',
    location: user?.location || '',
  });

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { data } = await api.fetchProducts();
        if (user.role === 'farmer') {
            const myProducts = data.filter(p => p.farmer._id === user._id || p.farmer === user._id);
            setProducts(myProducts);
        } else {
            setProducts([]);
        }
      } catch (error) {
        console.error(error);
      }
    };
    if (user) loadProducts();
  }, [user]);

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      await api.deleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.createProduct(newProduct);
      setProducts([...products, { ...data, farmer: user }]);
      setShowAddForm(false);
      setNewProduct({ ...newProduct, title: '', description: '', price: '', upi: '' });
    } catch (error) {
      alert('Failed to add product');
    }
  };

  if (user.role !== 'farmer') {
    return (
        <div className='pt-24 px-8 max-w-7xl mx-auto'>
             <h1 className='text-3xl font-bold mb-6'>My Dashboard</h1>
             <div className='bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center'>
                 <h2 className='text-xl text-gray-600'>Welcome, Buyer!</h2>
                 <p className='mt-2 text-gray-500'>Order history feature coming soon.</p>
             </div>
        </div>
    )
  }

  return (
    <div className='pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen'>
      <div className='flex justify-between items-center mb-8'>
        <div>
            <h1 className='text-3xl font-bold text-gray-900'>Farmer Dashboard</h1>
            <p className='text-gray-500 mt-1'>Manage your inventory and listings</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className='bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm'       
        >
          <Plus className='w-5 h-5' /> Add Product
        </button>
      </div>

      {showAddForm && (
        <div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-100 mb-8 animate-fade-in-down'>
          <h2 className='text-xl font-bold mb-4'>Add New Product</h2>
          <form onSubmit={handleAddProduct} className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className='col-span-2 md:col-span-1'>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Product Title</label>
                <input type='text' placeholder='e.g. Organic Tomatoes' className='w-full p-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500' value={newProduct.title} onChange={(e) => setNewProduct({...newProduct, title: e.target.value})} required />
            </div>
             <div className='col-span-2 md:col-span-1'>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Category</label>
                <select className='w-full p-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500' value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}>
                    <option>Vegetables</option>
                    <option>Fruits</option>
                    <option>Grains</option>
                    <option>Dairy</option>
                </select>
            </div>
            <div className='col-span-2'>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Description</label>
                <textarea placeholder='Describe your product...' className='w-full p-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500' value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} required />
            </div>
            <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Price (₹)</label>
                <input type='number' placeholder='0.00' className='w-full p-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500' value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} required />
            </div>
            <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Quantity (e.g. 50 kg)</label>
                <input type='text' placeholder='50 kg' className='w-full p-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500' value={newProduct.quantity} onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})} required />
            </div>
            <div className='col-span-2 md:col-span-1'>
                <label className='block text-sm font-medium text-gray-700 mb-1'>UPI ID for Payment</label>
                <input type='text' placeholder='farmer@upi' className='w-full p-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500' value={newProduct.upi} onChange={(e) => setNewProduct({...newProduct, upi: e.target.value})} required />
            </div>
            <div className='col-span-2 md:col-span-1'>
                 <label className='block text-sm font-medium text-gray-700 mb-1'>Image URL</label>
                 <input type='text' className='w-full p-2 border rounded-lg focus:ring-primary-500 focus:border-primary-500' value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} />
            </div>
            <div className='col-span-2 flex justify-end gap-3'>
                <button type='button' onClick={() => setShowAddForm(false)} className='px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg'>Cancel</button>
                <button type='submit' className='px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700'>Save Product</button>
            </div>
          </form>
        </div>
      )}

      {/* Product List */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {products.map((product) => (
          <div key={product._id} className='bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
             <div className='h-48 overflow-hidden relative'>
                 <img src={product.image} alt={product.title} className='w-full h-full object-cover' />
                 <div className='absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold text-gray-700'>{product.category}</div>     
             </div>
             <div className='p-5'>
                 <h3 className='font-bold text-lg text-gray-900'>{product.title}</h3>
                 <p className='text-gray-500 text-sm mt-1 line-clamp-2'>{product.description}</p>
                 <div className='mt-4 flex items-center justify-between'>
                     <span className='text-primary-600 font-bold text-xl'>₹{product.price}</span>
                     <span className='text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md'>{product.quantity}</span>
                 </div>
                 <div className='mt-2 text-xs font-mono text-gray-400 flex items-center gap-1'>
                     <CreditCard className='w-3 h-3' /> {product.upi}
                 </div>
                 <div className='mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500'>
                     <span className='flex items-center gap-1'><MapPin className='w-3 h-3' /> {product.location}</span>
                     <button onClick={() => handleDelete(product._id)} className='text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors'>
                         <Trash2 className='w-5 h-5' />
                     </button>
                 </div>
             </div>
          </div>
        ))}
      </div>
        {products.length === 0 && !showAddForm && (
            <div className='text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-300'>
                <Package className='w-16 h-16 text-gray-300 mx-auto mb-4' />
                <h3 className='text-xl font-medium text-gray-900'>No products listed yet</h3>
                <p className='text-gray-500 mt-2'>Start adding your farm produce to the marketplace.</p>
            </div>
        )}
    </div>
  );
};

export default Dashboard;
