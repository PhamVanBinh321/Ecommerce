import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted?: boolean;
  onToggleWishlist?: (e: React.MouseEvent) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isWishlisted, onToggleWishlist }) => {
  return (
    <Link to={`/product/${product.id}`} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-gray-100 mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-in-out"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badges?.map((badge, index) => (
            <span
              key={index}
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm ${badge === 'Best Seller' ? 'bg-white text-gray-900' :
                badge === 'New' ? 'bg-blue-600 text-white' :
                  'bg-red-500 text-white'
                }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={onToggleWishlist}
          className={`absolute top-2 right-2 p-2 rounded-full shadow-sm transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 ${isWishlisted ? 'bg-white text-red-500 hover:bg-red-50' : 'bg-white/80 hover:bg-white text-gray-900'
            }`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="space-y-1">
        <p className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</p>
        <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="text-[10px] font-bold text-red-600 bg-red-100 px-1.5 py-0.5 rounded-sm">
                  -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              </>
            )}
          </div>
          <div className="flex gap-1">
            {product.colors.slice(0, 3).map((color, idx) => (
              <div key={idx} className={`w-3 h-3 rounded-full border border-gray-200 ${color}`} />
            ))}
            {product.colors.length > 3 && (
              <span className="text-xs text-gray-400">+</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;