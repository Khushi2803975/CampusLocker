import React, { useState } from 'react';
import { evaluateItemPrice, ValuationResult } from '../utils/aiPriceAssistant';
import { ItemCondition, SafeLandmark } from '../types';
import { SAFE_LANDMARKS } from '../data/mockListings';
import {
  X,
  Sparkles,
  Calculator,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface AIPriceCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIPriceCalculatorModal: React.FC<AIPriceCalculatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const [category, setCategory] = useState<'re-use' | 're-ad' | 're-fund'>('re-use');
  const [originalPrice, setOriginalPrice] = useState('1500');
  const [condition, setCondition] = useState<ItemCondition>('New');
  const [isRarelyUsed, setIsRarelyUsed] = useState(true);
  const [urgency, setUrgency] = useState<'high' | 'medium' | 'low'>('medium');
  const [result, setResult] = useState<ValuationResult | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const mrp = parseFloat(originalPrice) || 1000;
    const res = evaluateItemPrice(mrp, condition, category as any, isRarelyUsed, urgency);
    setResult(res);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#061224] border border-cyan-500/50 rounded-3xl shadow-2xl overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sky-900/60 bg-gradient-to-r from-cyan-950/80 via-[#061224] to-blue-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Campus AI Price Valuator
              </h2>
              <p className="text-xs text-cyan-300/70 font-medium">
                Fair valuation model trained on SRM campus peer exchange rates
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

        {/* Body */}
        <div className="p-6 space-y-4">
          <form onSubmit={handleCalculate} className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setCategory('re-use')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  category === 're-use'
                    ? 'bg-sky-500/30 text-white border-sky-400'
                    : 'bg-[#08152e] text-sky-400 border-sky-900'
                }`}
              >
                🔌 Electronics & Gear
              </button>
              <button
                type="button"
                onClick={() => setCategory('re-ad')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  category === 're-ad'
                    ? 'bg-emerald-500/30 text-white border-emerald-400'
                    : 'bg-[#08152e] text-emerald-400 border-sky-900'
                }`}
              >
                📚 Notes & Books
              </button>
              <button
                type="button"
                onClick={() => setCategory('re-fund')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  category === 're-fund'
                    ? 'bg-amber-500/30 text-white border-amber-400'
                    : 'bg-[#08152e] text-amber-400 border-sky-900'
                }`}
              >
                🎟️ Event Tickets
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-sky-300 mb-1">
                  Original Retail MRP (in ₹) *
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-xs font-bold text-sky-400">
                    ₹
                  </span>
                  <input
                    type="number"
                    required
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    className="w-full bg-[#08152e] border border-sky-800 rounded-xl pl-7 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-sky-300 mb-1">
                  Condition
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as any)}
                  className="w-full bg-[#08152e] border border-sky-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="New">New (Barely touched)</option>
                  <option value="Good">Good (Minor usage)</option>
                  <option value="Fair">Fair (Noticeable usage)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-sky-300">
                <input
                  type="checkbox"
                  checked={isRarelyUsed}
                  onChange={(e) => setIsRarelyUsed(e.target.checked)}
                  className="w-4 h-4 rounded text-cyan-500 accent-cyan-500"
                />
                <span>Rarely Used (Preserved campus value)</span>
              </label>

              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all flex items-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Evaluate Price</span>
              </button>
            </div>
          </form>

          {/* AI Result Card */}
          {result && (
            <div className="p-4 bg-gradient-to-br from-cyan-950/50 via-[#061834] to-[#040c1a] border border-cyan-500/50 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-cyan-300">
                    AI Recommended Fair Resale Price
                  </span>
                  <div className="text-2xl font-black text-white flex items-center gap-1 mt-0.5">
                    <span className="text-cyan-400 text-base">₹</span>
                    <span>{result.recommendedPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-sky-400">Campus Fair Range</span>
                  <p className="text-xs font-bold text-emerald-300">
                    ₹{result.priceRange.min} - ₹{result.priceRange.max}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-cyan-900/60 text-xs">
                {result.reasoning.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-sky-200/90 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
