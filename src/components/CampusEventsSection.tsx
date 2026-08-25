import React from 'react';
import { CampusEvent } from '../types';
import {
  Calendar,
  Clock,
  MapPin,
  Trophy,
  Users,
  Ticket,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Flame,
  Award,
} from 'lucide-react';

interface CampusEventsSectionProps {
  events: CampusEvent[];
  onRegisterEvent: (event: CampusEvent) => void;
  registeredEventIds: string[];
}

export const CampusEventsSection: React.FC<CampusEventsSectionProps> = ({
  events,
  onRegisterEvent,
  registeredEventIds,
}) => {
  return (
    <div className="space-y-6 py-2 sm:py-4 animate-in fade-in duration-300">
      {/* AI Futuristic Glow Banner matching the user reference image */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#0d0728] via-[#091b3d] to-[#04243a] border-2 border-cyan-400/40 shadow-[0_0_40px_rgba(6,182,212,0.25)]">
        {/* Glow light arcs background element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-500/30 via-cyan-500/20 to-sky-500/30 text-cyan-300 border border-cyan-400/50 text-xs font-black mb-3 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>CAMPUS OPPORTUNITIES & EVENT HUB</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
            Discover Tech Hackathons, Fests & Campus Championships
          </h2>
          <p className="text-sm text-sky-200/85 mt-2.5 leading-relaxed">
            Register directly for verified campus hackathons, cultural festivals, robotics battles, and sports cups with your student credentials.
          </p>
        </div>
      </div>

      {/* Events Grid with BIG Icons & Sci-Fi Aesthetic */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {events.map((event) => {
          const isRegistered = registeredEventIds.includes(event.id);

          return (
            <div
              key={event.id}
              className="group flex flex-col justify-between bg-[#040e21]/95 border-2 border-sky-900/60 hover:border-cyan-400/70 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] hover:-translate-y-1"
            >
              <div>
                {/* Event Image Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040e21] via-transparent to-black/40"></div>

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-purple-950/90 text-purple-200 border border-purple-400/60 backdrop-blur-md shadow-lg flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-purple-300" />
                      <span>{event.category}</span>
                    </span>
                    {event.isFeatured && (
                      <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.6)]">
                        FEATURED
                      </span>
                    )}
                  </div>

                  {/* Bottom Image Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-bold text-sky-200">
                    <div className="bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 flex items-center gap-2 shadow-md">
                      <Calendar className="w-4 h-4 text-cyan-400" />
                      <span>{event.date}</span>
                    </div>

                    <div className="bg-emerald-950/90 text-emerald-300 border border-emerald-400/60 px-3 py-1.5 rounded-xl font-black shadow-md">
                      {event.entryFee}
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div className="p-5 space-y-3.5">
                  <h3 className="text-base sm:text-lg font-black text-white leading-snug group-hover:text-cyan-300 transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-xs text-sky-300/75 line-clamp-2 leading-relaxed">
                    {event.description}
                  </p>

                  {/* Clean Metadata Chips */}
                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="flex items-center gap-1.5 p-2 rounded-xl bg-[#081b3b] border border-sky-800/60 text-sky-200">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <span className="truncate font-semibold">{event.venue}</span>
                    </div>

                    <div className="flex items-center gap-1.5 p-2 rounded-xl bg-[#160b2b] border border-purple-800/60 text-purple-200">
                      <Users className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                      <span className="truncate font-semibold">{event.teamSize}</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-xl bg-[#241705] border border-amber-800/60 text-amber-200 col-span-2 shadow-inner">
                      <Trophy className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span className="truncate font-bold text-amber-300">Prize Pool: {event.prizePool}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {event.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold px-2.5 py-0.5 rounded-lg bg-sky-950/80 text-cyan-300 border border-cyan-800/50"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => onRegisterEvent(event)}
                  className={`w-full py-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
                    isRegistered
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/60 hover:bg-emerald-500/30'
                      : 'bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/30 active:scale-95'
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>View My Digital QR Pass</span>
                    </>
                  ) : (
                    <>
                      <Ticket className="w-4 h-4" />
                      <span>Instant Register</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
