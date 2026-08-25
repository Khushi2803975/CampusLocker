import React, { useState } from 'react';
import { UserProfile } from '../types';
import {
  X,
  ShieldCheck,
  Award,
  Sparkles,
  Gift,
  FileText,
  CheckCircle2,
  TrendingUp,
  UserCheck,
  Building,
  GraduationCap,
  Edit3,
  Save,
  Bot,
  Plus,
  Trash2,
  LogOut,
} from 'lucide-react';

interface KarmaProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (updatedProfile: UserProfile) => void;
  onSwitchAccount?: () => void;
}

const ROBOT_AVATARS = [
  { id: 'bot-1', name: 'Mochi Bot (Sky Blue)', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=Mochi&mouth=smile01&eyes=happy&backgroundColor=38bdf8' },
  { id: 'bot-2', name: 'Coco Bot (Lilac Purple)', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=Coco&mouth=smile02&eyes=round&backgroundColor=a855f7' },
  { id: 'bot-3', name: 'Bibi Bot (Mint Green)', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=Bibi&mouth=smile01&eyes=happy&backgroundColor=34d399' },
  { id: 'bot-4', name: 'Pip Bot (Sunny Amber)', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=Pip&mouth=smile02&eyes=round&backgroundColor=fbbf24' },
  { id: 'bot-5', name: 'Kiki Bot (Rose Pink)', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=Kiki&mouth=smile01&eyes=happy&backgroundColor=f43f5e' },
  { id: 'bot-6', name: 'Gizmo Bot (Cosmic Indigo)', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=Gizmo&mouth=smile02&eyes=eva&backgroundColor=6366f1' },
];

export const KarmaProfileModal: React.FC<KarmaProfileModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
  onSwitchAccount,
}) => {
  if (!isOpen) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>({ ...userProfile });
  const [newSkillInput, setNewSkillInput] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const handleAddSkill = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    if (newSkillInput.trim() && !formData.skills.includes(newSkillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkillInput.trim()],
      });
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skillToRemove),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#061224] border border-sky-800/80 rounded-3xl shadow-2xl shadow-emerald-950/40 overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sky-900/60 bg-gradient-to-r from-sky-950/80 via-[#061224] to-emerald-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shadow-sm shadow-emerald-400/30">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Campus Student Profile & Trust Karma
              </h2>
              <p className="text-xs text-sky-400/80 font-medium">
                Verified Student ID & Peer Community Reputation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-500/40 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-sky-400" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold text-sky-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-sky-400/80 hover:text-white hover:bg-sky-900/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-sky-800">
          {/* PROFILE VIEW MODE */}
          {!isEditing ? (
            <>
              {/* Profile Card Summary */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-2xl bg-[#08152e] border border-sky-800/60">
                <div className="relative">
                  <img
                    src={userProfile.avatarUrl}
                    alt={userProfile.name}
                    className="w-20 h-20 rounded-2xl bg-[#040c1a] border-2 border-sky-400/60 object-cover shadow-lg shadow-sky-500/20"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 p-1 rounded-full border-2 border-[#08152e] shadow-md shadow-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <h3 className="text-lg font-extrabold text-white">
                          {userProfile.name}
                        </h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40">
                          {userProfile.regNo}
                        </span>
                      </div>
                      <p className="text-xs text-sky-300/80 font-medium mt-0.5">
                        {userProfile.department} • {userProfile.year}
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-950/60 border border-sky-800/60 text-xs text-sky-300 font-medium">
                      <Building className="w-3.5 h-3.5 text-sky-400" />
                      <span>{userProfile.hostel}</span>
                    </div>
                  </div>

                  <p className="text-xs text-sky-300/70 mt-2.5 leading-relaxed bg-[#040c1a]/60 p-2.5 rounded-xl border border-sky-900/40">
                    "{userProfile.bio}"
                  </p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3 justify-center sm:justify-start">
                    {userProfile.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold px-2.5 py-0.5 rounded-md bg-purple-950/60 text-purple-200 border border-purple-700/40"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ULTRA BRIGHT KARMA TRUST SCORE HERO CARD */}
              <div className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-emerald-950/90 via-[#041a18] to-[#041326] border-2 border-emerald-400 shadow-2xl shadow-emerald-500/25">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300 shadow-lg shadow-emerald-400/40">
                      <Award className="w-8 h-8 text-emerald-300 drop-shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-90"></span>
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#10b981] border-2 border-emerald-900 shadow-sm shadow-emerald-300"></span>
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                          Campus Karma Trust Level
                        </span>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#10b981] text-slate-950 font-bold shadow-sm shadow-emerald-300">
                          TIER 3 (ELITE HELPER)
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-3xl sm:text-4xl font-black text-[#4ade80] drop-shadow-[0_0_15px_rgba(74,222,128,0.8)] tracking-tight">
                          {userProfile.karmaScore}
                        </span>
                        <span className="text-base font-extrabold text-emerald-300">
                          Karma Points
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Trust Stats Counter */}
                  <div className="grid grid-cols-2 gap-2 text-center w-full sm:w-auto">
                    <div className="bg-[#031518]/90 border border-emerald-500/40 px-3 py-2 rounded-xl">
                      <div className="text-sm font-black text-emerald-300">
                        {userProfile.freeSharedCount}
                      </div>
                      <div className="text-[10px] font-semibold text-emerald-400/70">
                        Free Notes & Items Shared
                      </div>
                    </div>
                    <div className="bg-[#031518]/90 border border-emerald-500/40 px-3 py-2 rounded-xl">
                      <div className="text-sm font-black text-emerald-300">
                        {userProfile.completedTrades}
                      </div>
                      <div className="text-[10px] font-semibold text-emerald-400/70">
                        Safe Quad Handoffs
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Karma Point Rules & Progression Breakdown */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  How to Earn & Boost Campus Karma
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="bg-[#08152e] border border-emerald-500/30 p-3 rounded-2xl">
                    <div className="flex items-center justify-between mb-1">
                      <FileText className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-black text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/40">
                        +10 PTS
                      </span>
                    </div>
                    <div className="text-xs font-bold text-white">Post Free Study Notes</div>
                    <p className="text-[11px] text-sky-400/70 mt-0.5 leading-tight">
                      Share verified course summaries, handwritten notes & formula sheets for batchmates.
                    </p>
                  </div>

                  <div className="bg-[#08152e] border border-emerald-500/30 p-3 rounded-2xl">
                    <div className="flex items-center justify-between mb-1">
                      <Gift className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-black text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/40">
                        +15 PTS
                      </span>
                    </div>
                    <div className="text-xs font-bold text-white">Free Giveaways</div>
                    <p className="text-[11px] text-sky-400/70 mt-0.5 leading-tight">
                      Donate hostel essentials, lab manuals, or stationery to juniors.
                    </p>
                  </div>

                  <div className="bg-[#08152e] border border-sky-800/40 p-3 rounded-2xl">
                    <div className="flex items-center justify-between mb-1">
                      <ShieldCheck className="w-4 h-4 text-sky-400" />
                      <span className="text-xs font-black text-sky-300 bg-sky-950/80 px-2 py-0.5 rounded-full border border-sky-500/40">
                        +5 PTS
                      </span>
                    </div>
                    <div className="text-xs font-bold text-white">Safe Landmark Handoff</div>
                    <p className="text-[11px] text-sky-400/70 mt-0.5 leading-tight">
                      Complete peer exchanges punctually at Library, TP1, Java, or UB.
                    </p>
                  </div>
                </div>
              </div>

              {/* Student Session & Account Actions */}
              {onSwitchAccount && (
                <div className="pt-3 border-t border-sky-900/60 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-sky-300/80">
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    <span>Logged in as SRM Student ({userProfile.regNo})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSwitchAccount();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-950/80 hover:bg-sky-900 border border-sky-700/80 hover:border-cyan-400 text-xs font-bold text-sky-200 hover:text-white transition-all shadow-sm"
                  >
                    <LogOut className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Switch Student Account</span>
                  </button>
                </div>
              )}
            </>
          ) : (
            /* PROFILE EDIT MODE */
            <form onSubmit={handleSave} className="space-y-4">
              <div className="bg-sky-950/30 border border-sky-800/50 rounded-2xl p-4 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-200">
                  <Bot className="w-4 h-4 text-cyan-400" />
                  <span>Customize Your Student Identity & Robot Avatar</span>
                </div>
                <span className="text-[10px] text-sky-400/80">Edits sync instantly</span>
              </div>

              {/* Robot Avatar Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-2">
                  Choose Your Cute Robot Avatar:
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {ROBOT_AVATARS.map((bot) => {
                    const isSelected = formData.avatarUrl === bot.url;
                    return (
                      <button
                        key={bot.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, avatarUrl: bot.url })}
                        className={`p-1.5 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-950/50 scale-105 shadow-md shadow-cyan-500/30'
                            : 'border-sky-900/60 bg-[#08152e] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={bot.url}
                          alt={bot.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <span className="text-[9px] font-bold text-sky-300 truncate w-full text-center">
                          {bot.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Reg No */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-sky-300 mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#08152e] border border-sky-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-sky-300 mb-1">
                    Registration No / Roll No *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.regNo}
                    onChange={(e) => setFormData({ ...formData, regNo: e.target.value })}
                    className="w-full bg-[#08152e] border border-sky-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              {/* Department & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-sky-300 mb-1">
                    Department / Branch *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g. B.Tech AI & Data Science"
                    className="w-full bg-[#08152e] border border-sky-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-sky-300 mb-1">
                    Academic Year
                  </label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full bg-[#08152e] border border-sky-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                  >
                    <option value="1st Year">1st Year (Freshman)</option>
                    <option value="2nd Year">2nd Year (Sophomore)</option>
                    <option value="3rd Year">3rd Year (Junior)</option>
                    <option value="4th Year">4th Year (Senior)</option>
                  </select>
                </div>
              </div>

              {/* Hostel / Campus Residence */}
              <div>
                <label className="block text-xs font-bold text-sky-300 mb-1">
                  Hostel Block / Residence *
                </label>
                <input
                  type="text"
                  required
                  value={formData.hostel}
                  onChange={(e) => setFormData({ ...formData, hostel: e.target.value })}
                  placeholder="e.g. Girls Hostel 2 (M-Block) or Day Scholar"
                  className="w-full bg-[#08152e] border border-sky-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-bold text-sky-300 mb-1">
                  Short Student Bio
                </label>
                <textarea
                  rows={2}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell campus peers what you study, hack, or what projects you love..."
                  className="w-full bg-[#08152e] border border-sky-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400 resize-none"
                />
              </div>

              {/* Skills Tags Edit */}
              <div>
                <label className="block text-xs font-bold text-sky-300 mb-1.5">
                  Skills & Interests
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {formData.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-purple-950/70 text-purple-200 border border-purple-700/50 flex items-center gap-1.5"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-purple-400 hover:text-rose-300"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    onKeyDown={handleAddSkill}
                    placeholder="Add a new skill (e.g. React, Python, Guitar)..."
                    className="flex-1 bg-[#08152e] border border-sky-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Save CTA */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-sky-900/60">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-xs font-bold text-sky-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs px-5 py-2 rounded-xl shadow-lg shadow-emerald-500/25 active:scale-95 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
