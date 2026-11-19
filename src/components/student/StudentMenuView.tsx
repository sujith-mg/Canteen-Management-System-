// src/components/student/StudentMenuView.tsx
import React, { useState, useMemo } from 'react';
import { FoodItem, FoodCategory, CartItem } from '../../types';
import {
  Search,
  Sparkles,
  Clock,
  Plus,
  Minus,
  Check,
  Flame,
  AlertCircle,
  Coffee,
  ShoppingBag
} from 'lucide-react';

interface StudentMenuViewProps {
  foodItems: FoodItem[];
  cart: CartItem[];
  onAddToCart: (food: FoodItem) => void;
  onUpdateCartQuantity: (foodId: string, delta: number) => void;
  onOpenCart: () => void;
  announcement?: string;
}

export const StudentMenuView: React.FC<StudentMenuViewProps> = ({
  foodItems,
  cart,
  onAddToCart,
  onUpdateCartQuantity,
  onOpenCart,
  announcement
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'nonveg' | 'special'>('all');

  const categories: (FoodCategory | 'All')[] = [
    'All',
    'Breakfast',
    'Lunch',
    'Snacks',
    'Beverages',
    'Fast Food',
    'Bakery',
    'Desserts'
  ];

  // Map cart items by foodItemId for quick quantity lookup
  const cartItemMap = useMemo(() => {
    const map = new Map<string, number>();
    cart.forEach(item => {
      map.set(item.foodItem.id, item.quantity);
    });
    return map;
  }, [cart]);

  // Filtered food items
  const filteredItems = useMemo(() => {
    return foodItems.filter(item => {
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      // Dietary filter
      if (dietFilter === 'veg' && !item.isVeg) return false;
      if (dietFilter === 'nonveg' && item.isVeg) return false;
      if (dietFilter === 'special' && !item.isChefSpecial) return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }

      return true;
    });
  }, [foodItems, selectedCategory, dietFilter, searchQuery]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cart.reduce((sum, item) => sum + item.itemSubtotal, 0);

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Campus Canteen Hero & Announcement */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white p-6 sm:p-8 shadow-lg">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>Campus Dining Made Fast & Easy</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Order Fresh Meals, Skip The Counter Queue! 🍛
          </h1>
          <p className="text-amber-100 text-xs sm:text-sm leading-relaxed">
            {announcement || 'Order your favorite snacks, meals & hot beverages directly from your phone. Collect fresh at the pickup counter when your token is called.'}
          </p>
        </div>
        {/* Subtle decorative circles */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute right-32 -top-10 w-48 h-48 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Controls Bar: Search & Dietary Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search food by name, category, or ingredients..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* Dietary Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setDietFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              dietFilter === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Items
          </button>
          <button
            onClick={() => setDietFilter('veg')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
              dietFilter === 'veg'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-emerald-700 hover:bg-emerald-50 border border-slate-200'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 border border-emerald-600"></span>
            <span>Pure Veg</span>
          </button>
          <button
            onClick={() => setDietFilter('special')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
              dietFilter === 'special'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white text-amber-700 hover:bg-amber-50 border border-slate-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Chef's Special</span>
          </button>
        </div>
      </div>

      {/* Categories Horizontal Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map(cat => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20 scale-102'
                  : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isSelected ? 'bg-amber-700 text-amber-100' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {cat === 'All'
                  ? foodItems.length
                  : foodItems.filter(f => f.category === cat).length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Food Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
            <Coffee className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No Food Items Found</h3>
          <p className="text-xs text-slate-500 mt-1">
            No items matched your search query or selected dietary filter.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setDietFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map(item => {
            const currentQty = cartItemMap.get(item.id) || 0;
            const isOutOfStock = !item.isAvailable || item.availableQuantity <= 0;

            return (
              <div
                key={item.id}
                className={`group bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden ${
                  isOutOfStock ? 'opacity-70 grayscale-20' : ''
                }`}
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  {/* Top Bar on Image: Veg indicator + Chef's Special */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {/* Standard Indian Veg/Non-Veg Mark */}
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center bg-white shadow-xs ${
                        item.isVeg ? 'border-emerald-600' : 'border-red-600'
                      }`}
                      title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                        }`}
                      />
                    </div>

                    {item.isChefSpecial && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-900 font-extrabold text-[10px] tracking-wide uppercase shadow-xs flex items-center gap-1">
                        <Flame className="w-2.5 h-2.5 fill-slate-900" />
                        Special
                      </span>
                    )}
                  </div>

                  {/* Preparation Time Pill */}
                  <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" />
                    <span>~{item.prepTimeMinutes} mins</span>
                  </div>

                  {/* Stock Pill / Out of Stock Banner */}
                  {isOutOfStock ? (
                    <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center">
                      <div className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4" />
                        <span>Sold Out</span>
                      </div>
                    </div>
                  ) : item.availableQuantity <= 5 ? (
                    <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-red-500 text-white text-[10px] font-bold">
                      Only {item.availableQuantity} left!
                    </div>
                  ) : null}
                </div>

                {/* Content Container */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-600 transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Price and Cart Controller */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 font-medium block">Price</span>
                      <span className="text-base font-extrabold text-slate-900 font-mono">
                        ₹{item.price}
                      </span>
                    </div>

                    {isOutOfStock ? (
                      <button
                        disabled
                        className="px-3 py-1.5 bg-slate-100 text-slate-400 text-xs font-semibold rounded-xl cursor-not-allowed"
                      >
                        Unavailable
                      </button>
                    ) : currentQty > 0 ? (
                      <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-xl p-1 shadow-xs">
                        <button
                          onClick={() => onUpdateCartQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white hover:bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm shadow-xs transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono font-bold text-xs text-amber-900">
                          {currentQty}
                        </span>
                        <button
                          onClick={() => onUpdateCartQuantity(item.id, 1)}
                          disabled={currentQty >= item.availableQuantity}
                          className="w-7 h-7 rounded-lg bg-amber-600 hover:bg-amber-700 text-white flex items-center justify-center font-bold text-sm shadow-xs transition-colors disabled:opacity-50"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Mobile Sticky Floating Cart Bar */}
      {totalCartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:hidden z-40">
          <button
            onClick={onOpenCart}
            className="w-full bg-slate-900 text-white p-3.5 rounded-2xl shadow-xl flex items-center justify-between border border-slate-700 active:scale-98 transition-transform"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-900 flex items-center justify-center font-bold text-xs font-mono">
                {totalCartCount}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold leading-tight">View Cart</p>
                <p className="text-[10px] text-slate-400 font-mono">₹{totalCartAmount.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <span>Checkout</span>
              <ShoppingBag className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
