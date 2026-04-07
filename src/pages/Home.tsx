import React, { useState } from 'react';
import { ProblemInput } from '../components/ProblemInput';
import { SolutionViewer } from '../components/SolutionViewer';
import { generateSolution } from '../lib/llm';

const MODELS = [
    { id: 'qwen/qwen3.6-plus:free', name: 'Qwen 3.6 Plus (Free)' },

  { id: 'qwen/qwen3.6-plus:free', name: 'Gemma 4 31B' },
  { id: 'anthropic/claude-3-haiku', name: 'Claude Haiku' },
  { id: 'meta-llama/llama-3.3-70b-instruct', name: 'Llama 3.3 70B' },
];

export const Home: React.FC = () => {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openrouter_key') || '');
  const [model, setModel] = useState('qwen/qwen3.6-plus:free');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [solution, setSolution] = useState<any>(null);

  const solve = async (text: string) => {
    if (!apiKey) { setError('Set your OpenRouter key above'); return; }
    setLoading(true); setError(null);
    try {
      const sol = await generateSolution(text, apiKey, model);
      setSolution(sol);
    } catch (e: any) { setError(e.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto mt-8">
        <h1 className="text-2xl font-bold mb-6 text-center">JEE Math Solver</h1>
        <div className="bg-white p-4 rounded-lg shadow space-y-3 mb-4">
          <input value={apiKey} onChange={e => { setApiKey(e.target.value); localStorage.setItem('openrouter_key', e.target.value); }} placeholder="sk-or-... (OpenRouter API key)" className="w-full p-2 border rounded" type="password" />
          <select value={model} onChange={e => setModel(e.target.value)} className="w-full p-2 border rounded">
            {MODELS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <ProblemInput onSubmit={solve} loading={loading} />
          {error && <div className="mt-3 p-2 bg-red-50 text-red-700 rounded text-sm">{error}</div>}
          {solution && <SolutionViewer tree={solution} />}
        </div>
      </div>
    </div>
  );
};