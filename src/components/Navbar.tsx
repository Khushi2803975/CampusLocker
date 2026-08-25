import React, { useState, useRef, useEffect } from 'react';
import { SafeLandmark, UserProfile } from '../types';
import { SAFE_LANDMARKS } from '../data/mockListings';
import {
  Search,
  MapPin,
  Sparkles,
  Zap,
  Heart,
  Plus,
  BookOpen,
  ChevronDown,
  X,
  Tag,
  Flame,
} from 'lucide-react';

interface NavbarProps {
  currentView: 'feed' | 'events' | 'saved';
  setCurrentView: (view: 'feed' | 'events' | 'saved') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedLandmark: SafeLandmark | 'all';
  setSelectedLandmark: (lm: SafeLandmark | 'all') => void;
  isExamMode: boolean;
  setIsExamMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  savedCount: number;
  userProfile: UserProfile;
  onOpenProfile: () => void;
  onOpenPostModal: () => void;
  onOpenPriceAssistant: () => void;
  onOpenLogin?: () => void;
  isLoggedIn?: boolean;
  eventCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  searchQuery,
  setSearchQuery,
  selectedLandmark,
  setSelectedLandmark,
  isExamMode,
  setIsExamMode,
  savedCount,
  userProfile,
  onOpenProfile,
  onOpenPostModal,
  onOpenPriceAssistant,
  onOpenLogin,
  isLoggedIn = true,
  eventCount = 7,
}) => {
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const locationDropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut Ctrl+K / Cmd+K to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        locationDropdownRef.current &&
        !locationDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLocationDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isExamMode
          ? 'bg-gradient-to-r from-[#0b284e]/95 via-[#15275c]/95 to-[#281850]/95 border-b-2 border-cyan-300 shadow-[0_8px_32px_rgba(6,182,212,0.35)] backdrop-blur-2xl'
          : 'bg-[#030914]/95 border-b border-sky-900/80 backdrop-blur-2xl'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4">
          {/* Left: Brand Logo + Short View Switcher */}
          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 flex-shrink-0">
            {/* Logo */}
            <button
              onClick={() => setCurrentView('feed')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div
                className={`flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-2xl transition-all flex-shrink-0 ${
                  isExamMode
                    ? 'bg-gradient-to-tr from-cyan-300 via-sky-300 to-fuchsia-400 shadow-[0_0_20px_rgba(6,182,212,0.7)] text-slate-950 scale-105'
                    : 'bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 shadow-md shadow-sky-500/20 group-hover:shadow-sky-500/40 text-white'
                }`}
              >
                <span className="text-sm sm:text-base font-black tracking-wider">
                  CL
                </span>
              </div>

              <div className="hidden xl:block">
                <div className="flex items-center gap-1">
                  <span className="text-base font-black tracking-tight text-white group-hover:text-sky-300 transition-colors">
                    CampusLocker
                  </span>
                </div>
                <p className="text-[10px] text-sky-400/70 font-medium leading-none mt-0.5">
                  Campus Marketplace
                </p>
              </div>
            </button>

            {/* Shortened Segmented View Switcher: [Market] [Events (7)] */}
            <div className="flex items-center bg-[#071328] p-1 rounded-2xl border border-sky-800/80 shadow-inner">
              <button
                onClick={() => setCurrentView('feed')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  currentView === 'feed'
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-sky-300/80 hover:text-white hover:bg-sky-900/40'
                }`}
                title="Campus Marketplace Feed"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Market</span>
              </button>

              <button
                onClick={() => setCurrentView('events')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  currentView === 'events'
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-sky-300/80 hover:text-white hover:bg-sky-900/40'
                }`}
                title="Campus Events & Hackathons"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Events</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 font-black">
                  {eventCount}
                </span>
              </button>
            </div>
          </div>

          {/* Center: High Visibility, Highly Writable Spacious Search Bar + Integrated Campus Location Selector */}
          <div className="flex-1 min-w-[200px] sm:min-w-[280px] lg:min-w-[340px] max-w-2xl mx-1 sm:mx-3">
            <div
              className={`relative flex items-center w-full rounded-2xl transition-all ${
                isExamMode
                  ? 'bg-[#0d2a52] border-2 border-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.35)] focus-within:shadow-[0_0_25px_rgba(6,182,212,0.6)] focus-within:border-white focus-within:bg-[#123668] ring-1 ring-cyan-300/40'
                  : 'bg-[#0a1c3b] border-2 border-sky-500/80 hover:border-sky-400 focus-within:border-cyan-400 focus-within:bg-[#0e254e] focus-within:ring-2 focus-within:ring-cyan-400/30 shadow-md'
              }`}
            >
              <Search
                className={`w-4 h-4 ml-3.5 flex-shrink-0 transition-colors ${
                  isExamMode ? 'text-cyan-300' : 'text-sky-300'
                }`}
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes, calculators, drafters, passes..."
                autoComplete="off"
                spellCheck={false}
                className="flex-1 min-w-[120px] sm:min-w-[180px] bg-transparent text-xs sm:text-sm md:text-[14px] text-white font-medium placeholder-sky-300/75 px-3 py-2 sm:py-2.5 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1.5 mr-1 text-sky-300 hover:text-white rounded-lg hover:bg-sky-800/60 flex-shrink-0 transition-colors"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Subtle Vertical Divider */}
              <div className="h-6 w-px bg-sky-700/80 my-auto flex-shrink-0 mx-1"></div>

              {/* Integrated Campus Location Selector - Icon Only */}
              <div className="relative flex-shrink-0" ref={locationDropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                  className={`p-2 mr-1 rounded-xl transition-all flex items-center justify-center relative flex-shrink-0 ${
                    selectedLandmark !== 'all'
                      ? 'bg-cyan-500/25 text-cyan-300 border border-cyan-400/80 shadow-[0_0_12px_rgba(6,182,212,0.45)]'
                      : 'text-sky-300 hover:text-white hover:bg-sky-800/60'
                  }`}
                  title={
                    selectedLandmark === 'all'
                      ? 'Filter by safe campus pickup landmark'
                      : `Filtered by: ${selectedLandmark} (Click to change)`
                  }
                >
                  <MapPin className="w-4 h-4" />
                  {selectedLandmark !== 'all' && (
                    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-cyan-400 rounded-full border-2 border-[#0a1c3b] shadow-[0_0_6px_rgba(6,182,212,0.8)]"></span>
                  )}
                </button>

                {/* Location Dropdown Menu */}
                {isLocationDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-[#08152e] border-2 border-sky-600 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3.5 py-1.5 text-[11px] font-extrabold text-cyan-300 uppercase tracking-wider border-b border-sky-800 mb-1 flex items-center justify-between">
                      <span>Safe Pickup Landmark</span>
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <button
                      onClick={() => {
                        setSelectedLandmark('all');
                        setIsLocationDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                        selectedLandmark === 'all'
                          ? 'bg-sky-500/25 text-white font-bold border-l-4 border-cyan-400'
                          : 'text-sky-300 hover:bg-sky-900/50 hover:text-white'
                      }`}
                    >
                      <span>📍 All Campus (Any Landmark)</span>
                      {selectedLandmark === 'all' && (
                        <span className="text-[10px] text-cyan-400 font-extrabold">Selected</span>
                      )}
                    </button>
                    <div className="max-h-60 overflow-y-auto py-1 scrollbar-thin scrollbar-thumb-sky-700">
                      {SAFE_LANDMARKS.map((landmark) => (
                        <button
                          key={landmark}
                          onClick={() => {
                            setSelectedLandmark(landmark);
                            setIsLocationDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                            selectedLandmark === landmark
                              ? 'bg-sky-500/25 text-white font-bold border-l-4 border-cyan-400'
                              : 'text-sky-300 hover:bg-sky-900/50 hover:text-white'
                          }`}
                        >
                          <span className="truncate">{landmark}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">

            {/* E Mode Toggle (Ultra Bright on Active!) */}
            <button
              onClick={() => setIsExamMode((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-2xl text-xs font-black transition-all border ${
                isExamMode
                  ? 'bg-gradient-to-r from-cyan-300 via-sky-200 to-fuchsia-300 text-slate-950 border-white shadow-[0_0_22px_rgba(6,182,212,0.85)] scale-105 animate-pulse'
                  : 'bg-[#071328] text-sky-300/90 border-sky-800/80 hover:border-cyan-500/60 hover:text-cyan-300'
              }`}
              title="Toggle E-Mode for mid-sem/end-sem exam study essentials"
            >
              <Zap
                className={`w-3.5 h-3.5 ${
                  isExamMode ? 'text-slate-950 fill-slate-950' : 'text-cyan-400'
                }`}
              />
              <span className="hidden sm:inline tracking-wide">E Mode</span>
            </button>

            {/* AI Price Guide Button (Hidden on small desktop to maximize search width) */}
            <button
              onClick={onOpenPriceAssistant}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#071328] hover:bg-[#0b1c38] border border-sky-800/80 hover:border-sky-600 text-sky-200 text-left transition-all"
              title="AI Campus Price Guide & Fair Valuation"
            >
              <div className="w-5 h-5 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-300">
                <Tag className="w-3 h-3 text-cyan-400" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[9px] font-extrabold uppercase text-cyan-400">AI</span>
                <span className="text-[11px] font-bold text-sky-200 whitespace-nowrap">Price Guide</span>
              </div>
            </button>

            {/* Trust Points Pill WITHOUT the word 'Karma' */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-1.5 bg-[#071328] hover:bg-[#0c1d38] border border-sky-800/80 hover:border-amber-500/60 px-2.5 sm:px-3 py-2 rounded-2xl transition-all"
              title="Click to view & edit your Trust Profile"
            >
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-xs font-black text-amber-300">
                {userProfile.karmaScore || 85}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400 ml-0.5"></span>
            </button>

            {/* Saved Wishlist Heart: [🤍 4] */}
            <button
              onClick={() => setCurrentView(currentView === 'saved' ? 'feed' : 'saved')}
              className={`relative p-2 sm:p-2.5 rounded-2xl border transition-all ${
                currentView === 'saved'
                  ? 'bg-rose-500/30 border-2 border-rose-400 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.45)]'
                  : 'bg-[#071328] border-sky-800/80 text-sky-300 hover:text-rose-300 hover:border-rose-500/50'
              }`}
              title={currentView === 'saved' ? 'Viewing Saved Wishlist' : 'View Saved Wishlist'}
            >
              <Heart
                className={`w-4 h-4 ${
                  currentView === 'saved'
                    ? 'text-rose-400 fill-rose-400'
                    : 'text-sky-200 hover:text-rose-300'
                }`}
              />
              {savedCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-md shadow-rose-500/40">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Post Resource Primary CTA: [+ Post] */}
            <button
              onClick={onOpenPostModal}
              className="flex items-center gap-1.5 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-black text-xs px-3 sm:px-4 py-2 rounded-2xl shadow-lg shadow-sky-500/25 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Post</span>
            </button>

            {/* Avatar / Student Profile Pill */}
            {isLoggedIn ? (
              <button
                onClick={onOpenProfile}
                className="relative rounded-2xl p-[2px] bg-gradient-to-tr from-cyan-400 to-indigo-600 hover:scale-105 transition-transform"
                title="Your Student Profile (Click to View/Edit)"
              >
                <img
                  src={userProfile.avatarUrl}
                  alt={userProfile.name}
                  className="w-8 h-8 rounded-xl bg-[#091326] object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#030914] rounded-full"></span>
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 text-cyan-200 font-bold text-xs px-3 py-2 rounded-2xl transition-all shadow-md shadow-cyan-500/20"
              >
                <span>Log In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};


