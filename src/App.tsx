import React, { useState, useMemo } from 'react';
import {
  CategoryType,
  Listing,
  CampusEvent,
  EventRegistration,
  UserProfile,
  ToastMessage,
  SafeLandmark,
} from './types';
import { INITIAL_LISTINGS, SAFE_LANDMARKS } from './data/mockListings';
import { MOCK_CAMPUS_EVENTS } from './data/campusEventsData';
import { Navbar } from './components/Navbar';
import { CategoryFilterChips } from './components/CategoryFilterChips';
import { ListingCard } from './components/ListingCard';
import { PostResourceModal } from './components/PostResourceModal';
import { LiveChatDrawer } from './components/LiveChatDrawer';
import { KarmaProfileModal } from './components/KarmaProfileModal';
import { QuickViewModal } from './components/QuickViewModal';
import { CampusEventsSection } from './components/CampusEventsSection';
import { EventRegistrationModal } from './components/EventRegistrationModal';
import { AIPriceCalculatorModal } from './components/AIPriceCalculatorModal';
import { LoginModal } from './components/LoginModal';
import { ToastNotification } from './components/ToastNotification';
import {
  Sparkles,
  Zap,
  Gift,
  Search,
  MapPin,
  Heart,
  Plus,
  Layers,
  ArrowRight,
  ChevronDown,
  Wand2,
  ArrowUpDown,
  Ticket,
} from 'lucide-react';

type PriceFilterType = 'all' | 'free' | 'under500' | 'under1500' | 'above1500';
type SortOption = 'newest' | 'price_low' | 'price_high' | 'popular';

