import React, { useState } from 'react';
import { Listing, SafeLandmark, CategoryType, ItemCondition } from '../types';
import { SAFE_LANDMARKS, CATEGORIES_DATA } from '../data/mockListings';
import { evaluateItemPrice } from '../utils/aiPriceAssistant';
import {
  X,
  Plus,
  Sparkles,
  Zap,
  Gift,
  MapPin,
  Calendar,
  Users,
  FileText,
  Tag,
  ShieldCheck,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';

interface PostResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (
    listing: Omit<Listing, 'id' | 'createdAt' | 'seller' | 'status' | 'views'>,
    karmaBonus: number
  ) => void;
}

const PRESET_IMAGES: Record<string, string[]> = {
  're-use': [
    'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=600&auto=format&fit=crop&q=80',
  ],
  're-ad': [
    'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1532012164546-f432f2e3edd4?w=600&auto=format&fit=crop&q=80',
  ],
  're-cruit': [
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80',
  ],
  're-fund': [
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80',
  ],
};

const SUGGESTED_SKILLS = [
  'React / Frontend',
  'UI/UX (Figma)',
  'Python / AI',
  'Pitch Presentation',
  'Flutter / Android',
  'Cloud / DevOps',
  'Lead Guitarist',
  'Point Guard',
  'Content Writer',
];

