import React from 'react';
import { useShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProductsPage: React.FC = () => {
  const { products } = useShopContext();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0A1F44' }}>
      <Navbar />
      <main className="pt-24 pb-16 px-4 flex-grow">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">Our Furniture Collection</h1>
          
          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-300">No products available yet. Please check back later!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;