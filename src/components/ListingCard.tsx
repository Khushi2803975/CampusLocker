import React from 'react';
import { Listing } from '../types';
import {
  MapPin,
  Heart,
  MessageSquare,
  Users,
  Calendar,
  FileText,
  BookOpen,
  Zap,
  Lock,
  Gift,
  ArrowUpRight,
  Trophy,
  Tag,
  Cpu,
  Sparkles,
  Ticket,
} from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenQuickView: (listing: Listing) => void;
  onMessageSeller: (listing: Listing) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  isSaved,
  onToggleSave,
  onOpenQuickView,
  onMessageSeller,
}) => {
  const isSoldOut = listing.status === 'off_the_market';
  const isRecruit = listing.category === 're-cruit';
  const isRead = listing.category === 're-ad';
  const isReuse = listing.category === 're-use';
  const isRefund = listing.category === 're-fund';

  // Primary tag for top-left
  const getPrimaryTag = () => {
    if (listing.tags && listing.tags.length > 0) {
      const tag = listing.tags[0];
      if (tag === 'Hackathon' || tag.toLowerCase().includes('hackathon')) {
        return {
          icon: <Trophy className="w-3.5 h-3.5 text-purple-300" />,
          label: 'Hackathon',
          classes: 'bg-purple-950/90 text-purple-200 border border-purple-400/60',
        };
      }
      if (tag.toLowerCase().includes('basketball') || tag.toLowerCase().includes('sports')) {
        return {
          icon: <Trophy className="w-3.5 h-3.5 text-cyan-300" />,
          label: 'Campus Sports',
          classes: 'bg-cyan-950/90 text-cyan-200 border border-cyan-400/60',
        };
      }
    }

    if (listing.condition) {
      return {
        icon: <Tag className="w-3.5 h-3.5 text-cyan-300" />,
        label: listing.condition,
        classes: 'bg-cyan-950/90 text-cyan-200 border border-cyan-400/60',
      };
    }

    if (isRecruit) {
      return {
        icon: <Users className="w-3.5 h-3.5 text-purple-300" />,
        label: 'Team Finder',
        classes: 'bg-purple-950/90 text-purple-200 border border-purple-400/60',
      };
    }

    if (isRead) {
      return {
        icon: <BookOpen className="w-3.5 h-3.5 text-emerald-300" />,
        label: 'Free Notes',
        classes: 'bg-emerald-950/90 text-emerald-200 border border-emerald-400/60',
      };
    }

    if (isRefund) {
      return {
        icon: <Ticket className="w-3.5 h-3.5 text-amber-300" />,
        label: 'Fest Pass / Book',
        classes: 'bg-amber-950/90 text-amber-200 border border-amber-400/60',
      };
    }

    return {
      icon: <Cpu className="w-3.5 h-3.5 text-sky-300" />,
      label: 'Campus Gear',
      classes: 'bg-sky-950/90 text-sky-200 border border-sky-400/60',
    };
  };

  const primaryTag = getPrimaryTag();

  return (
    <div
      className={`group relative flex flex-col justify-between bg-[#040e21]/95 border-2 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.2)] ${
        isSoldOut
          ? 'border-slate-800 opacity-75'
          : 'border-sky-900/60 hover:border-cyan-400/70 hover:-translate-y-1'
      }`}
    >
      {/* Off The Market Sold Overlay */}
      {isSoldOut && (
        <div className="absolute inset-0 z-20 bg-black/75 backdrop-blur-[3px] flex items-center justify-center p-4">
          <div className="bg-rose-950/95 border-2 border-rose-500 text-rose-200 px-5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-[0_0_25px_rgba(244,63,94,0.5)]">
            <Lock className="w-5 h-5 text-rose-400" />
            <span className="font-black text-xs uppercase tracking-wider">
              Off the market
            </span>
          </div>
        </div>
      )}

      {/* Card Header Media Area */}
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040e21] via-transparent to-black/50"></div>

          {/* Top Badges: Category / Tag + E-Mode + Wishlist Button */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-md flex items-center gap-1.5 shadow-sm ${primaryTag.classes}`}
              >
                {primaryTag.icon}
                <span>{primaryTag.label}</span>
              </span>

              {listing.isExamEssential && (
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-fuchsia-400 text-slate-950 border border-white/80 backdrop-blur-md flex items-center gap-1 shadow-[0_0_15px_rgba(6,182,212,0.7)] animate-pulse">
                  <Zap className="w-3 h-3 text-slate-950 fill-slate-950" />
                  <span>E-MODE</span>
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(listing.id);
              }}
              className={`p-2.5 rounded-full backdrop-blur-md transition-all ${
                isSaved
                  ? 'bg-rose-500/30 text-rose-300 border border-rose-500/60 scale-110 shadow-lg shadow-rose-500/40'
                  : 'bg-black/60 text-white/80 border border-white/20 hover:text-rose-300 hover:bg-black/90'
              }`}
              title={isSaved ? 'Remove from Saved' : 'Save to Wishlist'}
            >
              <Heart
                className={`w-4 h-4 ${
                  isSaved ? 'text-rose-400 fill-rose-400' : ''
                }`}
              />
            </button>
          </div>

          {/* Bottom Overlay on Image: Price / Teammates Banner + Time Ago */}
          <div className="absolute bottom-3 inset-x-3 flex items-center justify-between z-10">
            {/* If Recruit: Show Teammates Needed */}
            {isRecruit ? (
              <div className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-950/95 to-purple-950/95 text-purple-200 px-3 py-1 rounded-xl border border-purple-400/60 text-xs font-black shadow-lg shadow-purple-950/50">
                <Users className="w-4 h-4 text-purple-300" />
                <span>
                  Needs {listing.teammatesNeeded || 1}{' '}
                  {listing.teammatesNeeded === 1 ? 'person' : 'people'}
                </span>
              </div>
            ) : isRead && listing.price === 0 ? (
              <div className="flex items-center gap-1.5 bg-emerald-950/95 text-emerald-200 px-3 py-1 rounded-xl border border-emerald-400/70 text-xs font-black shadow-lg shadow-emerald-950/50">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>FREE NOTES (₹0)</span>
              </div>
            ) : listing.price === 0 ? (
              <div className="flex items-center gap-1.5 bg-emerald-950/95 text-emerald-200 px-3 py-1 rounded-xl border border-emerald-400/70 text-xs font-black shadow-lg">
                <Gift className="w-4 h-4 text-emerald-400" />
                <span>FREE GIVEAWAY</span>
              </div>
            ) : (
              <div className="bg-[#030a17]/95 text-sky-100 px-3 py-1 rounded-xl border border-cyan-500/60 text-sm font-black tracking-tight shadow-md flex items-center gap-1">
                <span className="text-xs text-cyan-400 font-bold">₹</span>
                <span className="text-base font-extrabold text-white">{listing.price.toLocaleString('en-IN')}</span>
              </div>
            )}

            {/* Time Ago pill */}
            <div className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-black/75 backdrop-blur-md text-sky-200 border border-white/20 shadow-sm">
              {listing.createdAt}
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5">
          {/* Title with Arrow Icon */}
          <div
            onClick={() => onOpenQuickView(listing)}
            className="flex items-start justify-between gap-2 group/title cursor-pointer"
          >
            <h3 className="font-black text-white text-sm sm:text-base leading-snug line-clamp-2 group-hover/title:text-cyan-300 transition-colors">
              {listing.title}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-cyan-400 flex-shrink-0 opacity-80 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-transform" />
          </div>

          {/* Description Snippet */}
          <p className="text-xs text-sky-300/75 line-clamp-2 mt-2 leading-relaxed">
            {listing.description}
          </p>

          {/* Specialized Meta for RE-cruit & RE-fund */}
          {isRecruit && (
            <div className="mt-3 space-y-2">
              {listing.eventDate && (
                <div className="flex items-center gap-2 text-xs text-purple-200 font-semibold bg-purple-950/40 px-2.5 py-1 rounded-xl border border-purple-800/40">
                  <Calendar className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span className="truncate">{listing.eventDate}</span>
                </div>
              )}
              {listing.skillsLookingFor && listing.skillsLookingFor.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {listing.skillsLookingFor.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-bold px-2.5 py-0.5 rounded-lg bg-purple-950/80 text-purple-200 border border-purple-600/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {isRefund && listing.eventDate && (
            <div className="mt-3 flex items-center gap-2 text-xs text-amber-200 font-semibold bg-amber-950/50 px-2.5 py-1.5 rounded-xl border border-amber-700/50">
              <Calendar className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="truncate">Event Date: {listing.eventDate}</span>
            </div>
          )}

          {/* Safe Landmark Pickup Location */}
          <div className="mt-3.5 flex items-center justify-between text-xs text-sky-400/90 pt-3 border-t border-sky-900/50">
            <div className="flex items-center gap-1.5 font-bold truncate">
              <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span className="truncate text-sky-200">{listing.landmark}</span>
            </div>

            {isRead && listing.studyNotesFormat && (
              <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500/50 flex items-center gap-1">
                <FileText className="w-3 h-3 text-emerald-400" />
                {listing.studyNotesFormat}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer: Seller Info & Message Button */}
      <div className="px-4 sm:px-5 pb-4 pt-1 flex items-center justify-between gap-2">
        {/* Seller Info */}
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={listing.seller.avatar}
            alt={listing.seller.name}
            className="w-8 h-8 rounded-xl object-cover bg-sky-950 border border-sky-600/50 flex-shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">
              {listing.seller.name}
            </p>
            <div className="flex items-center gap-1 text-[10px] text-emerald-300 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{listing.seller.karmaScore} pts</span>
            </div>
          </div>
        </div>

        {/* Message Button */}
        <button
          onClick={() => onMessageSeller(listing)}
          disabled={isSoldOut}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            isSoldOut
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-sky-600/40 to-cyan-600/40 hover:from-sky-500 hover:to-cyan-500 text-cyan-200 hover:text-white border border-cyan-400/50 hover:border-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.2)] active:scale-95'
          }`}
          title="Message peer student"
        >
          <MessageSquare className="w-3.5 h-3.5 text-cyan-300" />
          <span>Message</span>
        </button>
      </div>
    </div>
  );
};
