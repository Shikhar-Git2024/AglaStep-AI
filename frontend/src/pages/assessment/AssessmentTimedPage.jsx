import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock } from 'lucide-react';

export default function AssessmentTimedPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const handleSubmit = () => {
    navigate(`/assessment/results/${id || 'oa_amazon_01'}`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-navy-800/10 pb-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-AS02 · TIMED EXAM</span>
            <h2 className="text-lg font-black text-navy-800 mt-0.5">Amazon OA Round 1 Simulator</h2>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-300 text-amber-800 text-xs font-mono font-bold rounded-xl">
            <Clock className="w-3.5 h-3.5" />
            <span>44:18 Left</span>
          </div>
        </div>

        <div className="p-4 bg-ivory-100 rounded-2xl border border-navy-800/10 space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy-800/60">Question 3 of 15 · Dynamic Programming</span>
          <p className="text-sm font-bold text-navy-800">
            Given an array representing house values, which recurrence relation determines the maximum loot without robbing two adjacent houses?
          </p>
        </div>

        <div className="space-y-3">
          {[
            'dp[i] = max(dp[i-1], dp[i-2] + nums[i])',
            'dp[i] = dp[i-1] + dp[i-2]',
            'dp[i] = min(dp[i-1], nums[i])',
            'dp[i] = max(nums[i], dp[i-1] * nums[i])'
          ].map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-full text-left p-4 rounded-xl border text-xs font-bold transition-all ${
                selected === i
                  ? 'border-teal-brand bg-teal-light text-navy-800'
                  : 'border-navy-800/15 bg-white text-navy-800/80 hover:border-navy-800/30'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-navy-800/10">
          <button
            type="button"
            className="text-xs font-bold text-navy-800/60 hover:text-navy-800"
          >
            Skip for Later
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            Submit Answer & Finish Test →
          </button>
        </div>
      </div>
    </div>
  );
}
