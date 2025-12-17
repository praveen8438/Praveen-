import React from 'react';
import { BookOpen, Code, Terminal, FileText } from 'lucide-react';

const ProjectInfo: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto p-8 text-slate-300">
      <div className="border-b border-slate-700 pb-6 mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Project Documentation</h1>
        <p className="text-slate-400">Cyber Security Toolkit - Beginner Friendly Project</p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-400" />
            Project Objective
          </h2>
          <p className="leading-relaxed">
            The goal of this project is to create a beginner-friendly cybersecurity tool that helps users understand the importance of strong passwords and how to identify potential phishing attempts. It bridges the gap between theoretical security concepts and practical application using modern web technologies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
            <Code className="w-5 h-5 text-purple-400" />
            Tools & Technologies
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <TechItem name="React 18" desc="Frontend UI Library" />
            <TechItem name="TypeScript" desc="Type Safety & Logic" />
            <TechItem name="Tailwind CSS" desc="Utility-first Styling" />
            <TechItem name="Gemini API" desc="AI-Powered Analysis" />
            <TechItem name="Lucide React" desc="Iconography" />
            <TechItem name="RegEx" desc="Pattern Matching" />
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-green-400" />
            How It Works
          </h2>
          <div className="bg-slate-900 rounded-lg p-4 border border-slate-700 font-mono text-sm space-y-4">
            <div>
              <p className="text-green-400 font-bold mb-1"># Password Checker</p>
              <p>Evaluates strings against a set of regex rules (Length > 12, Upper, Lower, Numbers, Symbols) to calculate entropy.</p>
            </div>
            <div>
              <p className="text-purple-400 font-bold mb-1"># Phishing Detector</p>
              <p>Parses URLs for red flags like non-HTTPS protocols, IP addresses, and suspicious keywords. Optional AI layer provides deep context.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-yellow-400" />
            Disclaimer
          </h2>
          <p className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-lg text-yellow-200/80 text-sm">
            This tool is for educational purposes only. Do not rely solely on this tool for high-stakes security decisions. Never enter real, active passwords into any online checker.
          </p>
        </section>
      </div>
    </div>
  );
};

const TechItem: React.FC<{ name: string; desc: string }> = ({ name, desc }) => (
  <li className="flex items-center justify-between p-3 bg-slate-800 rounded border border-slate-700">
    <span className="font-semibold text-white">{name}</span>
    <span className="text-xs text-slate-500">{desc}</span>
  </li>
);

export default ProjectInfo;