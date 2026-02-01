import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ShoppingCart, Star, ArrowLeft } from 'lucide-react';
import { useShopContext } from '../context/ShopContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useShopContext();
  
  const product = products.find((p) => p.id === id);
  
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center py-16 px-4"
        style={{ background: '#0A1F44' }}
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Product Not Found</h2>
          <button 
            onClick={() => navigate('/')}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-6 rounded-lg transition-colors flex items-center"
          >
            <ArrowLeft className="mr-2" size={18} /> Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: '#0A1F44' }}
    >
      <div className="container mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-300 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="mr-2" size={18} /> Back to Products
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div 
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
          </div>
          
          <div>
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold text-white">{product.name}</h1>
              <span className="text-2xl font-bold text-yellow-500">${product.price.toFixed(2)}</span>
            </div>
            
            <div className="flex items-center mb-6">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <span className="ml-2 text-gray-300">(4.8/5)</span>
            </div>
            
            <p className="text-gray-300 mb-8">{product.description}</p>
            
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-white mb-2">Category</h3>
              <span className="inline-block bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>
            </div>
            
            <div className="flex items-center mb-8">
              <h3 className="text-lg font-semibold text-white mr-4">Quantity:</h3>
              <div className="flex items-center border border-gray-600 rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-white hover:bg-gray-700 transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 text-white">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-white hover:bg-gray-700 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleAddToCart}
                className="flex items-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                <ShoppingCart className="mr-2" size={20} /> Add to Cart
              </button>
              
              <button className="flex items-center border-2 border-white text-white hover:bg-white hover:text-[#0A1F44] font-semibold py-3 px-8 rounded-lg transition-colors">
                Buy Now
              </button>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Product Details</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Premium quality materials</li>
                <li>• Handcrafted with attention to detail</li>
                <li>• Dimensions: {product.name.includes('Sofa') ? '80" W x 32" D x 32" H' : '30" W x 30" D x 30" H'}</li>
                <li>• Weight capacity: Up to 500 lbs</li>
                <li>• Assembly required: No</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;