export default function App() {
  // Current Student Profile (with cute robot avatar & edit mode!)
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Khushi Bhalothia',
    email: 'kb8241@srmist.edu.in',
    regNo: 'RA2311003010482',
    department: 'B.Tech AI & Data Science',
    year: '2nd Year',
    hostel: 'Girls Hostel 2 (M-Block)',
    avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=Mochi&mouth=smile01&eyes=happy&backgroundColor=38bdf8',
    karmaScore: 95,
    completedTrades: 12,
    freeSharedCount: 4,
    bio: 'Passionate about AI architectures and campus hackathons. Always happy to share clean formula sheets and course notes with batchmates!',
    skills: ['AI/ML Models', 'React / Vite', 'Python', 'UI/UX Design'],
  });

  // State
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [savedListingIds, setSavedListingIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('campuslocker_saved_listings') || localStorage.getItem('rexchange_saved_listings');
      return saved ? JSON.parse(saved) : ['list-1', 'list-2', 'list-3'];
    } catch {
      return ['list-1', 'list-2', 'list-3'];
    }
  });

  // Persist saved listings
  React.useEffect(() => {
    try {
      localStorage.setItem('campuslocker_saved_listings', JSON.stringify(savedListingIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedListingIds]);

  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLandmark, setSelectedLandmark] = useState<SafeLandmark | 'all'>('all');
  const [isExamMode, setIsExamMode] = useState(false);
  const [currentView, setCurrentView] = useState<'feed' | 'events' | 'saved'>('feed');
  const [priceFilter, setPriceFilter] = useState<PriceFilterType>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  // Campus Events
  const [events, setEvents] = useState<CampusEvent[]>(MOCK_CAMPUS_EVENTS);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(['evt-1']);
  const [registrations, setRegistrations] = useState<Record<string, EventRegistration>>({
    'evt-1': {
      id: 'reg-init',
      eventId: 'evt-1',
      eventTitle: 'HackSRM 2026: 36-Hour National Campus Hackathon',
      userName: 'Khushi Bhalothia',
      userRegNo: 'RA2311003010482',
      userDept: 'B.Tech AI & Data Science',
      ticketCode: 'SRM-TKT-849201',
      venue: 'TP1',
      date: 'March 14-15, 2026',
      time: '09:00 AM onwards',
      timestamp: 'Yesterday',
    },
  });

  // Modals & Drawers
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return (
        localStorage.getItem('campuslocker_is_logged_in') === 'true' ||
        localStorage.getItem('rexchange_is_logged_in') === 'true'
      );
    } catch {
      return false;
    }
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(() => {
    try {
      const isLogged =
        localStorage.getItem('campuslocker_is_logged_in') === 'true' ||
        localStorage.getItem('rexchange_is_logged_in') === 'true';
      return !isLogged;
    } catch {
      return true;
    }
  });
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isPriceAssistantOpen, setIsPriceAssistantOpen] = useState(false);
  const [selectedListingForChat, setSelectedListingForChat] = useState<Listing | null>(null);
  const [selectedListingForQuickView, setSelectedListingForQuickView] = useState<Listing | null>(null);
  const [selectedEventForReg, setSelectedEventForReg] = useState<CampusEvent | null>(null);

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleLoginSuccess = (profile: UserProfile) => {
    setUserProfile(profile);
    setIsLoggedIn(true);
    setIsLoginModalOpen(false);
    try {
      localStorage.setItem('campuslocker_is_logged_in', 'true');
      localStorage.setItem('campuslocker_user_profile', JSON.stringify(profile));
    } catch (e) {
      console.error(e);
    }
    addToast({
      type: 'success',
      title: `Welcome, ${profile.name.split(' ')[0]}!`,
      message: `Verified SRM student access granted for ${profile.department}.`,
    });
  };

  // Toggle Save Wishlist
  const handleToggleSave = (listingId: string) => {
    if (savedListingIds.includes(listingId)) {
      setSavedListingIds(savedListingIds.filter((id) => id !== listingId));
      addToast({
        type: 'info',
        title: 'Removed from Saved',
        message: 'Item removed from your campus wishlist.',
      });
    } else {
      setSavedListingIds([...savedListingIds, listingId]);
      addToast({
        type: 'success',
        title: 'Saved to Wishlist',
        message: 'Added to your saved items tab.',
      });
    }
  };

  // Prepend new listing & award Karma
  const handlePostListing = (
    newListingData: Omit<Listing, 'id' | 'createdAt' | 'seller' | 'status' | 'views'>,
    karmaBonus: number
  ) => {
    const newListing: Listing = {
      ...newListingData,
      id: `list-${Date.now()}`,
      createdAt: 'Just now',
      seller: {
        name: userProfile.name,
        avatar: userProfile.avatarUrl,
        isCurrentUser: true,
        karmaScore: userProfile.karmaScore + (karmaBonus || 0),
        department: `${userProfile.department} (${userProfile.year})`,
        hostel: userProfile.hostel,
        verifiedStudent: true,
      },
      status: 'active',
      views: 1,
    };

    setListings([newListing, ...listings]);

    if (karmaBonus > 0) {
      setUserProfile((prev) => ({
        ...prev,
        karmaScore: prev.karmaScore + karmaBonus,
        freeSharedCount: prev.freeSharedCount + 1,
      }));

      addToast({
        type: 'karma',
        title: 'Campus Karma Awarded!',
        message: `You earned +${karmaBonus} Karma Trust Points for helping peer students!`,
        karmaDelta: karmaBonus,
      });
    } else {
      addToast({
        type: 'success',
        title: 'Listing Published!',
        message: `Your resource is now live in the ${newListingData.category} feed.`,
      });
    }
  };

  // Update profile
  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    addToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your student details and robot avatar have been updated.',
    });
  };

  // Event Registration
  const handleConfirmEventReg = (registration: EventRegistration) => {
    setRegisteredEventIds((prev) => [...prev, registration.eventId]);
    setRegistrations((prev) => ({
      ...prev,
      [registration.eventId]: registration,
    }));
    addToast({
      type: 'success',
      title: 'Event Pass Generated!',
      message: `Registered for ${registration.eventTitle}. Digital pass saved.`,
    });
  };

  // Counts by 4 Pillars
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryType, number> = {
      all: listings.length,
      're-use': 0,
      're-ad': 0,
      're-cruit': 0,
      're-fund': 0,
    };

    listings.forEach((item) => {
      if (counts[item.category] !== undefined) {
        counts[item.category]++;
      }
    });

    return counts;
  }, [listings]);

  // Filtered and Sorted Listings
  const filteredListings = useMemo(() => {
    const result = listings.filter((item) => {
      // 1. Saved view check
      if (currentView === 'saved') {
        if (!savedListingIds.includes(item.id)) return false;
      }

      // 2. Category Filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // 3. Landmark Filter
      if (selectedLandmark !== 'all' && item.landmark !== selectedLandmark) {
        return false;
      }

      // 4. E Mode Filter (if active, highlight exam essential items)
      if (isExamMode && !item.isExamEssential && item.category !== 're-ad') {
        return false;
      }

      // 5. Price Filter
      if (priceFilter === 'free' && item.price !== 0) return false;
      if (priceFilter === 'under500' && item.price >= 500) return false;
      if (priceFilter === 'under1500' && (item.price >= 1500 || item.price === 0)) return false;
      if (priceFilter === 'above1500' && item.price < 1500) return false;

      // 6. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesSeller = item.seller.name.toLowerCase().includes(q);
        const matchesLandmark = item.landmark.toLowerCase().includes(q);
        const matchesTags = item.tags?.some((t) => t.toLowerCase().includes(q));
        const matchesSkills = item.skillsLookingFor?.some((s) => s.toLowerCase().includes(q));

        if (!matchesTitle && !matchesDesc && !matchesSeller && !matchesLandmark && !matchesTags && !matchesSkills) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    if (sortBy === 'price_low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => (b.views || 0) - (a.views || 0));
    }

    return result;
  }, [listings, selectedCategory, selectedLandmark, isExamMode, priceFilter, sortBy, searchQuery, currentView, savedListingIds]);

  return (
    <div
      className={`min-h-screen transition-all duration-500 flex flex-col selection:bg-cyan-400 selection:text-slate-950 ${
        isExamMode
          ? 'bg-gradient-to-br from-[#0a274d] via-[#132c66] to-[#25184e] text-slate-50'
          : 'bg-[#030816] bg-ambient-gradient text-sky-100'
      }`}
    >
      {/* Top Sticky Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLandmark={selectedLandmark}
        setSelectedLandmark={setSelectedLandmark}
        isExamMode={isExamMode}
        setIsExamMode={setIsExamMode}
        savedCount={savedListingIds.length}
        userProfile={userProfile}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenPostModal={() => setIsPostModalOpen(true)}
        onOpenPriceAssistant={() => setIsPriceAssistantOpen(true)}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        isLoggedIn={isLoggedIn}
        eventCount={events.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* E Mode Active Banner if toggled (Soft Luminous Radiant Aesthetic!) */}
        {isExamMode && (
          <div className="mb-6 rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-[#0d3463]/90 via-[#182f6e]/90 to-[#351b61]/90 border-2 border-cyan-300 shadow-[0_0_35px_rgba(6,182,212,0.45)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-cyan-300/30 border-2 border-cyan-200 flex items-center justify-center text-cyan-100 shadow-[0_0_25px_rgba(6,182,212,0.7)]">
                <Zap className="w-6 h-6 text-cyan-200 fill-cyan-200 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-300 via-sky-200 to-fuchsia-300 text-slate-950 shadow-md shadow-cyan-400/40 tracking-wider">
                    ⚡ E-MODE ACTIVE
                  </span>
                  <span className="text-xs text-cyan-200 font-extrabold tracking-wide">
                    Exam Week High-Priority Station
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-black text-white mt-1 leading-tight">
                  Showing Calculators, Drafters, Lab Kits & 100% Free Peer Study Notes (₹0)
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                onClick={() => setSelectedCategory('re-ad')}
                className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 font-black text-xs transition-all shadow-lg shadow-emerald-500/30 flex items-center gap-1.5 active:scale-95"
              >
                <Gift className="w-4 h-4 text-slate-950" />
                <span>Free Notes (₹0)</span>
              </button>
              <button
                onClick={() => setIsExamMode(false)}
                className="px-3.5 py-2 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-cyan-400/50 text-xs font-bold text-cyan-200 hover:text-white transition-colors"
              >
                Exit E Mode
              </button>
            </div>
          </div>
        )}

        {/* View Router */}
        {currentView === 'events' ? (
          /* Campus Events View */
          <CampusEventsSection
            events={events}
            registeredEventIds={registeredEventIds}
            onRegisterEvent={(event) => setSelectedEventForReg(event)}
          />
        ) : currentView === 'saved' ? (
          /* Dedicated Saved Wishlist View */
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Wishlist Header Banner */}
            <div className="rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-[#1b0a30] via-[#0e1b3d] to-[#082245] border-2 border-rose-500/50 shadow-[0_0_30px_rgba(244,63,94,0.25)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border-2 border-rose-400 flex items-center justify-center text-rose-300 shadow-lg shadow-rose-500/30">
                  <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg sm:text-xl font-black text-white">
                      My Campus Wishlist
                    </h1>
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/40">
                      {savedListingIds.length} {savedListingIds.length === 1 ? 'item' : 'items'} saved
                    </span>
                  </div>
                  <p className="text-xs text-sky-200/80 mt-0.5">
                    Quickly access notes, calculators, drafters, and fest passes you bookmarked for later.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setCurrentView('feed')}
                className="flex items-center gap-2 text-xs font-bold text-sky-100 hover:text-white px-4 py-2.5 rounded-xl bg-sky-900/70 hover:bg-sky-800 border border-sky-700/80 transition-colors shadow-md flex-shrink-0"
              >
                <span>← Back to Marketplace Feed</span>
              </button>
            </div>

            {/* Saved Listings Grid */}
            {filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    isSaved={true}
                    onToggleSave={handleToggleSave}
                    onOpenQuickView={(item) => setSelectedListingForQuickView(item)}
                    onMessageSeller={(item) => setSelectedListingForChat(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 px-4 rounded-3xl bg-[#061224]/80 border border-sky-800/60 max-w-lg mx-auto my-8">
                <div className="w-16 h-16 rounded-3xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400 mb-4">
                  <Heart className="w-8 h-8 opacity-80" />
                </div>
                <h3 className="text-base font-bold text-white">
                  Your Wishlist is Empty
                </h3>
                <p className="text-xs text-sky-300/80 mt-1.5 max-w-xs mx-auto">
                  Click the heart icon on any study note, gadget, or fest pass in the marketplace to save it here for fast access.
                </p>
                <div className="mt-5">
                  <button
                    onClick={() => setCurrentView('feed')}
                    className="px-5 py-2.5 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-500/25 transition-all"
                  >
                    Browse Campus Marketplace
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Marketplace Feed View */
          <div className="space-y-5">
            {/* Category Filter Chips Bar with vibrant gradients */}
            <CategoryFilterChips
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              categoryCounts={categoryCounts}
              totalCount={listings.length}
            />

            {/* "Live Campus Events & Hackathons Hub" Banner (Deep Blue / Indigo Card with Gradient Accent) */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#08152e] via-[#0b1c3d] to-[#120f2e] border border-sky-800/60 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-sky-950/40">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-950 flex-shrink-0">
                  <Wand2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm sm:text-base font-extrabold text-white">
                      Live Campus Events & Hackathons Hub
                    </h2>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                      {events.length} Active
                    </span>
                  </div>
                  <p className="text-xs text-sky-300/70 mt-0.5">
                    Explore descriptions, schedules, and register for digital QR passes on campus!
                  </p>
                </div>
              </div>

              <button
                onClick={() => setCurrentView('events')}
                className="flex items-center gap-2 text-xs font-bold text-sky-100 hover:text-white px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-md shadow-indigo-600/30 transition-all flex-shrink-0"
              >
                <span>View All Events</span>
                <Wand2 className="w-3.5 h-3.5 text-cyan-200" />
              </button>
            </div>

            {/* Title & Filter/Sort Controls Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
              {/* Left: "Campus Listings (19 active items)" */}
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-white">
                  Campus Listings
                </h1>
                <span className="text-xs sm:text-sm font-semibold text-sky-400">
                  ({filteredListings.length} active items)
                </span>
              </div>

              {/* Right: Quick Price Filter Pills with Gradients + Sort Dropdown */}
              <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                {/* Price Range Pills */}
                <div className="flex items-center bg-[#071328] p-1 rounded-2xl border border-sky-900/60 shadow-inner">
                  <button
                    onClick={() => setPriceFilter('all')}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      priceFilter === 'all'
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/30'
                        : 'text-sky-300/80 hover:text-white'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setPriceFilter('free')}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                      priceFilter === 'free'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30'
                        : 'text-sky-300/80 hover:text-white'
                    }`}
                  >
                    <span>🎁 Free</span>
                  </button>
                  <button
                    onClick={() => setPriceFilter('under500')}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
                      priceFilter === 'under500'
                        ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/30'
                        : 'text-sky-300/80 hover:text-white'
                    }`}
                  >
                    &lt; ₹500
                  </button>
                  <button
                    onClick={() => setPriceFilter('under1500')}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
                      priceFilter === 'under1500'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/30'
                        : 'text-sky-300/80 hover:text-white'
                    }`}
                  >
                    &lt; ₹1,500
                  </button>
                  <button
                    onClick={() => setPriceFilter('above1500')}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all ${
                      priceFilter === 'above1500'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-500/30'
                        : 'text-sky-300/80 hover:text-white'
                    }`}
                  >
                    ₹1,500+
                  </button>
                </div>

                {/* Sort Dropdown: [⇅ Newest First ⌄] */}
                <div className="relative">
                  <button
                    onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#071328] border border-sky-900/60 hover:border-sky-700 text-xs font-semibold text-sky-200 transition-colors"
                  >
                    <ArrowUpDown className="w-3 h-3 text-sky-400" />
                    <span>
                      {sortBy === 'newest'
                        ? 'Newest First'
                        : sortBy === 'price_low'
                        ? 'Price: Low to High'
                        : sortBy === 'price_high'
                        ? 'Price: High to Low'
                        : 'Most Popular'}
                    </span>
                    <ChevronDown className="w-3 h-3 text-sky-400/80" />
                  </button>

                  {isSortDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-[#08152e] border border-sky-800/90 rounded-2xl shadow-2xl py-1.5 z-40 animate-in fade-in zoom-in-95 duration-150">
                      <button
                        onClick={() => {
                          setSortBy('newest');
                          setIsSortDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                          sortBy === 'newest'
                            ? 'bg-sky-500/20 text-sky-200 font-bold'
                            : 'text-sky-300 hover:bg-sky-900/40 hover:text-white'
                        }`}
                      >
                        Newest First
                      </button>
                      <button
                        onClick={() => {
                          setSortBy('price_low');
                          setIsSortDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                          sortBy === 'price_low'
                            ? 'bg-sky-500/20 text-sky-200 font-bold'
                            : 'text-sky-300 hover:bg-sky-900/40 hover:text-white'
                        }`}
                      >
                        Price: Low to High
                      </button>
                      <button
                        onClick={() => {
                          setSortBy('price_high');
                          setIsSortDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                          sortBy === 'price_high'
                            ? 'bg-sky-500/20 text-sky-200 font-bold'
                            : 'text-sky-300 hover:bg-sky-900/40 hover:text-white'
                        }`}
                      >
                        Price: High to Low
                      </button>
                      <button
                        onClick={() => {
                          setSortBy('popular');
                          setIsSortDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                          sortBy === 'popular'
                            ? 'bg-sky-500/20 text-sky-200 font-bold'
                            : 'text-sky-300 hover:bg-sky-900/40 hover:text-white'
                        }`}
                      >
                        Most Popular
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Active Landmark or Search Filter Indicator */}
            {(selectedLandmark !== 'all' || searchQuery.trim()) && (
              <div className="flex items-center gap-2 flex-wrap text-xs bg-[#061224]/80 p-2.5 rounded-2xl border border-sky-900/60">
                <span className="text-sky-400/80 font-medium">Active Filters:</span>

                {selectedLandmark !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-200 border border-sky-500/40 font-bold">
                    <MapPin className="w-3 h-3 text-sky-400" />
                    <span>📍 {selectedLandmark}</span>
                    <button
                      onClick={() => setSelectedLandmark('all')}
                      className="ml-1 hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                )}

                {searchQuery.trim() && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 font-bold">
                    <Search className="w-3 h-3" />
                    <span>"{searchQuery}"</span>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="ml-1 hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                )}

                <button
                  onClick={() => {
                    setSelectedLandmark('all');
                    setSearchQuery('');
                  }}
                  className="text-[11px] text-sky-400 hover:text-white underline ml-auto"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Listings Grid (Responsive 3-Column on Desktop) */}
            {filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    isSaved={savedListingIds.includes(listing.id)}
                    onToggleSave={handleToggleSave}
                    onOpenQuickView={(item) => setSelectedListingForQuickView(item)}
                    onMessageSeller={(item) => setSelectedListingForChat(item)}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="text-center py-16 px-4 rounded-3xl bg-[#061224]/60 border border-sky-900/60 max-w-lg mx-auto my-8">
                <div className="w-16 h-16 rounded-3xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center mx-auto text-sky-400 mb-4">
                  <Search className="w-8 h-8 opacity-70" />
                </div>
                <h3 className="text-base font-bold text-white">
                  No listings found for this filter
                </h3>
                <p className="text-xs text-sky-400/80 mt-1 max-w-xs mx-auto">
                  Try adjusting your search query, selecting another campus landmark, or be the first to post!
                </p>
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedLandmark('all');
                      setPriceFilter('all');
                      setSearchQuery('');
                      setIsExamMode(false);
                    }}
                    className="px-4 py-2 bg-sky-950 hover:bg-sky-900 text-sky-200 border border-sky-800 rounded-xl text-xs font-bold transition-colors"
                  >
                    Reset Filters
                  </button>
                  <button
                    onClick={() => setIsPostModalOpen(true)}
                    className="px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-500/20 transition-all"
                  >
                    + Post Resource
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Bottom Mobile Bar */}
      <div className="sm:hidden fixed bottom-3 inset-x-3 z-30 bg-[#061224]/95 border border-sky-800/80 backdrop-blur-xl rounded-2xl p-2 flex items-center justify-between shadow-2xl shadow-black">
        <button
          onClick={() => setCurrentView('feed')}
          className={`flex-1 flex flex-col items-center py-1 text-[10px] font-bold ${
            currentView === 'feed' ? 'text-sky-300' : 'text-sky-500/70'
          }`}
        >
          <Layers className="w-4 h-4 mb-0.5" />
          <span>Feed</span>
        </button>

        <button
          onClick={() => setCurrentView('events')}
          className={`flex-1 flex flex-col items-center py-1 text-[10px] font-bold ${
            currentView === 'events' ? 'text-purple-300' : 'text-sky-500/70'
          }`}
        >
          <Ticket className="w-4 h-4 mb-0.5" />
          <span>Events</span>
        </button>

        <button
          onClick={() => setIsPostModalOpen(true)}
          className="w-10 h-10 -mt-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/40"
        >
          <Plus className="w-5 h-5" />
        </button>

        <button
          onClick={() => setCurrentView(currentView === 'saved' ? 'feed' : 'saved')}
          className={`flex-1 flex flex-col items-center py-1 text-[10px] font-bold ${
            currentView === 'saved' ? 'text-rose-400 font-black' : 'text-sky-500/70'
          }`}
        >
          <div className="relative">
            <Heart
              className={`w-4 h-4 mb-0.5 ${
                currentView === 'saved' ? 'text-rose-400 fill-rose-400' : ''
              }`}
            />
            {savedListingIds.length > 0 && (
              <span className="absolute -top-1 -right-2 min-w-3.5 h-3.5 px-0.5 bg-rose-500 text-white text-[8px] font-black rounded-full flex items-center justify-center">
                {savedListingIds.length}
              </span>
            )}
          </div>
          <span>Wishlist</span>
        </button>

        <button
          onClick={() => setIsProfileModalOpen(true)}
          className="flex-1 flex flex-col items-center py-1 text-[10px] font-bold text-sky-500/70 hover:text-sky-300"
        >
          <div className="relative">
            <img
              src={userProfile.avatarUrl}
              alt="Profile"
              className="w-4 h-4 rounded-full"
            />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          </div>
          <span className="mt-0.5">Profile</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="border-t border-sky-950/80 bg-[#020612] py-6 text-center text-xs text-sky-500/70 mt-12">
        <div className="max-w-[1440px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white">CampusLocker</span>
            <span>•</span>
            <span>Exclusively for Our Campus Students</span>
          </div>
          <div className="flex items-center gap-4 text-sky-400/80 text-[11px]">
            <span>Safe Quad Handoff Policy</span>
            <span>•</span>
            <span>Campus Karma Engine</span>
            <span>•</span>
            <span>Free Notes Initiative</span>
          </div>
        </div>
      </footer>

      {/* All Application Modals & Drawers */}
      <PostResourceModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onSubmit={handlePostListing}
      />

      <KarmaProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userProfile={userProfile}
        onUpdateProfile={handleUpdateProfile}
        onSwitchAccount={() => {
          setIsProfileModalOpen(false);
          setIsLoginModalOpen(true);
        }}
      />

      <LiveChatDrawer
        isOpen={!!selectedListingForChat}
        onClose={() => setSelectedListingForChat(null)}
        listing={selectedListingForChat}
        currentUserName={userProfile.name}
      />

      <QuickViewModal
        isOpen={!!selectedListingForQuickView}
        onClose={() => setSelectedListingForQuickView(null)}
        listing={selectedListingForQuickView}
        isSaved={selectedListingForQuickView ? savedListingIds.includes(selectedListingForQuickView.id) : false}
        onToggleSave={handleToggleSave}
        onMessageSeller={(item) => {
          setSelectedListingForQuickView(null);
          setSelectedListingForChat(item);
        }}
      />

      <EventRegistrationModal
        event={selectedEventForReg}
        isOpen={!!selectedEventForReg}
        onClose={() => setSelectedEventForReg(null)}
        userProfile={userProfile}
        onConfirmRegistration={handleConfirmEventReg}
        existingRegistration={selectedEventForReg ? registrations[selectedEventForReg.id] : undefined}
      />

      <AIPriceCalculatorModal
        isOpen={isPriceAssistantOpen}
        onClose={() => setIsPriceAssistantOpen(false)}
      />

      {/* Student Portal Authentication & Verification Gateway */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        currentProfile={userProfile}
        canDismiss={isLoggedIn}
      />

      {/* Toast Notification Container */}
      <ToastNotification toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

