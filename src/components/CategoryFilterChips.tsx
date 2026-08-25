import React from 'react';
import { CategoryType } from '../types';
import { CATEGORIES_DATA } from '../data/mockListings';
import {
  Sparkles,
  BookOpen,
  Users,
  Cpu,
  Ticket,
} from 'lucide-react';

interface CategoryFilterChipsProps {
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  categoryCounts: Record<CategoryType, number>;
  totalCount: number;
}

export const CategoryFilterChips: React.FC<CategoryFilterChipsProps> = ({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  totalCount,
}) => {
  const getCategoryIcon = (id: CategoryType) => {
    switch (id) {
      case 're-ad':
        return <BookOpen className="w-4 h-4 text-emerald-400" />;
      case 're-cruit':
        return <Users className="w-4 h-4 text-purple-400" />;
      case 're-use':
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 're-fund':
        return <Ticket className="w-4 h-4 text-amber-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-sky-400" />;
    }
  };

  return (
    <div className="w-full pt-1.5 pb-2.5">
      {/* Horizontal Scrollable Category Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {/* 'All Resources' Chip Card */}
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`group flex-shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all backdrop-blur-md ${
            selectedCategory === 'all'
              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/30 ring-1 ring-white/20'
              : 'bg-[#06142a]/90 border border-sky-800/60 hover:border-sky-500/60 hover:bg-[#0b2144] text-sky-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
          <span>All Resources</span>
          <span
            className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
              selectedCategory === 'all'
                ? 'bg-white/25 text-white'
                : 'bg-sky-950 text-sky-300 border border-sky-700/50'
            }`}
          >
            {totalCount}
          </span>
        </button>

        {/* 4 Pillars Category Chips */}
        {CATEGORIES_DATA.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = categoryCounts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`group flex-shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all backdrop-blur-md ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/30 ring-1 ring-white/20'
                  : 'bg-[#06142a]/90 border border-sky-800/60 hover:border-sky-500/60 hover:bg-[#0b2144] text-sky-200'
              }`}
            >
              {getCategoryIcon(cat.id)}
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                  isSelected
                    ? 'bg-white/25 text-white'
                    : 'bg-sky-950 text-sky-300 border border-sky-700/50'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