export const PostResourceModal: React.FC<PostResourceModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  if (!isOpen) return null;

  const [category, setCategory] = useState<'re-use' | 're-ad' | 're-cruit' | 're-fund'>('re-use');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<string>('450');
  const [isFree, setIsFree] = useState(false);
  const [isRarelyUsed, setIsRarelyUsed] = useState(true);
  const [condition, setCondition] = useState<ItemCondition>('New');
  const [studyNotesFormat, setStudyNotesFormat] = useState<'PDF' | 'Physical'>('PDF');
  const [landmark, setLandmark] = useState<SafeLandmark>('Library');
  const [isExamEssential, setIsExamEssential] = useState(false);

  // RE-cruit specific
  const [teammatesNeeded, setTeammatesNeeded] = useState(2);
  const [eventDate, setEventDate] = useState('March 15, 2026 • 9:00 AM');
  const [skillsLookingFor, setSkillsLookingFor] = useState<string[]>(['React / Frontend', 'UI/UX (Figma)']);
  const [customSkillInput, setCustomSkillInput] = useState('');

  // Image selection
  const [selectedImage, setSelectedImage] = useState(PRESET_IMAGES['re-use'][0]);

  // AI Price Valuator
  const [showValuator, setShowValuator] = useState(false);
  const [originalMRP, setOriginalMRP] = useState('1200');
  const [aiResult, setAiResult] = useState<ReturnType<typeof evaluateItemPrice> | null>(null);

  // Handle category change
  const handleCategoryChange = (newCat: 're-use' | 're-ad' | 're-cruit' | 're-fund') => {
    setCategory(newCat);
    setSelectedImage(PRESET_IMAGES[newCat][0]);

    if (newCat === 're-ad') {
      setIsFree(true);
      setPrice('0');
    } else if (newCat === 're-cruit') {
      setIsFree(true);
      setPrice('0');
    } else if (newCat === 're-use') {
      setIsFree(false);
      setPrice('450');
    } else if (newCat === 're-fund') {
      setIsFree(false);
      setPrice('350');
      setEventDate('March 20, 2026 • 6:00 PM');
    }
  };

  const handleToggleSkill = (skill: string) => {
    if (skillsLookingFor.includes(skill)) {
      setSkillsLookingFor(skillsLookingFor.filter((s) => s !== skill));
    } else {
      setSkillsLookingFor([...skillsLookingFor, skill]);
    }
  };

  const handleAddCustomSkill = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    if (customSkillInput.trim() && !skillsLookingFor.includes(customSkillInput.trim())) {
      setSkillsLookingFor([...skillsLookingFor, customSkillInput.trim()]);
      setCustomSkillInput('');
    }
  };

  const handleRunAiValuation = () => {
    const mrp = parseFloat(originalMRP) || 1000;
    const result = evaluateItemPrice(mrp, condition, category, isRarelyUsed, 'medium');
    setAiResult(result);
    if (category !== 're-ad' && category !== 're-cruit') {
      setPrice(result.recommendedPrice.toString());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    let karmaBonus = 0;
    if (category === 're-ad' && isFree) {
      karmaBonus = 10; // +10 points for free study notes
    } else if (isFree) {
      karmaBonus = 15; // +15 points for free giveaway
    }

    const finalPrice = isFree || category === 're-cruit' ? 0 : parseFloat(price) || 0;

    onSubmit(
      {
        title: title.trim(),
        description: description.trim(),
        category,
        price: finalPrice,
        isFree: isFree || finalPrice === 0,
        isRarelyUsed: category === 're-use' ? isRarelyUsed : false,
        condition,
        studyNotesFormat: category === 're-ad' ? studyNotesFormat : undefined,
        eventDate: category === 're-cruit' || category === 're-fund' ? eventDate : undefined,
        teammatesNeeded: category === 're-cruit' ? teammatesNeeded : undefined,
        skillsLookingFor: category === 're-cruit' ? skillsLookingFor : undefined,
        landmark,
        isExamEssential,
        image: selectedImage,
        tags: [
          category === 're-use'
            ? 'Electronics'
            : category === 're-ad'
            ? 'Study Notes'
            : category === 're-cruit'
            ? 'Teammate'
            : 'Pass',
          landmark,
        ],
      },
      karmaBonus
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#061224] border border-sky-800/80 rounded-3xl shadow-2xl shadow-sky-950 overflow-hidden my-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sky-900/60 bg-gradient-to-r from-sky-950/60 via-[#061224] to-purple-950/40">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-300">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Post on RExchange
              </h2>
              <p className="text-xs text-sky-400/70 font-medium">
                Choose one of our 4 campus pillars to list your resource
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-sky-400/80 hover:text-white hover:bg-sky-900/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto scrollbar-thin scrollbar-thumb-sky-800">
          {/* 1. Category Selection (4 Brand Pillars) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-2">
              Select RExchange Category Pillar *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATEGORIES_DATA.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id as any)}
                    className={`flex flex-col items-start p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-sky-500/20 border-sky-400 ring-2 ring-sky-400/30 text-white'
                        : 'bg-[#08152e] border-sky-900/60 text-sky-300/70 hover:bg-sky-900/30 hover:text-white'
                    }`}
                  >
                    <span className="text-base mb-1">{cat.icon}</span>
                    <span className="font-bold text-xs text-white">{cat.label}</span>
                    <span className="text-[10px] text-sky-400/60 leading-tight mt-0.5 line-clamp-2">
                      {cat.tagline}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reward Highlight Notice */}
          {category === 're-ad' && (
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-2xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Gift className="w-5 h-5 text-emerald-400 flex-shrink-0 animate-bounce" />
                <div className="text-xs">
                  <span className="font-bold text-emerald-300">
                    Free Study Notes Rule:
                  </span>
                  <p className="text-emerald-400/80">
                    All study notes are free (₹0) for students. You will earn{' '}
                    <strong className="text-emerald-300 font-extrabold">+10 Karma Trust Points</strong>!
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                +10 PTS
              </span>
            </div>
          )}

          {/* 2. Title & Description */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5">
                {category === 're-cruit' ? 'Event / Team Name *' : 'Listing Title *'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  category === 're-use'
                    ? 'e.g. Casio fx-991CW Calculator with Cover'
                    : category === 're-ad'
                    ? 'e.g. DSA Complete Handwritten Notes (PDF)'
                    : category === 're-cruit'
                    ? 'e.g. HackSRM 2026 - Looking for UI Designer & React Lead'
                    : 'e.g. Milan 2026 Pro-Show VIP Pass (Day 2)'
                }
                className="w-full bg-[#08152e] border border-sky-900/70 focus:border-sky-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-sky-500/40 focus:outline-none focus:ring-1 focus:ring-sky-400/30"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5">
                {category === 're-cruit' ? 'Description of Project & Vision *' : 'Description & Condition Details *'}
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  category === 're-cruit'
                    ? 'Describe what you are building, the hackathon track, and what kind of teammate would be the best fit...'
                    : 'Describe the condition, usage duration, reason for selling, and what is included...'
                }
                className="w-full bg-[#08152e] border border-sky-900/70 focus:border-sky-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-sky-500/40 focus:outline-none focus:ring-1 focus:ring-sky-400/30 resize-none"
              />
            </div>
          </div>

          {/* 3. Category-Specific Fields */}
          {/* RE-cruit Fields */}
          {category === 're-cruit' && (
            <div className="bg-purple-950/20 border border-purple-800/40 rounded-2xl p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-purple-300 mb-1">
                    👥 Teammates Needed
                  </label>
                  <select
                    value={teammatesNeeded}
                    onChange={(e) => setTeammatesNeeded(parseInt(e.target.value))}
                    className="w-full bg-[#08152e] border border-purple-800/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value={1}>1 Teammate</option>
                    <option value={2}>2 Teammates</option>
                    <option value={3}>3 Teammates</option>
                    <option value={4}>4+ Squad</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-300 mb-1">
                    📅 Event Date / Meetup Schedule
                  </label>
                  <input
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. March 14, 2026 • 9:00 AM"
                    className="w-full bg-[#08152e] border border-purple-800/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Skills looking for */}
              <div>
                <label className="block text-xs font-bold text-purple-300 mb-1.5">
                  Looking For Skills & Roles (Click to Toggle)
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {SUGGESTED_SKILLS.map((skill) => {
                    const isSelected = skillsLookingFor.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleToggleSkill(skill)}
                        className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all ${
                          isSelected
                            ? 'bg-purple-500 text-white font-bold shadow-md shadow-purple-500/30'
                            : 'bg-[#08152e] text-purple-300/80 border border-purple-800/50 hover:bg-purple-900/30'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}
                        {skill}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSkillInput}
                    onChange={(e) => setCustomSkillInput(e.target.value)}
                    onKeyDown={handleAddCustomSkill}
                    placeholder="Add custom skill or instrument..."
                    className="flex-1 bg-[#08152e] border border-purple-800/60 rounded-xl px-3 py-1.5 text-xs text-white placeholder-purple-400/40 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomSkill}
                    className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* RE-ad Fields */}
          {category === 're-ad' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-emerald-300 mb-1">
                  Format Type
                </label>
                <select
                  value={studyNotesFormat}
                  onChange={(e) => setStudyNotesFormat(e.target.value as any)}
                  className="w-full bg-[#08152e] border border-emerald-800/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="PDF">Digital PDF (Handwritten/Typed)</option>
                  <option value="Physical">Physical Spiral Binder / Textbook</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-300 mb-1">
                  Condition Rating
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as any)}
                  className="w-full bg-[#08152e] border border-emerald-800/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="New">New (Verified Color Scans)</option>
                  <option value="Good">Good (Readable & Complete)</option>
                  <option value="Fair">Fair (Standard Scans)</option>
                </select>
              </div>
            </div>
          )}

          {/* RE-use & RE-fund Pricing and Valuator */}
          {category !== 're-cruit' && category !== 're-ad' && (
            <div className="bg-[#08152e] border border-sky-900/60 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                  <span>Price (in ₹ INR)</span>
                </label>

                {/* AI Price Valuator Toggle */}
                <button
                  type="button"
                  onClick={() => setShowValuator(!showValuator)}
                  className="flex items-center gap-1 text-[11px] font-bold text-cyan-300 hover:text-white bg-cyan-950/60 border border-cyan-500/40 px-2.5 py-1 rounded-lg transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" />
                  <span>{showValuator ? 'Hide AI Valuator' : 'Ask AI Fair Price'}</span>
                </button>
              </div>

              {/* Price Input & Free Giveaway Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-sm font-bold text-sky-400">
                    ₹
                  </span>
                  <input
                    type="number"
                    disabled={isFree}
                    value={isFree ? '0' : price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Enter amount in Rupees"
                    className={`w-full bg-[#040c1a] border border-sky-800/70 rounded-xl pl-8 pr-3 py-2 text-sm text-white font-bold focus:outline-none ${
                      isFree ? 'opacity-50 cursor-not-allowed' : 'focus:border-sky-400'
                    }`}
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer bg-[#040c1a] border border-sky-900/70 hover:border-emerald-500/50 p-2 rounded-xl transition-colors">
                  <input
                    type="checkbox"
                    checked={isFree}
                    onChange={(e) => {
                      setIsFree(e.target.checked);
                      if (e.target.checked) setPrice('0');
                    }}
                    className="w-4 h-4 rounded text-emerald-500 accent-emerald-500"
                  />
                  <span className="text-xs font-bold text-emerald-300 flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5" />
                    <span>Mark as Free Giveaway (+15 pts)</span>
                  </span>
                </label>
              </div>

              {/* Inline AI Price Valuator Tool */}
              {showValuator && (
                <div className="mt-3 p-3 bg-sky-950/40 border border-cyan-500/40 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-cyan-200">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      Campus AI Price Estimator
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-sky-300/80 text-[10px]">Original MRP (₹):</span>
                      <input
                        type="number"
                        value={originalMRP}
                        onChange={(e) => setOriginalMRP(e.target.value)}
                        className="w-full bg-[#040c1a] border border-sky-800 rounded-lg px-2 py-1 text-white text-xs"
                      />
                    </div>

                    <div>
                      <span className="text-sky-300/80 text-[10px]">Condition:</span>
                      <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value as any)}
                        className="w-full bg-[#040c1a] border border-sky-800 rounded-lg px-2 py-1 text-white text-xs"
                      >
                        <option value="New">New</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRunAiValuation}
                    className="w-full py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 rounded-lg text-xs font-bold"
                  >
                    Calculate Recommended Price
                  </button>

                  {aiResult && (
                    <div className="bg-[#030914] p-2.5 rounded-lg border border-cyan-800/60 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-sky-300">Suggested Price:</span>
                        <span className="text-emerald-300 text-sm font-extrabold">
                          ₹{aiResult.recommendedPrice}
                        </span>
                      </div>
                      <p className="text-[11px] text-sky-400/80 mt-1">
                        {aiResult.reasoning[0]}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Condition & Rarely Used Badges for RE-use */}
              {category === 're-use' && (
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-sky-300">
                    <input
                      type="checkbox"
                      checked={isRarelyUsed}
                      onChange={(e) => setIsRarelyUsed(e.target.checked)}
                      className="w-4 h-4 rounded text-sky-500 accent-sky-500"
                    />
                    <span className="font-bold">Highlight as "Rarely Used"</span>
                  </label>

                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-sky-400/70">Condition:</span>
                    <select
                      value={condition}
                      onChange={(e) => setCondition(e.target.value as any)}
                      className="bg-[#040c1a] border border-sky-800 rounded-lg px-2 py-1 text-xs text-white"
                    >
                      <option value="New">New</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. Safe Campus Landmark Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                On-Campus Safe Meeting Landmark *
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Quad Verified
              </span>
            </label>
            <select
              value={landmark}
              onChange={(e) => setLandmark(e.target.value as SafeLandmark)}
              className="w-full bg-[#08152e] border border-sky-900/70 focus:border-sky-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
            >
              {SAFE_LANDMARKS.map((lm) => (
                <option key={lm} value={lm}>
                  📍 {lm} (Verified Safe Quad Spot)
                </option>
              ))}
            </select>
          </div>

          {/* 5. Image Preset Picker */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-sky-400" />
              Select Photo Thumbnail
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(PRESET_IMAGES[category] || PRESET_IMAGES['re-use']).map((imgUrl, idx) => {
                const isSelected = selectedImage === imgUrl;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                      isSelected
                        ? 'border-sky-400 ring-2 ring-sky-400/40 scale-105'
                        : 'border-sky-900/60 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {isSelected && (
                      <div className="absolute top-1 right-1 bg-sky-500 rounded-full p-0.5 text-white">
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exam Mode Tag Toggle */}
          <label className="flex items-center gap-2 cursor-pointer bg-gradient-to-r from-cyan-950/30 to-purple-950/30 border border-cyan-900/40 p-3 rounded-2xl">
            <input
              type="checkbox"
              checked={isExamEssential}
              onChange={(e) => setIsExamEssential(e.target.checked)}
              className="w-4 h-4 rounded text-cyan-500 accent-cyan-500"
            />
            <div className="text-xs">
              <span className="font-bold text-cyan-200 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                Tag as "E Mode" Exam Essential
              </span>
              <p className="text-cyan-400/70 text-[11px]">
                Helps batchmates studying during mid-sem and end-sem exams find this quickly.
              </p>
            </div>
          </label>

          {/* Submit CTA */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-sky-900/60">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-sky-400 hover:text-white transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-sky-500/25 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Resource</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
