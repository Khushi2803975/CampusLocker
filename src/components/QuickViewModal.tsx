import React from 'react';
import { Listing } from '../types';
import {
  X,
  MapPin,
  Heart,
  MessageSquare,
  Users,
  Calendar,
  FileText,
  Sparkles,
  ShieldCheck,
  Zap,
  Lock,
  Gift,
  CheckCircle2,
  Share2,
} from 'lucide-react';

interface QuickViewModalProps {
  listing: Listing | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onMessageSeller: (listing: Listing) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  listing,
  isOpen,
  onClose,
  isSaved,
  onToggleSave,
  onMessageSeller,
}) => {
  if (!isOpen || !listing) return null;

  const isSoldOut = listing.status === 'off_the_market';
  const isRecruit = listing.category === 're-cruit';
  const isRead = listing.category === 're-ad';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#061224] border border-sky-800/80 rounded-3xl shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white/80 hover:text-white hover:bg-black/80 backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Top Section */}
        <div className="relative aspect-[16/9] w-full bg-slate-900 overflow-hidden">
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061224] via-transparent to-black/30"></div>

          {/* Badges on Top */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/40 backdrop-blur-md">
              {listing.category === 're-use'
                ? '🔌 RE-use'
                : listing.category === 're-ad'
                ? '📚 RE-ad'
                : listing.category === 're-cruit'
                ? '👥 RE-cruit'
                : '🎟️ RE-fund'}
            </span>

            {listing.isExamEssential && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r from-cyan-500/30 to-purple-600/30 text-cyan-200 border border-cyan-400/50 backdrop-blur-md flex items-center gap-1">
                <Zap className="w-3 h-3 text-cyan-300" />
                <span>E-Mode</span>
              </span>
            )}
          </div>

          {/* Price & State on bottom */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            {isRecruit ? (
              <div className="flex items-center gap-1.5 bg-purple-950/90 text-purple-200 px-3 py-1.5 rounded-xl border border-purple-500/50 text-sm font-bold shadow-md">
                <Users className="w-4 h-4 text-purple-300" />
                <span>👥 Needs {listing.teammatesNeeded || 1} Teammates</span>
              </div>
            ) : listing.price === 0 ? (
              <div className="flex items-center gap-1.5 bg-emerald-950/90 text-emerald-200 px-3 py-1.5 rounded-xl border border-emerald-400/60 text-sm font-black shadow-md">
                <Gift className="w-4 h-4 text-emerald-400" />
                <span>100% FREE RESOURCE (₹0)</span>
              </div>
            ) : (
              <div className="bg-[#050d1d]/90 text-sky-100 px-3.5 py-1.5 rounded-xl border border-sky-600/50 text-lg font-black tracking-tight shadow-md flex items-center gap-1">
                <span className="text-xs text-sky-400">₹</span>
                <span className="text-xl text-white">{listing.price.toLocaleString('en-IN')}</span>
              </div>
            )}

            {listing.condition && (
              <span className="text-xs font-bold px-3 py-1 rounded-xl bg-slate-900/90 text-sky-200 border border-slate-700/60">
                Condition: {listing.condition}
              </span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 max-h-[55vh] overflow-y-auto scrollbar-thin scrollbar-thumb-sky-800">
          <div>
            <h2 className="text-xl font-extrabold text-white leading-snug">
              {listing.title}
            </h2>
            <p className="text-xs text-sky-400/70 font-medium mt-1">
              Listed {listing.createdAt} • {listing.views || 45} student views
            </p>
          </div>

          <p className="text-sm text-sky-200/90 leading-relaxed bg-[#08152e] p-4 rounded-2xl border border-sky-900/60">
            {listing.description}
          </p>

          {/* Recruit Specs */}
          {isRecruit && (
            <div className="p-4 bg-purple-950/30 border border-purple-800/40 rounded-2xl space-y-2">
              {listing.eventDate && (
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-200">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span>Target Event / Schedule: {listing.eventDate}</span>
                </div>
              )}
              {listing.skillsLookingFor && (
                <div>
                  <span className="text-xs font-bold text-purple-300 block mb-1.5">
                    Skills / Roles Needed:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {listing.skillsLookingFor.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-purple-900/60 text-purple-200 border border-purple-700/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Seller Trust Profile & Safe Meetup Landmark */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {/* Seller Info Card */}
            <div className="p-3.5 bg-[#08152e] border border-sky-800/60 rounded-2xl flex items-center gap-3">
              <img
                src={listing.seller.avatar}
                alt={listing.seller.name}
                className="w-11 h-11 rounded-xl object-cover bg-sky-950 border border-sky-700/50"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-white">
                    {listing.seller.name}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <p className="text-[11px] text-sky-400/80 truncate">
                  {listing.seller.department}
                </p>
                <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>{listing.seller.karmaScore} Campus Karma pts</span>
                </div>
              </div>
            </div>

            {/* Safe Landmark Spot */}
            <div className="p-3.5 bg-[#08152e] border border-sky-800/60 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-200">
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>Pickup Spot: <strong>{listing.landmark}</strong></span>
              </div>
              <p className="text-[11px] text-emerald-400/90 font-medium flex items-center gap-1 mt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Safe Quad Landmark</span>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Actions Footer */}
        <div className="p-4 border-t border-sky-900/60 bg-[#061224] flex items-center justify-between gap-3">
          <button
            onClick={() => onToggleSave(listing.id)}
            className={`p-2.5 rounded-xl border font-bold text-xs flex items-center gap-1.5 transition-colors ${
              isSaved
                ? 'bg-pink-500/20 text-pink-300 border-pink-500/40'
                : 'bg-[#08152e] text-sky-300 border-sky-800/60 hover:text-pink-300 hover:border-pink-500/40'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? 'text-pink-400 fill-pink-400' : ''}`}
            />
            <span>{isSaved ? 'Saved in Wishlist' : 'Save'}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onMessageSeller(listing);
            }}
            disabled={isSoldOut}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs transition-all ${
              isSoldOut
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-500/25 active:scale-95'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>{isSoldOut ? 'Off the market' : 'Message'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
