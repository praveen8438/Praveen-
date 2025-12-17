import React, { useState } from 'react';
import { Eye, EyeOff, ShieldCheck, ShieldAlert, Check, X } from 'lucide-react';
import { analyzePassword } from '../utils/securityUtils';

const PasswordChecker: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const analysis = analyzePassword(password);

  const getColor = (score: number) => {
    if (score <= 1) return 'bg-red-500';
    if (score <= 3) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getWidth = (score: number) => {
    return `${(score / 5) * 100}%`;
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-500/10 rounded-lg">
          <ShieldCheck className="w-8 h-8 text-blue-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Password Strength Sentinel</h2>
          <p className="text-slate-400 text-sm">Test your password's resilience against brute-force attacks.</p>
        </div>
      </div>

      <div className="relative mb-6">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a password to test..."
          className="w-full bg-slate-900 border border-slate-700 rounded-lg py-4 px-5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <button
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {password && (
        <div className="space-y-6">
          {/* Strength Meter */}
          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-slate-400 text-sm font-medium">Strength Assessment</span>
              <span className={`text-lg font-bold ${
                analysis.strength === 'Weak' ? 'text-red-400' :
                analysis.strength === 'Medium' ? 'text-yellow-400' :
                'text-green-400'
              }`}>
                {analysis.strength}
              </span>
            </div>
            <div className="h-3 w-full bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ease-out ${getColor(analysis.score)}`}
                style={{ width: getWidth(analysis.score) }}
              />
            </div>
          </div>

          {/* Requirements List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RequirementItem met={analysis.length} label="At least 12 characters" />
            <RequirementItem met={analysis.hasUpper} label="Uppercase letters (A-Z)" />
            <RequirementItem met={analysis.hasLower} label="Lowercase letters (a-z)" />
            <RequirementItem met={analysis.hasNumber} label="Numbers (0-9)" />
            <RequirementItem met={analysis.hasSpecial} label="Special characters (!@#$)" />
          </div>

          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex gap-3 items-start">
            <ShieldAlert className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-200/80">
              <strong>Security Tip:</strong> Never use this tool with your <em>actual</em> banking or email passwords. Use it to test patterns or generate new ideas.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const RequirementItem: React.FC<{ met: boolean; label: string }> = ({ met, label }) => (
  <div className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
    met ? 'bg-green-500/10 border-green-500/20' : 'bg-slate-700/50 border-slate-700'
  }`}>
    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
      met ? 'bg-green-500 text-slate-900' : 'bg-slate-600 text-slate-400'
    }`}>
      {met ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
    </div>
    <span className={`text-sm ${met ? 'text-green-200' : 'text-slate-400'}`}>{label}</span>
  </div>
);

export default PasswordChecker;