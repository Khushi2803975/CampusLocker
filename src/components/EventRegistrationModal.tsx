import React, { useState } from 'react';
import { CampusEvent, EventRegistration, UserProfile } from '../types';
import {
  X,
  Ticket,
  Calendar,
  MapPin,
  CheckCircle2,
  QrCode,
  Sparkles,
  Download,
  Users,
} from 'lucide-react';

interface EventRegistrationModalProps {
  event: CampusEvent | null;
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onConfirmRegistration: (registration: EventRegistration) => void;
  existingRegistration?: EventRegistration;
}

export const EventRegistrationModal: React.FC<EventRegistrationModalProps> = ({
  event,
  isOpen,
  onClose,
  userProfile,
  onConfirmRegistration,
  existingRegistration,
}) => {
  if (!isOpen || !event) return null;

  const [teamName, setTeamName] = useState('Campus Innovators');
  const [dietary, setDietary] = useState('Veg');
  const [isRegistered, setIsRegistered] = useState(!!existingRegistration);
  const [ticketData, setTicketData] = useState<EventRegistration | null>(
    existingRegistration || null
  );

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newReg: EventRegistration = {
      id: `reg-${Date.now()}`,
      eventId: event.id,
      eventTitle: event.title,
      userName: userProfile.name,
      userRegNo: userProfile.regNo,
      userDept: userProfile.department,
      ticketCode: `SRM-TKT-${Math.floor(100000 + Math.random() * 900000)}`,
      venue: event.venue,
      date: event.date,
      time: event.time,
      timestamp: new Date().toLocaleTimeString(),
    };

    setTicketData(newReg);
    setIsRegistered(true);
    onConfirmRegistration(newReg);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#061224] border border-purple-800/70 rounded-3xl shadow-2xl overflow-hidden my-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sky-900/60 bg-gradient-to-r from-purple-950/80 via-[#061224] to-sky-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-400/50 flex items-center justify-center text-purple-300">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {isRegistered ? 'Campus Event Pass' : 'Event Registration'}
              </h2>
              <p className="text-xs text-purple-300/70 font-medium">
                {event.title}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-sky-400 hover:text-white hover:bg-sky-900/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!isRegistered ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="bg-[#08152e] p-3.5 rounded-2xl border border-sky-900/60 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sky-400 font-medium">Applicant:</span>
                  <span className="font-bold text-white">{userProfile.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sky-400 font-medium">Registration No:</span>
                  <span className="font-bold text-white">{userProfile.regNo}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sky-400 font-medium">Department:</span>
                  <span className="font-bold text-sky-200">{userProfile.department}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1">
                  Team Name / Solo Alias *
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full bg-[#08152e] border border-purple-800/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1">
                  Campus Meal / Refreshment Preference
                </label>
                <select
                  value={dietary}
                  onChange={(e) => setDietary(e.target.value)}
                  className="w-full bg-[#08152e] border border-purple-800/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Veg">Vegetarian</option>
                  <option value="Non-Veg">Non-Vegetarian</option>
                  <option value="Jain">Jain Meal</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-sky-600 hover:from-purple-500 hover:to-sky-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/30 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Generate Digital Entry Pass</span>
                </button>
              </div>
            </form>
          ) : (
            /* Digital QR Pass */
            <div className="space-y-4 text-center">
              <div className="relative overflow-hidden bg-gradient-to-br from-purple-950/90 via-[#081734] to-[#040c1a] border-2 border-purple-500/60 rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-purple-800/40 pb-3">
                  <div className="text-left">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-300">
                      OFFICIAL CAMPUS PASS
                    </span>
                    <h3 className="text-sm font-extrabold text-white truncate max-w-[240px]">
                      {ticketData?.eventTitle}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    CONFIRMED
                  </span>
                </div>

                {/* QR Code Placeholder Box */}
                <div className="my-5 flex flex-col items-center justify-center">
                  <div className="p-3 bg-white rounded-2xl shadow-xl">
                    <QrCode className="w-28 h-28 text-slate-950" />
                  </div>
                  <span className="text-xs font-mono font-bold text-sky-300 mt-2">
                    {ticketData?.ticketCode}
                  </span>
                </div>

                {/* Ticket Details */}
                <div className="grid grid-cols-2 gap-2 text-left bg-[#050e1d]/80 p-3 rounded-2xl border border-sky-900/60 text-xs">
                  <div>
                    <span className="text-[10px] text-sky-400 font-semibold">Attendee:</span>
                    <p className="font-bold text-white">{ticketData?.userName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-400 font-semibold">Reg No:</span>
                    <p className="font-bold text-white">{ticketData?.userRegNo}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-400 font-semibold">Venue:</span>
                    <p className="font-bold text-purple-300">📍 {ticketData?.venue}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-400 font-semibold">Time:</span>
                    <p className="font-bold text-sky-200">{ticketData?.date}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-2.5 bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-500/40 rounded-xl text-xs font-bold transition-colors"
              >
                Done & Close Pass
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
