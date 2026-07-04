import React from 'react';
import { CategoryType } from '../types';
import { SlidersHorizontal, Check, Leaf, Apple, Tag, Grid, Sparkles, Carrot } from 'lucide-react';

interface CategoryNavProps {
  categories: { id: CategoryType; label: string; count: number }[];
  activeCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  showOrganicOnly: boolean;
  onToggleOrganic: () => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  showOrganicOnly,
  onToggleOrganic,
  sortBy,
  onSortChange,
}) => {
  const getCategoryIcon = (id: CategoryType) => {
    switch (id) {
      case 'Fruits':
        return <Apple className="w-4 h-4 text-rose-500" />;
      case 'Vegetables':
        return <Carrot className="w-4 h-4 text-emerald-600" />;
      case 'Herbs & Spices':
        return <Leaf className="w-4 h-4 text-green-600" />;
      case 'Exotics':
        return <Sparkles className="w-4 h-4 text-purple-600" />;
      case 'Offers':
        return <Tag className="w-4 h-4 text-orange-500" />;
      default:
        return <Grid className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-2xs border border-gray-200 mb-6 space-y-4">
      {/* Category Cards Carousel / Grid */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg font-semibold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                isActive
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-800 border-gray-200'
              }`}
            >
              <span className={`p-1 rounded-md ${isActive ? 'bg-emerald-800 text-white' : 'bg-white shadow-2xs'}`}>
                {getCategoryIcon(cat.id)}
              </span>
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs text-gray-700">
        
        {/* Organic Certified Toggle */}
        <button
          onClick={onToggleOrganic}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
            showOrganicOnly
              ? 'bg-emerald-700 text-white border-emerald-700'
              : 'bg-emerald-50/60 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
          }`}
        >
          <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
            showOrganicOnly ? 'bg-white text-emerald-700 border-white' : 'border-emerald-500 bg-white'
          }`}>
            {showOrganicOnly && <Check className="w-3 h-3 stroke-[3]" />}
          </div>
          <span className="flex items-center space-x-1">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            <span>Organic Certified Only</span>
          </span>
        </button>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-2 ml-auto">
          <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-gray-500 font-medium">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="featured">Featured Items</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name (A to Z)</option>
          </select>
        </div>

      </div>
    </div>
  );
};
