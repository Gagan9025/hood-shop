import React from 'react';
import { useShopContext } from '../context/ShopContext';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router';

const Products = () => {
  const { products, addToCart } = useShopContext();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4" style={{ background: '#0A1F44' }}>
      <div className="container mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">Our Furniture Collection</h1>
        
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-300">No products available yet. Please check back later!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div 
                key={product.id}
                className="rounded-xl overflow-hidden flex flex-col"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <div className="relative">
                  <div className="bg-gray-200 border-2 border-dashed rounded-t-xl w-full h-48" />
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="absolute bottom-4 right-4 bg-yellow-500 hover:bg-yellow-600 text-black p-2 rounded-full shadow-lg transition-all"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <Link to={`/product/${product.id}`} className="hover:underline">
                    <h3 className="text-xl font-semibold text-white mb-2">{product.name}</h3>
                  </Link>
                  <p className="text-yellow-500 font-bold text-lg mb-2">${product.price.toFixed(2)}</p>
                  <p className="text-gray-300 text-sm mb-4 flex-grow">{product.description}</p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-gray-400 text-sm">{product.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;