import React, { useState } from 'react';
import { Shield, Lock, FileText } from 'lucide-react';
import PasswordChecker from './components/PasswordChecker';
import PhishingDetector from './components/PhishingDetector';
import ProjectInfo from './components/ProjectInfo';

enum Tab {
  PASSWORD = 'password',
  PHISHING = 'phishing',
  INFO = 'info',
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.PASSWORD);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              CyberGuard
            </span>
          </div>
          
          <nav className="flex gap-1 bg-slate-800 p-1 rounded-lg">
            <NavButton 
              active={activeTab === Tab.PASSWORD} 
              onClick={() => setActiveTab(Tab.PASSWORD)}
              icon={<Lock size={16} />}
              label="Passwords"
            />
            <NavButton 
              active={activeTab === Tab.PHISHING} 
              onClick={() => setActiveTab(Tab.PHISHING)}
              icon={<Shield size={16} />}
              label="Phishing"
            />
            <NavButton 
              active={activeTab === Tab.INFO} 
              onClick={() => setActiveTab(Tab.INFO)}
              icon={<FileText size={16} />}
              label="About"
            />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="animate-fade-in-up">
          {activeTab === Tab.PASSWORD && <PasswordChecker />}
          {activeTab === Tab.PHISHING && <PhishingDetector />}
          {activeTab === Tab.INFO && <ProjectInfo />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 mt-auto bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} CyberGuard Educational Toolkit.</p>
          <p className="mt-2">Built with React, TypeScript & Gemini AI.</p>
        </div>
      </footer>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-md' 
        : 'text-slate-400 hover:text-white hover:bg-slate-700'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default App;