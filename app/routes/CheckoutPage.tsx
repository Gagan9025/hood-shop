import React from 'react';
import { CreditCard, MapPin, User, Mail, Phone } from 'lucide-react';
import { useProductContext } from '../context/ProductContext';
import { Link, useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CheckoutPage: React.FC = () => {
  const { state, dispatch } = useProductContext();
  const navigate = useNavigate();

  const cartTotal = state.cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would process the order here
    alert('Order placed successfully! Thank you for your purchase.');
    dispatch({ type: 'CLEAR_CART' });
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0A1F44' }}>
      <Navbar />
      <main className="pt-24 pb-16 px-4 flex-grow">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handlePlaceOrder}>
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                    <User className="mr-3" size={24} /> Billing Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="John"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Last Name</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="Doe"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Phone</label>
                      <input
                        type="tel"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="(123) 456-7890"
                        required
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-gray-300 mb-2">Address</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="123 Main St"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">City</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="New York"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">ZIP Code</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="10001"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                    <CreditCard className="mr-3" size={24} /> Payment Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-gray-300 mb-2">Card Number</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="1234 5678 9012 3456"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">Expiration Date</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="MM/YY"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 mb-2">CVV</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Place Order
                </button>
              </form>
            </div>
            
            <div>
              <div 
                className="p-6 rounded-xl sticky top-24"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {state.cart.map((item) => (
                    <div key={item.product.id} className="flex justify-between items-center pb-4 border-b border-gray-700">
                      <div>
                        <h3 className="text-white font-medium">{item.product.name}</h3>
                        <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-white">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Subtotal</span>
                    <span className="text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Shipping</span>
                    <span className="text-white">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Tax</span>
                    <span className="text-white">${(cartTotal * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-700 pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-white">Total</span>
                      <span className="text-lg font-semibold text-white">
                        ${(cartTotal + cartTotal * 0.08).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CheckoutPage;