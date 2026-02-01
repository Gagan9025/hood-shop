import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

const HeroSection: React.FC = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center pt-16 pb-20 px-4"
      style={{
        background: '#0A1F44',
      }}
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-12 md:mb-0 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Elegant <span className="text-yellow-500">Furniture</span> for Your Royal Space
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-lg mx-auto md:mx-0">
            Discover our premium collection of handcrafted furniture designed to bring luxury and comfort to your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link 
              to="/products" 
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-8 rounded-lg transition-colors duration-300 flex items-center justify-center"
            >
              Shop Collection
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link 
              to="/about" 
              className="border-2 border-white text-white hover:bg-white hover:text-[#0A1F44] font-semibold py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div 
            className="w-full max-w-md h-96 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-64 h-64 mx-auto" />
                <p className="mt-4 text-white">Luxury Sofa Collection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;