import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft, Lock } from 'lucide-react';
import { PRODUCTS } from '../constants';

import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const shipping = 0; // Free shipping logic can be improved later
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your bag is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any items yet.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Start Shopping <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Your Bag <span className="text-gray-400 font-medium">({cartItems.length} items)</span></h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items List */}
        <div className="flex-1 space-y-6">
          {cartItems.map((item, index) => (
            <div key={index} className="flex flex-col sm:flex-row p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 mb-4 sm:mb-0">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 sm:ml-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-900">{item.product.name}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-lg text-gray-900">${item.product.price.toFixed(2)}</span>
                      {item.product.originalPrice && (
                        <>
                          <span className="text-sm text-gray-400 line-through">${item.product.originalPrice.toFixed(2)}</span>
                          <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                            -{Math.round(((item.product.originalPrice - item.product.price) / item.product.originalPrice) * 100)}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{item.product.category}</p>

                  <div className="flex gap-4 mt-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                      Size: {item.size}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                      Color: {item.color}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-50 rounded-l-lg transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-4 font-semibold text-gray-900 text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-50 rounded-r-lg transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                    <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link
            to="/"
            className="flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all mt-6"
          >
            <ArrowLeft size={20} /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg shadow-gray-200/50 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping estimate</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button className="px-4 py-2 bg-white border border-gray-200 text-gray-900 font-medium text-sm rounded-lg hover:bg-gray-50">
                  Apply
                </button>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-gray-900">Order Total</span>
                <span className="text-3xl font-extrabold text-gray-900">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              Proceed to Checkout <ArrowRight size={20} />
            </button>

            <div className="mt-6 flex justify-center gap-2 opacity-50">
              {/* Simple Payment Icons */}
              <div className="h-6 w-10 bg-gray-200 rounded"></div>
              <div className="h-6 w-10 bg-gray-200 rounded"></div>
              <div className="h-6 w-10 bg-gray-200 rounded"></div>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
              <Lock size={12} /> Secure encrypted checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;