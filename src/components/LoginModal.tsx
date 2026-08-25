import React, { useState } from 'react';
import {
  GraduationCap,
  ShieldCheck,
  Building,
  Mail,
  User,
  Zap,
  ArrowRight,
  Sparkles,
  BookOpen,
  X,
  Lock,
} from 'lucide-react';
import { UserProfile } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose?: () => void;
  onLoginSuccess: (profile: UserProfile) => void;
  currentProfile: UserProfile;
  canDismiss?: boolean;
}

const DEPARTMENTS = [
  'B.Tech AI & Data Science',
  'B.Tech CSE Core',
  'B.Tech CSE with IoT',
  'B.Tech Software Engg',
  'B.Tech Information Technology (IT)',
  'B.Tech Electronics & Comm (ECE)',
  'B.Tech Electrical & Electronics (EEE)',
  'B.Tech Mechanical Engineering',
  'B.Tech Biotechnology',
  'B.Tech Maths & Computing',
  'B.Tech Civil Engineering',
];

const HOSTELS = [
  'Girls Hostel 1 (Senbagam)',
  'Girls Hostel 2 (M-Block)',
  'Girls Hostel 3 (Meenakshi)',
  'Boys Hostel 1 (Mullai)',
  'Boys Hostel 2 (Oori)',
  'Boys Hostel 3 (Paari)',
  'Boys Hostel 4 (Adhiyaman)',
  'Boys Hostel 5 (Kaari)',
  'Day Scholar (Kattankulathur / Chennai)',
  'Off-Campus Potheri / Estancia',
];

const YEARS = ['1st Year (Freshman)', '2nd Year (Sophomore)', '3rd Year (Junior)', '4th Year (Senior)'];

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  currentProfile,
  canDismiss = false,
}) => {
  const [name, setName] = useState(currentProfile.name || 'Khushi Bhalothia');
  const [email, setEmail] = useState(currentProfile.email || 'kb9921@srmist.edu.in');
  const [regNo, setRegNo] = useState(currentProfile.regNo || 'RA2311026010045');
  const [department, setDepartment] = useState(currentProfile.department || 'B.Tech AI & Data Science');
  const [year, setYear] = useState(currentProfile.year || '2nd Year');
  const [hostel, setHostel] = useState(currentProfile.hostel || 'Girls Hostel 2 (M-Block)');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const updatedProfile: UserProfile = {
        ...currentProfile,
        name: name.trim() || 'SRM Student',
        email: email.trim() || 'student@srmist.edu.in',
        regNo: regNo.trim().toUpperCase() || 'RA2311026010045',
        department: department || 'B.Tech CSE Core',
        year: year || '2nd Year',
        hostel: hostel || 'Girls Hostel 2 (M-Block)',
      };
      onLoginSuccess(updatedProfile);
      setIsSubmitting(false);
    }, 400);
  };

  const handleQuickDemoLogin = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const demoProfile: UserProfile = {
        ...currentProfile,
        name: 'Khushi Bhalothia',
        email: 'kb9921@srmist.edu.in',
        regNo: 'RA2311026010045',
        department: 'B.Tech AI & Data Science (2nd Year)',
        year: '2nd Year',
        hostel: 'Girls Hostel 2 (M-Block)',
        karmaScore: 95,
        completedTrades: 14,
        freeSharedCount: 8,
      };
      onLoginSuccess(demoProfile);
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#08152e] via-[#050f24] to-[#030914] border-2 border-sky-500/70 rounded-3xl shadow-[0_0_50px_rgba(14,165,233,0.35)] overflow-hidden">
        {/* Glow Header Accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500"></div>

        {/* Dismiss Button if allowed */}
        {canDismiss && onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-sky-400/80 hover:text-white rounded-xl hover:bg-sky-900/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="p-6 sm:p-8 max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-sky-800">
          {/* Header & SRM Branding */}
          <div className="text-center space-y-2 mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-600 text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.5)] mb-1">
              <GraduationCap className="w-8 h-8 text-slate-950" />
            </div>
            
            <div className="flex items-center justify-center gap-2">
              <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Verified Student Network
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300">CampusLocker</span>
            </h2>
            <p className="text-xs sm:text-sm text-sky-300/80 max-w-md mx-auto">
              The official hyper-local peer marketplace for SRM students to trade notes, lab drafters, calculators, fest tickets, and hackathon teams.
            </p>
          </div>

          {/* Quick Demo Access Pill */}
          <div className="mb-6 p-3.5 rounded-2xl bg-sky-950/60 border border-sky-700/60 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner">
            <div className="flex items-center gap-2.5 text-left">
              <div className="w-8 h-8 rounded-xl bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 flex-shrink-0">
                <Zap className="w-4 h-4 text-cyan-300" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Instant Demo Login</p>
                <p className="text-[11px] text-sky-300/80">Continue as Khushi (AI & Data Science, GH-2)</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              disabled={isSubmitting}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-black text-xs transition-all shadow-md shadow-cyan-500/25 flex items-center justify-center gap-1.5 active:scale-95 flex-shrink-0"
            >
              <span>1-Click Sign In</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-5">
            <div className="border-t border-sky-800/80 w-full"></div>
            <span className="bg-[#050f24] px-3 text-[11px] font-bold text-sky-400 uppercase tracking-wider relative">
              Or Customize Your Student Profile
            </span>
          </div>

          {/* Student Login & Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-1">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-sky-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Khushi Bhalothia"
                    className="w-full bg-[#081736] border border-sky-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder-sky-400/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Student Registration Number */}
              <div>
                <label className="block text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-1">
                  Registration No. <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-sky-400" />
                  <input
                    type="text"
                    required
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value.toUpperCase())}
                    placeholder="e.g. RA2311026010045"
                    className="w-full bg-[#081736] border border-sky-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder-sky-400/50 focus:outline-none transition-colors font-mono"
                  />
                </div>
              </div>
            </div>

            {/* University Email */}
            <div>
              <label className="block text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-1">
                SRM Student Email <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-sky-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. student@srmist.edu.in"
                  className="w-full bg-[#081736] border border-sky-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder-sky-400/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Department */}
              <div>
                <label className="block text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-1">
                  Department
                </label>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-2.5 w-4 h-4 text-sky-400 pointer-events-none" />
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-[#081736] border border-sky-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none transition-colors"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept} className="bg-[#081736] text-white">
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Year */}
              <div>
                <label className="block text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-1">
                  Academic Year
                </label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full bg-[#081736] border border-sky-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl px-3 py-2 text-xs text-white focus:outline-none transition-colors"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y} className="bg-[#081736] text-white">
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Hostel / Residence */}
            <div>
              <label className="block text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-1">
                Campus Residence / Hostel Block
              </label>
              <div className="relative">
                <Building className="absolute left-3 top-2.5 w-4 h-4 text-sky-400 pointer-events-none" />
                <select
                  value={hostel}
                  onChange={(e) => setHostel(e.target.value)}
                  className="w-full bg-[#081736] border border-sky-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none transition-colors"
                >
                  {HOSTELS.map((h) => (
                    <option key={h} value={h} className="bg-[#081736] text-white">
                      {h}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-black text-sm transition-all shadow-lg shadow-sky-500/30 flex items-center justify-center gap-2 active:scale-98"
              >
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>Enter Campus Marketplace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Security & Student Trust Notice */}
          <div className="mt-5 p-3 rounded-xl bg-[#040d21] border border-sky-900/60 text-center">
            <p className="text-[11px] text-sky-400/80">
              🔒 Safe & Verified: Meets only at safe campus landmarks (TP1, TP2, UB, Library, Java).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
