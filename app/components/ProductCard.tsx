import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { useShopContext } from '../context/ShopContext';

import type { Product } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useShopContext();
  
  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <div 
      className="rounded-xl overflow-hidden flex flex-col h-full"
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="relative">
        <div className="bg-gray-200 border-2 border-dashed rounded-t-xl w-full h-48" />
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 bg-yellow-500 hover:bg-yellow-600 text-black p-2 rounded-full shadow-lg transition-all"
        >
          <ShoppingCart size={20} />
        </button>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-white">{product.name}</h3>
          <span className="text-yellow-500 font-bold">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-gray-300 text-sm mb-4 flex-grow">{product.description}</p>
        <div className="flex justify-between items-center mt-auto">
          <div className="flex items-center">
            <Star className="text-yellow-500 mr-1" size={16} fill="currentColor" />
            <span className="text-gray-400 text-sm">4.8</span>
          </div>
          <span className="text-gray-400 text-sm">{product.category}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;