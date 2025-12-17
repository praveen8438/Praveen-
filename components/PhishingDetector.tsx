import React, { useState } from 'react';
import { Search, AlertTriangle, Shield, CheckCircle, BrainCircuit, Loader2 } from 'lucide-react';
import { analyzeUrlLocal } from '../utils/securityUtils';
import { analyzeUrlWithGemini } from '../services/geminiService';
import { LocalUrlAnalysis, AiUrlAnalysis } from '../types';

const PhishingDetector: React.FC = () => {
  const [url, setUrl] = useState('');
  const [localResult, setLocalResult] = useState<LocalUrlAnalysis | null>(null);
  const [aiResult, setAiResult] = useState<AiUrlAnalysis | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = () => {
    if (!url) return;
    setLocalResult(analyzeUrlLocal(url));
    setAiResult(null); // Reset AI result on new analysis
    setError(null);
  };

  const handleAiScan = async () => {
    if (!url) return;
    setLoadingAi(true);
    setError(null);
    try {
      const result = await analyzeUrlWithGemini(url);
      setAiResult(result);
    } catch (err) {
      setError("AI Analysis failed. Please try again.");
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-500/10 rounded-lg">
          <Search className="w-8 h-8 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Phishing Link Scanner</h2>
          <p className="text-slate-400 text-sm">Detect suspicious URLs using heuristic analysis and AI.</p>
        </div>
      </div>

      <div className="flex gap-2 mb-8">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a suspicious URL here (e.g., http://secure-login.bank-update.com)"
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg py-3 px-5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
        />
        <button
          onClick={handleAnalyze}
          className="bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg shadow-purple-900/20"
        >
          Scan
        </button>
      </div>

      {localResult && (
        <div className="space-y-6 animate-fade-in">
          {/* Local Analysis Result */}
          <div className={`p-5 rounded-lg border ${
            localResult.isSuspicious 
              ? 'bg-red-500/10 border-red-500/30' 
              : 'bg-green-500/10 border-green-500/30'
          }`}>
            <div className="flex items-center gap-4 mb-4">
              {localResult.isSuspicious ? (
                <AlertTriangle className="w-10 h-10 text-red-500" />
              ) : (
                <Shield className="w-10 h-10 text-green-500" />
              )}
              <div>
                <h3 className={`text-lg font-bold ${localResult.isSuspicious ? 'text-red-400' : 'text-green-400'}`}>
                  {localResult.isSuspicious ? 'Suspicious URL Detected' : 'No Obvious Threats Detected'}
                </h3>
                <p className="text-slate-300 text-sm">
                  Risk Score: <span className="font-mono">{localResult.riskScore}/100</span>
                </p>
              </div>
            </div>

            {localResult.flags.length > 0 && (
              <div className="mt-3 bg-slate-900/50 p-3 rounded text-sm text-slate-300">
                <p className="font-semibold mb-2 text-slate-400 uppercase text-xs tracking-wider">Flags Raised:</p>
                <ul className="list-disc pl-4 space-y-1">
                  {localResult.flags.map((flag, idx) => (
                    <li key={idx}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* AI Analysis Section */}
          <div className="border-t border-slate-700 pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <BrainCircuit className="text-blue-400" />
                Deep AI Analysis
              </h3>
              {!aiResult && !loadingAi && (
                <button
                  onClick={handleAiScan}
                  className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-full transition-colors flex items-center gap-2"
                >
                  Analyze with Gemini
                </button>
              )}
            </div>

            {loadingAi && (
              <div className="flex flex-col items-center justify-center py-8 text-slate-400">
                <Loader2 className="w-8 h-8 animate-spin mb-2 text-blue-500" />
                <p>Consulting Gemini AI...</p>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-500/10 text-red-400 text-sm rounded border border-red-500/20">
                {error}
              </div>
            )}

            {aiResult && (
              <div className="bg-slate-900 rounded-lg p-5 border border-slate-700">
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                    aiResult.riskLevel === 'Safe' ? 'bg-green-500/20 text-green-400' :
                    aiResult.riskLevel === 'Low' ? 'bg-blue-500/20 text-blue-400' :
                    aiResult.riskLevel === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    AI Verdict: {aiResult.riskLevel}
                  </span>
                </div>
                
                <p className="text-slate-300 mb-4 leading-relaxed">
                  {aiResult.explanation}
                </p>

                <div className="space-y-2">
                  {aiResult.indicators.map((indicator, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-slate-400">
                      <CheckCircle className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                      <span>{indicator}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhishingDetector;