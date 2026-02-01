import React from 'react';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useShopContext } from '../context/ShopContext';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, clearCart } = useShopContext();
  const navigate = useNavigate();

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, newQuantity);
    }
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: '#0A1F44' }}
    >
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8 flex items-center">
          <ShoppingCart className="mr-3" size={32} /> Your Cart
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart size={64} className="mx-auto text-gray-500 mb-6" />
            <h2 className="text-2xl font-semibold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-300 mb-8">Looks like you haven't added anything to your cart yet</p>
            <Link 
              to="/products" 
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-4 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-white">
                  Items ({cart.reduce((total, item) => total + item.quantity, 0)})
                </h2>
                <button 
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-400 text-sm"
                >
                  Clear Cart
                </button>
              </div>

              <div className="space-y-6">
                {cart.map((item) => (
                  <div 
                    key={item.product.id}
                    className="flex items-center p-6 rounded-xl"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-24 h-24" />
                    
                    <div className="ml-6 flex-grow">
                      <div className="flex justify-between">
                        <h3 className="text-lg font-semibold text-white">{item.product.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <X size={20} />
                        </button>
                      </div>
                      <p className="text-gray-300 text-sm mb-2">{item.product.category}</p>
                      <p className="text-yellow-500 font-bold">${item.product.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="flex items-center">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-l border border-gray-600 text-white hover:bg-gray-700"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 h-8 flex items-center justify-center border-t border-b border-gray-600 text-white">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-r border border-gray-600 text-white hover:bg-gray-700"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <div className="ml-6 text-right">
                      <p className="text-white font-semibold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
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
                
                <div className="space-y-4 mb-6">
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
                  <div className="border-t border-gray-700 pt-4 mt-4">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-white">Total</span>
                      <span className="text-lg font-semibold text-white">
                        ${(cartTotal + cartTotal * 0.08).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-6 rounded-lg transition-colors mb-4"
                >
                  Proceed to Checkout
                </button>
                
                <button 
                  onClick={() => navigate('/products')}
                  className="w-full border border-gray-600 text-white hover:bg-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;