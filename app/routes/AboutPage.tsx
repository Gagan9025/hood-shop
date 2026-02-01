import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0A1F44' }}>
      <Navbar />
      <main className="pt-24 pb-16 px-4 flex-grow">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold text-white mb-8">About Royal Furniture</h1>
          
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Our Story</h2>
              <p className="mb-4">
                Founded in 2026, Royal Furniture has been dedicated to crafting exquisite furniture pieces that combine timeless elegance with contemporary comfort. Our journey began with a simple vision: to transform ordinary living spaces into extraordinary sanctuaries.
              </p>
              <p>
                Over the years, we've perfected our craft by selecting only the finest materials and employing skilled artisans who share our passion for excellence. Each piece in our collection tells a story of meticulous attention to detail and unwavering commitment to quality.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Our Craftsmanship</h2>
              <p className="mb-4">
                At Royal Furniture, we believe that exceptional furniture is born from exceptional craftsmanship. Our artisans spend hundreds of hours perfecting each piece, ensuring that every joint is secure, every finish is flawless, and every detail reflects our commitment to excellence.
              </p>
              <p>
                We source sustainable materials from responsible suppliers, ensuring that our furniture not only beautifies your space but also respects our planet. From hand-selected hardwoods to premium fabrics, every material undergoes rigorous quality testing.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">Our Promise</h2>
              <p>
                We stand behind every piece we create. Our 10-year warranty reflects our confidence in the durability and quality of our furniture. Additionally, our customer service team is always ready to assist you with any questions or concerns, ensuring your Royal Furniture experience is truly exceptional.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;