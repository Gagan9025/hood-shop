import { Link } from 'react-router';

export function meta() {
  return [
    { title: "Royal Furniture - Luxury Home Furnishings" },
    { name: "description", content: "Discover elegant and comfortable furniture for your royal living spaces." },
  ];
}

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background with dark overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Dark overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(10, 31, 68, 0.85), rgba(10, 31, 68, 0.9))'
          }}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Luxury Furniture & Interior Solutions
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Discover our premium collection of handcrafted furniture designed to elevate your living space
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/products" 
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-lg"
            >
              Shop Now
            </Link>
            <Link 
              to="/contact" 
              className="px-8 py-4 text-white font-semibold rounded-lg border-2 border-white hover:bg-white hover:bg-opacity-10 transition-colors backdrop-blur-sm"
              style={{
                background: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
