import React from 'react';
import ProductCard from './ProductCard';
import { useShopContext } from '../context/ShopContext';

const FeaturedProducts: React.FC = () => {
  const { products } = useShopContext();

  // For demo purposes, show all products as featured
  // In a real app, you might want to filter for featured products only
  const featuredProducts = products.slice(0, 4); // Show first 4 products

  return (
    <section className="py-20 px-4" style={{ background: '#0A1F44' }}>
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Featured <span className="text-yellow-500">Products</span>
        </h2>
        
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-300">No products available yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;