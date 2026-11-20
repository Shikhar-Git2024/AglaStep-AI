import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, CheckCircle2 } from 'lucide-react';

export default function DsaListPage() {
  const problems = [
    { slug: 'two-sum', title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays & Hashing', solved: true },
    { slug: 'lru-cache', title: 'LRU Cache Design', difficulty: 'Medium', topic: 'Linked List / Hash Map', solved: false },
    { slug: 'course-schedule', title: 'Course Schedule (Topological Sort)', difficulty: 'Medium', topic: 'Graphs', solved: false },
    { slug: 'word-break', title: 'Word Break (Dynamic Programming)', difficulty: 'Medium', topic: 'Dynamic Programming', solved: true },
    { slug: 'median-two-sorted-arrays', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', topic: 'Binary Search', solved: false }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-DS01 · CODING LIBRARY</span>
          <h1 className="text-2xl font-black text-navy-800 mt-1">High-Frequency Placement Problems</h1>
          <p className="text-xs text-navy-800/60 mt-1">
            Carefully curated problem library with multi-language starter code and instant test runners.
          </p>
        </div>
        <div className="px-3.5 py-1.5 bg-ivory-300 border border-navy-800/10 text-navy-800 rounded-full text-xs font-bold">
          Solved: <span className="text-teal-brand">2/5</span>
        </div>
      </div>

      <div className="bg-white border border-navy-800/10 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="bg-ivory-100 text-[10px] font-extrabold uppercase tracking-wider text-navy-800/60 border-b border-navy-800/10">
            <tr>
              <th className="p-4">Status</th>
              <th className="p-4">Problem Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Difficulty</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-800/10">
            {problems.map(p => (
              <tr key={p.slug} className="hover:bg-ivory-50 transition-colors">
                <td className="p-4 font-bold">
                  {p.solved ? (
                    <span className="text-emerald-600 flex items-center gap-1">✓ Solved</span>
                  ) : (
                    <span className="text-navy-800/40">○ To Do</span>
                  )}
                </td>
                <td className="p-4 font-bold text-navy-800">{p.title}</td>
                <td className="p-4 text-navy-800/70">{p.topic}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    p.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-800' :
                    p.difficulty === 'Medium' ? 'bg-amber-100 text-amber-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {p.difficulty}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <Link
                    to={`/dsa/${p.slug}`}
                    className="px-4 py-1.5 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-lg shadow-sm transition-all inline-block"
                  >
                    Solve →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
