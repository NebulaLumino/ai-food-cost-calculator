'use client';

import { useState } from 'react';

export default function FoodCostCalculatorPage() {
  const [form, setForm] = useState({
    ingredientCosts: '',
    recipeYield: '',
    targetFoodCostPercent: '',
    competitivePriceRange: '',
    targetMargin: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const renderMarkdown = (text: string) => {
    return text
      .replace(/##\s+(.*)/g, '<h2 class="text-amber-400 font-bold text-base mt-5 mb-2 uppercase tracking-wide">$1</h2>')
      .replace(/###\s+(.*)/g, '<h3 class="text-white font-semibold text-sm mt-3 mb-1">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
      .replace(/\n\n/g, '</p><p class="text-gray-300 my-3">')
      .replace(/\n/g, '<br/>');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-amber-500/20 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-xl">💰</div>
          <div>
            <h1 className="text-lg font-bold text-white">AI Food Cost Calculator & Pricing Report</h1>
            <p className="text-xs text-gray-400">Menu pricing strategy and margin analysis</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-gray-900/60 border border-amber-500/20 rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-4">Cost & Pricing Inputs</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Total Ingredient Cost per Plate ($)</label>
                  <input name="ingredientCosts" type="number" step="0.01" value={form.ingredientCosts} onChange={handleChange} required placeholder="e.g. 4.50" min="0.01" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Recipe Yield (servings)</label>
                  <input name="recipeYield" type="number" value={form.recipeYield} onChange={handleChange} required placeholder="e.g. 4" min="1" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none transition" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Target Food Cost %</label>
                  <select name="targetFoodCostPercent" value={form.targetFoodCostPercent} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none transition">
                    <option value="">Select target %...</option>
                    <option value="20">20% (Fine Dining)</option>
                    <option value="25">25% (Upscale)</option>
                    <option value="28">28% (Moderate)</option>
                    <option value="30">30% (Casual)</option>
                    <option value="32">32% (Fast Casual)</option>
                    <option value="35">35% (Budget/High Volume)</option>
                    <option value="40">40% (Very Low Price Point)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Competitive Price Range (menu)</label>
                  <select name="competitivePriceRange" value={form.competitivePriceRange} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none transition">
                    <option value="">Select range...</option>
                    <option value="$8-12">$8 - $12 (Budget / QSR)</option>
                    <option value="$12-18">$12 - $18 (Fast Casual)</option>
                    <option value="$18-25">$18 - $25 (Casual Dining)</option>
                    <option value="$25-35">$25 - $35 (Upscale / Bistro)</option>
                    <option value="$35-50">$35 - $50 (Fine Dining)</option>
                    <option value="$50-75">$50 - $75 (Premium Fine Dining)</option>
                    <option value="$75+">$75+ (Luxury / Tasting Menu)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Target Profit Margin</label>
                  <select name="targetMargin" value={form.targetMargin} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none transition">
                    <option value="">Select margin...</option>
                    <option value="5">5% (Low Margin / Volume)</option>
                    <option value="8">8% (Industry Average Low)</option>
                    <option value="10">10% (Industry Average)</option>
                    <option value="15">15% (Healthy Margin)</option>
                    <option value="18">18% (Strong Margin)</option>
                    <option value="20+">20%+ (Premium Positioning)</option>
                  </select>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 text-white font-semibold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2">
                  {loading ? (
                    <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" /></svg> Calculating...</>
                  ) : (
                    <>🧮 Calculate & Price Menu</>
                  )}
                </button>
              </form>
              {error && <p className="mt-3 text-red-400 text-sm bg-red-900/20 border border-red-500/30 rounded-lg px-3 py-2">{error}</p>}
            </div>
          </div>

          <div className="lg:col-span-3">
            {!result && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-amber-500/20 rounded-2xl bg-gray-900/30">
                <div className="text-5xl mb-4">🧾</div>
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Pricing Report Will Appear Here</h3>
                <p className="text-sm text-gray-500 max-w-xs">Enter ingredient costs and pricing targets to generate a complete food cost analysis.</p>
              </div>
            )}
            {loading && (
              <div className="flex flex-col items-center justify-center h-64">
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 border-4 border-amber-600/30 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-amber-400 text-sm font-medium">Calculating food costs & margins...</p>
                <p className="text-gray-500 text-xs mt-1">Analyzing pricing tiers and strategy</p>
              </div>
            )}
            {result && (
              <div className="bg-gray-900/60 border border-amber-500/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-amber-400">💰 Pricing Strategy Report</h3>
                  <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-gray-400 hover:text-white transition">📋 Copy</button>
                </div>
                <div className="prose prose-invert prose-sm max-w-none text-gray-300" dangerouslySetInnerHTML={{ __html: renderMarkdown(result) }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
