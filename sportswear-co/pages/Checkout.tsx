import React, { useState, useEffect } from 'react';
import { Lock, CreditCard, Banknote, QrCode, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Link, useNavigate } from 'react-router-dom';
import orderService, { CreateOrderRequest, PaymentMethod } from '../src/services/orderService';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { showToast } = useToast();

  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  // 'sepay' or 'cash'
  const [paymentMethod, setPaymentMethod] = useState<'sepay' | 'cash'>('sepay');
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    phone: ''
  });

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/');
    }
  }, [cartItems, navigate]);

  const subtotal = getCartTotal();
  const shipping = deliveryMethod === 'standard' ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = async () => {
    // Validation
    const { email, firstName, lastName, address, city, phone } = formData;
    const newErrors: Record<string, boolean> = {};
    if (!email) newErrors.email = true;
    if (!firstName) newErrors.firstName = true;
    if (!lastName) newErrors.lastName = true;
    if (!address) newErrors.address = true;
    if (!city) newErrors.city = true;
    if (!phone) newErrors.phone = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fill in all required fields to proceed.', 'error');
      return;
    }

    try {
      setIsProcessing(true);

      const request: CreateOrderRequest = {
        shippingAddress: `${formData.address}, ${formData.city}`,
        phoneNumber: formData.phone,
        items: cartItems.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          size: item.size || 'M',
          color: item.color || 'Default'
        })),
        paymentMethod: paymentMethod === 'sepay' ? PaymentMethod.SePay : PaymentMethod.Cash
      };

      console.log('Sending order request:', request);

      const response = await orderService.createOrder(request);

      // If SePay payment, submit form with fields and signature
      if (response.checkoutUrl && response.formFields) {
        // Create and auto-submit form to SePay
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = response.checkoutUrl;

        // Add all form fields including signature
        Object.entries(response.formFields).forEach(([key, value]) => {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = value;
          form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
        return;
      }

      // For cash payment, show success and redirect to profile
      showToast('Order placed successfully! Thank you.', 'success');
      clearCart();
      navigate('/profile'); // Redirect to profile to see order
    } catch (error: any) {
      console.error('Checkout error:', error);
      let errorMessage = error.response?.data?.message || 'Failed to place order.';

      // Handle Validation Errors (ProblemDetails format)
      if (error.response?.data?.errors) {
        const validationErrors = Object.entries(error.response.data.errors)
          .map(([field, msgs]) => `${field}: ${(msgs as string[]).join(', ')}`)
          .join('\n');
        errorMessage = `Validation Failed:\n${validationErrors}`;
      } else if (error.response?.data?.title) {
        errorMessage = error.response.data.title;
      }

      const status = error.response?.status;
      if (status === 401) {
        showToast('Session expired. Please login again.', 'error');
      } else {
        showToast(errorMessage, 'error');
        // Force alert for 400 errors to ensure visibility
        if (status === 400) {
          alert(errorMessage);
        }
      }
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/cart" className="text-gray-500 hover:text-blue-600 transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Column - Forms */}
          <div className="lg:col-span-7 space-y-8">

            {/* Contact Information */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="alex.runner@example.com"
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">Email is required</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">Phone number is required</p>}
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Alex"
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow ${errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">Required</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Doe"
                    className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow ${errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">Required</p>}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Sprint Lane"
                  className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow ${errors.address ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">Address is required</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="New York"
                  className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow ${errors.city ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                />
                {errors.city && <p className="text-red-500 text-xs mt-1">City is required</p>}
              </div>
            </div>

            {/* Delivery Method */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Delivery Method</h2>
              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${deliveryMethod === 'standard' ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600' : 'border-gray-200 hover:border-blue-300'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'standard'}
                      onChange={() => setDeliveryMethod('standard')}
                      className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-600"
                    />
                    <div>
                      <span className="block font-bold text-gray-900">Standard Delivery</span>
                      <span className="block text-sm text-gray-500">5-7 business days</span>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900">Free</span>
                </label>

                <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${deliveryMethod === 'express' ? 'border-blue-600 bg-blue-50/50 ring-1 ring-blue-600' : 'border-gray-200 hover:border-blue-300'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === 'express'}
                      onChange={() => setDeliveryMethod('express')}
                      className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-600"
                    />
                    <div>
                      <span className="block font-bold text-gray-900">Express Shipping</span>
                      <span className="block text-sm text-gray-500">1-2 business days</span>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900">$15.00</span>
                </label>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <button
                  onClick={() => setPaymentMethod('sepay')}
                  className={`py-4 border rounded-xl font-bold flex flex-col items-center justify-center gap-2 transition-all h-28 ${paymentMethod === 'sepay' ? 'border-blue-600 text-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  <QrCode size={32} />
                  <span>Sepay / QR Code</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`py-4 border rounded-xl font-bold flex flex-col items-center justify-center gap-2 transition-all h-28 ${paymentMethod === 'cash' ? 'border-blue-600 text-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  <Banknote size={32} />
                  <span>Cash on Delivery</span>
                </button>
              </div>

              {/* Payment Details */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 animate-fade-in">
                {paymentMethod === 'sepay' ? (
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                      <QrCode size={32} />
                    </div>
                    <h3 className="font-bold text-gray-900">SePay Payment</h3>
                    <p className="text-sm text-gray-500 max-w-xs mx-auto">
                      You will be redirected to SePay's secure payment page to complete your transaction.
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Total amount: <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
                    </p>
                  </div>
                ) : (
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Banknote size={32} />
                    </div>
                    <h3 className="font-bold text-gray-900">Cash on Delivery</h3>
                    <p className="text-sm text-gray-500 max-w-xs mx-auto">
                      Please have the exact amount of <span className="font-bold text-gray-900">${total.toFixed(2)}</span> ready upon delivery.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 text-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
            </button>

            <div className="flex justify-center items-center gap-2 text-xs text-gray-400">
              <Lock size={12} />
              <span>SECURE CHECKOUT</span>
            </div>

          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-1 -right-1 bg-gray-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-sm text-gray-900 line-clamp-2">{item.product.name}</h4>
                        <span className="font-bold text-sm text-gray-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Size: {item.size}</p>
                      <p className="text-xs text-gray-500">Color: {item.color}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className={`font-bold ${deliveryMethod === 'standard' ? 'text-green-600' : 'text-gray-900'}`}>
                    {deliveryMethod === 'standard' ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Estimated Tax</span>
                  <span className="font-bold text-gray-900">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-end pt-6 mt-6 border-t border-gray-100">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-blue-600">${total.toFixed(2)}</span>
                  <span className="block text-xs text-gray-400">USD</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;