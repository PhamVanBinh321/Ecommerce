import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronRight, SlidersHorizontal, ChevronLeft } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product, Wishlist } from '../types';
import { PRODUCTS } from '../constants';
import productService from '../src/services/productService';
import wishlistService from '../src/services/wishlistService';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../src/hooks/useWishlist';

interface ListingProps {
}

const Listing: React.FC<ListingProps> = () => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const initialGender = searchParams.get('gender');
  const initialSale = searchParams.get('sale') === 'true';
  const initialSearch = searchParams.get('search'); // Get search param

  const { isInWishlist, toggleWishlist } = useWishlist();

  // State for Filters
  const [products, setProducts] = useState<Product[]>([]);
  // const [wishlist, setWishlist] = useState<Wishlist[]>([]); // Removed local state
  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<string[]>(initialGender ? [initialGender] : []);
  const [priceRange, setPriceRange] = useState<{ min: string; max: string }>({ min: '', max: '' });
  const [sortOption, setSortOption] = useState<string>('rating');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  React.useEffect(() => {
    fetchProducts();
  }, [selectedSports, selectedSizes, selectedGenders, priceRange, sortOption, currentPage, initialSale, initialSearch, user]);

  const fetchProducts = async () => {
    setIsDataLoading(true);
    try {
      const filters: any = {
        page: currentPage,
        pageSize: itemsPerPage,
        sortBy: sortOption,
        minPrice: priceRange.min ? Number(priceRange.min) : undefined,
        maxPrice: priceRange.max ? Number(priceRange.max) : undefined,
        gender: selectedGenders.length > 0 ? selectedGenders[0] : undefined,
        search: initialSearch || undefined,
      };

      if (selectedSizes.length > 0) filters.size = selectedSizes[0];
      if (selectedSports.length > 0) filters.category = selectedSports[0];

      const data = await productService.getAll(filters);
      setProducts(data.items);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setIsDataLoading(false);
    }
  };

  const paginatedProducts = products;
  const filteredProducts = products;

  const toggleGender = (gender: string) => {
    setSelectedGenders(prev => prev.includes(gender) ? [] : [gender]);
    setCurrentPage(1);
  };

  const toggleSport = (sport: string) => {
    setSelectedSports(prev => prev.includes(sport) ? [] : [sport]);
    setCurrentPage(1);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? [] : [size]);
    setCurrentPage(1);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'min' | 'max') => {
    setPriceRange(prev => ({ ...prev, [type]: e.target.value }));
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedSports([]);
    setSelectedSizes([]);
    setSelectedGenders([]);
    setPriceRange({ min: '', max: '' });
    setCurrentPage(1);
  };

  const SidebarContent = () => (
    <>
      <div className="flex justify-between items-center pb-4 border-b border-gray-200">
        <h3 className="font-bold text-gray-900">Filters</h3>
        <button onClick={clearAllFilters} className="text-blue-600 text-sm font-medium hover:underline">Clear All</button>
      </div>

      {/* Filter Group: Sport Type */}
      <div className="space-y-3 pt-4">
        <div className="flex justify-between items-center cursor-pointer">
          <span className="font-semibold text-gray-800">Sport Type</span>
          <ChevronDown size={16} />
        </div>
        <div className="space-y-2">
          {[
            { label: 'Running', count: 45 },
            { label: 'Basketball', count: 32 },
            { label: 'Training', count: 12 },
            { label: 'Lifestyle', count: 8 }
          ].map((item) => (
            <label key={item.label} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedSports.includes(item.label)}
                onChange={() => toggleSport(item.label)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-600 group-hover:text-gray-900">{item.label}</span>
              <span className="ml-auto text-gray-400 text-xs">({item.count})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Filter Group: Size */}
      <div className="space-y-3 border-t border-gray-100 pt-6">
        <div className="flex justify-between items-center cursor-pointer">
          <span className="font-semibold text-gray-800">Size</span>
          <ChevronDown size={16} />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {['6', '7', '8', '9', '10', '11', '12', '13'].map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`py-2 text-sm border rounded transition-colors ${selectedSizes.includes(size)
                ? 'border-blue-600 text-blue-600 bg-blue-50 font-bold'
                : 'border-gray-200 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Group: Price */}
      <div className="space-y-3 border-t border-gray-100 pt-6">
        <div className="flex justify-between items-center cursor-pointer">
          <span className="font-semibold text-gray-800">Price Range</span>
          <ChevronDown size={16} />
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
            <input
              type="number"
              placeholder="Min"
              value={priceRange.min}
              onChange={(e) => handlePriceChange(e, 'min')}
              className="w-full pl-6 pr-2 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
          </div>
          <span className="text-gray-400">-</span>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
            <input
              type="number"
              placeholder="Max"
              value={priceRange.max}
              onChange={(e) => handlePriceChange(e, 'max')}
              className="w-full pl-6 pr-2 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in relative">

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative w-80 bg-white h-full shadow-xl p-6 overflow-y-auto animate-slide-in-left">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)} className="p-2 -mr-2 text-gray-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 mb-8">
        <Link to="/" className="cursor-pointer hover:text-blue-600">Home</Link>
        {initialSale && (
          <>
            <ChevronRight size={14} className="mx-2" />
            <span className="font-medium text-gray-900">Sale</span>
          </>
        )}
        {selectedGenders.length > 0 && selectedGenders.map(g => (
          <React.Fragment key={g}>
            <ChevronRight size={14} className="mx-2" />
            <span className="cursor-pointer hover:text-blue-600">{g}</span>
          </React.Fragment>
        ))}
        {selectedSports.length > 0 && (
          <>
            <ChevronRight size={14} className="mx-2" />
            <span className="font-medium text-gray-900">{selectedSports.join(', ')}</span>
          </>
        )}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {initialSearch ? `Results for "${initialSearch}"` :
              initialSale ? 'Sale Items' :
                selectedGenders.length === 1 ? `${selectedGenders[0]}'s Shoes` :
                  'All Shoes'}
          </h1>
          <p className="text-gray-500">
            {filteredProducts.length} results found
            {selectedSports.length > 0 && ` for ${selectedSports.join(', ')}`}
          </p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <button
            className="md:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <SlidersHorizontal size={20} />
            Filters
          </button>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="border-none bg-transparent font-medium text-gray-900 focus:ring-0 cursor-pointer"
            >
              <option value="rating">Top Rated</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop Filters */}
        <div className="hidden md:block w-64 space-y-8 flex-shrink-0">
          {/* Gender Filter */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Gender</h3>
            <div className="space-y-3">
              {['Men', 'Women', 'Kids'].map((gender) => (
                <label key={gender} className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedGenders.includes(gender) ? 'bg-blue-600 border-blue-600' : 'border-gray-300 group-hover:border-blue-500'}`}>
                    {selectedGenders.includes(gender) && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                  </div>
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={selectedGenders.includes(gender)}
                    onChange={() => toggleGender(gender)}
                  />
                  <span className={`text-sm ${selectedGenders.includes(gender) ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>{gender}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="h-px bg-gray-200" />

          {/* Sport Type Filter */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Sport Type</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Running', count: 45 },
                { label: 'Basketball', count: 32 },
                { label: 'Training', count: 12 },
                { label: 'Lifestyle', count: 8 }
              ].map((item) => (
                <label key={item.label} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedSports.includes(item.label)}
                    onChange={() => toggleSport(item.label)}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-600 group-hover:text-gray-900">{item.label}</span>
                  <span className="ml-auto text-gray-400 text-xs">({item.count})</span>
                </label>
              ))}
            </div>
          </div>

          <div className="h-px bg-gray-200" />

          {/* Size Filter */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Size</h3>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['6', '7', '8', '9', '10', '11', '12', '13'].map(size => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`py-2 text-sm border rounded transition-colors ${selectedSizes.includes(size)
                    ? 'border-blue-600 text-blue-600 bg-blue-50 font-bold'
                    : 'border-gray-200 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-gray-200" />

          {/* Price Filter */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Price Range</h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => handlePriceChange(e, 'min')}
                  className="w-full pl-6 pr-2 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>
              <span className="text-gray-400">-</span>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => handlePriceChange(e, 'max')}
                  className="w-full pl-6 pr-2 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid Area */}
        <main className="flex-1">
          {/* Controls */}


          {/* Grid */}
          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={isInWishlist(product.id)}
                  onToggleWishlist={(e) => {
                    e.preventDefault();
                    toggleWishlist(product.id);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products match your filters.</p>
              <button onClick={clearAllFilters} className="mt-4 text-blue-600 hover:underline">Clear Filters</button>
            </div>
          )}

          {/* Numbered Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex flex-col items-center">
              <span className="text-sm text-gray-500 mb-4">
                Showing {Math.min((currentPage - 1) * itemsPerPage + 1, products.length)} - {Math.min(currentPage * itemsPerPage, products.length)} of {products.length} products
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg font-semibold transition-colors ${currentPage === page
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </main>
      </div >
    </div >
  );
};

export default Listing;