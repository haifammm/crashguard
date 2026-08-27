import React from 'react';
import { ScanLine, RotateCcw, Flame, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const QuickActionsBar: React.FC = () => {
  const { setCurrentTab, startCodeBlue, runScanVerification, activeCodeBlue } = useCrashFlow();

  return (
    <div className="bg-gradient-to-r from-brand-dark via-brand-deep to-brand-medium rounded-3xl p-6 text-white shadow-purple-md border border-brand-lightPink/20 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-brand-lightPink border border-white/20 shadow-inner">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-white">Quick Resuscitation Actions</h3>
          <p className="text-xs text-brand-lightPink/80">Execute simulated hardware routines & automated replenishment</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
        {/* Action 1: Scan Item */}
        <button
          onClick={() => {
            setCurrentTab('verification');
            runScanVerification('correct');
          }}
          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white rounded-xl text-xs font-bold border border-white/20 transition-all active:scale-95 shadow-sm"
        >
          <ScanLine className="w-4 h-4 text-brand-lightPink" />
          <span>Simulate Scan</span>
        </button>

        {/* Action 2: Restock Cart */}
        <button
          onClick={() => setCurrentTab('restocking')}
          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-lightPink hover:bg-white text-brand-dark rounded-xl text-xs font-extrabold transition-all active:scale-95 shadow-sm"
        >
          <RotateCcw className="w-4 h-4 text-brand-dark" />
          <span>Restock Cart</span>
        </button>

        {/* Action 3: Start Code Blue */}
        <button
          onClick={() => startCodeBlue('02')}
          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl text-xs font-black transition-all active:scale-95 shadow-lg animate-pulse"
        >
          <Flame className="w-4 h-4 fill-white" />
          <span>{activeCodeBlue ? 'Resume Code Blue' : 'Start Code Blue'}</span>
        </button>
      </div>
    </div>
  );
};
