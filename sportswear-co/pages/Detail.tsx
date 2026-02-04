import React, { useState } from 'react';
import { ChevronRight, Star, ShoppingCart, ChevronDown } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Product, Review } from '../types';
import { MOCK_REVIEWS, PRODUCTS } from '../constants';
import productService from '../src/services/productService';
import reviewService from '../src/services/reviewService';
import wishlistService from '../src/services/wishlistService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Detail: React.FC = () => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { id } = useParams<{ id: string }>();
  // State for Product
  const [product, setProduct] = useState<Product | null>(null);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [mainImage, setMainImage] = useState('');



  // ... imports

  // Reviews State
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  // Fetch Product, Reviews and Wishlist when Product loads
  React.useEffect(() => {
    if (id) {
      // Fetch Product
      productService.getById(id)
        .then(data => setProduct(data))
        .catch(err => console.error("Failed to load product", err));

      // Fetch Reviews
      reviewService.getByProduct(id)
        .then(data => setReviews(data))
        .catch(err => console.error("Failed to load reviews", err));

      if (user) {
        wishlistService.getWishlist()
          .then(list => {
            setIsWishlisted(list.some(item => item.productId === id));
          })
          .catch(err => console.error("Failed to check wishlist", err));
      }
    }
  }, [id, user]);

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const toggleWishlist = async () => {
    if (!product || !user) {
      if (!user) alert("Please login to use wishlist");
      return;
    }

    try {
      if (isWishlisted) {
        await wishlistService.removeFromWishlist(product.id);
        setIsWishlisted(false);
      } else {
        await wishlistService.addToWishlist(product.id);
        setIsWishlisted(true);
      }
    } catch (error) {
      console.error("Failed to toggle wishlist", error);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;

    setIsSubmittingReview(true);
    try {
      const createdReview = await reviewService.create({
        productId: product.id,
        rating: newReview.rating,
        comment: newReview.comment
      });

      setReviews([createdReview, ...reviews]);
      setShowWriteReview(false);
      setNewReview({ rating: 5, comment: '' });
      alert('Review submitted successfully!');
    } catch (error: any) {
      console.error("Failed to submit review", error);
      alert('Failed to submit review. (Are you logged in?)');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart(product, selectedSize, product.colors[selectedColor]);
    alert('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 mb-8">
        <Link to="/" className="cursor-pointer hover:text-blue-600">Home</Link>
        <ChevronRight size={14} className="mx-2" />
        <Link to="/listing?gender=Men" className="cursor-pointer hover:text-blue-600">Men</Link>
        <ChevronRight size={14} className="mx-2" />
        <Link to="/listing" className="cursor-pointer hover:text-blue-600">{product.category}</Link>
        <ChevronRight size={14} className="mx-2" />
        <span className="font-medium text-gray-900 truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Product Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/5] md:aspect-square bg-gray-100 rounded-2xl overflow-hidden relative group">
            <button
              onClick={toggleWishlist}
              className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-sm hover:scale-110 transition-transform z-10"
            >
              <div className={`${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-400'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
              </div>
            </button>
            <img
              src={mainImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {/* Mocking multiple images by using the same one for now since DB matches */}
            {[product.image, product.image, product.image, product.image].map((img, i) => (
              <div
                key={i}
                onClick={() => setMainImage(img)}
                className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${mainImage === img && i === 0 ? 'border-blue-600 ring-2 ring-blue-100' : 'border-transparent hover:border-blue-400'}`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${i + 1}`}
                  className="w-full h-full object-cover hover:opacity-80"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              {product.badges && product.badges.map(badge => (
                <span key={badge} className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase rounded-sm">
                  {badge}
                </span>
              ))}
              {product.brand && (
                <span className="text-sm font-bold text-gray-500 tracking-wider uppercase">{product.brand}</span>
              )}
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i >= Math.floor(product.rating) ? "text-gray-300" : ""} />
                ))}
              </div>
              <span className="text-sm text-gray-500 underline cursor-pointer">{product.rating} ({product.reviews} reviews)</span>
            </div>
            <div className="text-3xl font-bold text-blue-600">
              ${product.price.toFixed(2)}
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Elevate your performance with the {product.name}. Designed for the modern athlete, featuring responsive cushioning and a breathable upper to keep you comfortable appropriately. Perfect for {product.category.toLowerCase()} and everyday wear.
          </p>

          <div className="space-y-6 mb-8">
            {/* Color Selector */}
            <div>
              <span className="block text-sm font-semibold text-gray-900 mb-3">
                Select Color
              </span>
              <div className="flex gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(idx)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${selectedColor === idx ? 'border-blue-600 ring-2 ring-blue-100' : 'border-transparent'}`}
                  >
                    <div className={`w-10 h-10 rounded-full border border-black/10 shadow-sm ${color}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-gray-900">Select Size (US)</span>
                <button className="text-blue-600 text-xs font-bold uppercase flex items-center gap-1 hover:underline">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 6H3" /><path d="M10 12H3" /><path d="M10 18H3" /><rect x="14" y="2" width="7" height="20" rx="2" /></svg>
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 rounded-lg font-medium text-sm transition-all ${selectedSize === size
                      ? 'bg-blue-600 text-white shadow-md transform scale-105'
                      : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] mb-6"
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>

          <div className="flex items-center justify-center gap-2 text-sm text-green-600 font-medium mb-8">
            <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
            Free shipping on orders over $100
          </div>

          {/* Features Accordion */}
          <div className="border-t border-gray-200 divide-y divide-gray-200">
            <div className="py-4">
              <button className="flex w-full items-center justify-between text-left font-semibold text-gray-900 group">
                Product Features
                <ChevronDown size={20} className="text-gray-400 group-hover:text-blue-600 transition-colors" />
              </button>
              <div className="pt-4 text-sm text-gray-600 space-y-2">
                <div className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" /> Responsive Cushioning</div>
                <div className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" /> Breathable Mesh Upper</div>
                <div className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" /> Durable Rubber Outsole</div>
                <div className="flex items-start gap-2"><div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" /> Lightweight Construction</div>
              </div>
            </div>

            <button className="flex w-full items-center justify-between py-4 text-left font-semibold text-gray-900 group">
              Materials & Care
              <ChevronDown size={20} className="text-gray-400 group-hover:text-blue-600 transition-colors" />
            </button>


            <div className="py-4">
              <button
                onClick={() => setReviewsOpen(!reviewsOpen)}
                className="flex w-full items-center justify-between text-left font-semibold text-gray-900 group"
              >
                Reviews ({reviews.length})
                <ChevronDown size={20} className={`text-gray-400 group-hover:text-blue-600 transition-transform duration-300 ${reviewsOpen ? 'rotate-180' : ''}`} />
              </button>

              {reviewsOpen && (
                <div className="pt-6 animate-fade-in">
                  {/* Rating Summary */}
                  <div className="flex items-center gap-8 mb-8 bg-gray-50 p-6 rounded-xl">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-gray-900 mb-1">{reviews.length > 0 ? averageRating : '0.0'}</div>
                      <div className="flex justify-center text-yellow-400 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < Math.round(Number(averageRating)) ? "currentColor" : "none"} className={i >= Math.round(Number(averageRating)) ? "text-gray-300" : ""} />
                        ))}
                      </div>
                      <div className="text-sm text-gray-500">{reviews.length} Reviews</div>
                    </div>

                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const count = reviews.filter(r => Math.round(r.rating) === star).length;
                        const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                        return (
                          <div key={star} className="flex items-center gap-3 text-sm">
                            <span className="w-3 font-medium text-gray-600">{star}</span>
                            <Star size={12} className="text-gray-400" />
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${percentage}%` }} />
                            </div>
                            <span className="w-6 text-right text-gray-500">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Write Review Button */}
                  {!showWriteReview ? (
                    <button
                      onClick={() => setShowWriteReview(true)}
                      className="w-full py-3 border-2 border-gray-200 rounded-lg font-semibold text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors mb-8"
                    >
                      Write a Review
                    </button>
                  ) : (
                    <form onSubmit={handleSubmitReview} className="bg-white border border-gray-200 rounded-xl p-6 mb-8 animate-fade-in">
                      <h3 className="font-bold text-lg mb-4">Write a Review</h3>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                              className="focus:outline-none"
                            >
                              <Star size={24} fill={star <= newReview.rating ? "#FACC15" : "none"} className={star <= newReview.rating ? "text-yellow-400" : "text-gray-300"} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Review</label>
                        <textarea
                          required
                          rows={4}
                          value={newReview.comment}
                          onChange={e => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Tell us what you think..."
                        />
                      </div>
                      <div className="flex gap-3 justify-end">
                        <button
                          type="button"
                          onClick={() => setShowWriteReview(false)}
                          className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
                        >
                          Submit Review
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Review List */}
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500 text-xs">
                              {review.userName.charAt(0)}
                            </div>
                            <span className="font-bold text-gray-900">{review.userName}</span>
                          </div>
                          <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex text-yellow-400 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-300" : ""} />
                          ))}
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-3">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;