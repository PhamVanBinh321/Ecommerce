
import React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../constants';
import productService from '../src/services/productService';
import { useWishlist } from '../src/hooks/useWishlist';

const Home = () => {
  const [products, setProducts] = React.useState<any[]>([]);
  const { isInWishlist, toggleWishlist } = useWishlist();

  React.useEffect(() => {
    // Fetch limited products for "New Arrivals"
    // In real app maybe pass limit or sort param
    productService.getAll().then(data => {
      setProducts(data.items.slice(0, 4));
    });
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl space-y-6">
              <span className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                New Drops
              </span>
              <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
                Step Into <br /> Greatness
              </h1>
              <p className="text-lg text-gray-200 max-w-md">
                Discover the latest in performance technology and street style. Elevate your game with our premium footwear collection.
              </p>
              <div className="flex gap-4 pt-4">
                <Link
                  to="/listing"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center gap-2"
                >
                  Shop Now <ArrowRight size={18} />
                </Link>
                <Link
                  to="/listing"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-3 rounded-lg font-semibold transition-all"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Popular Categories</h2>
            <Link
              to="/listing"
              className="text-blue-600 font-medium text-sm flex items-center hover:underline"
            >
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to="/listing"
                className="group relative h-96 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                  <div className="h-1 w-12 bg-blue-600 rounded transition-all group-hover:w-full" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Club */}
      <section className="bg-[#0f172a] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold mb-4">Join the Elite Club</h2>
              <p className="text-gray-400">
                Get exclusive access to limited drops, training plans, and 15% off your first order.
              </p>
            </div>
            <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border border-white/20 text-white px-5 py-3 rounded-lg w-full sm:w-80 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder-gray-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors whitespace-nowrap">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">New Arrivals</h2>
            <div className="flex gap-2">
              <button className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600">
                <ChevronLeft size={20} />
              </button>
              <button className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-600">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={isInWishlist(product.id)}
                onToggleWishlist={(e) => {
                  e.preventDefault(); // Prevent link navigation
                  toggleWishlist(product.id);
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;