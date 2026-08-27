import React from 'react';
import { Layers, ArrowRight } from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { CrashCart3DView } from '../digitalTwin/CrashCart3DView';

export const DigitalTwinWidget: React.FC = () => {
  const { setCurrentTab, selectedCart } = useCrashFlow();

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F4EEF8] flex items-center justify-center text-[#3A105B]">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#3A105B]">Live Tracking</h2>
            <p className="text-xs text-[#3E3749]/70">Live view of {selectedCart.name}</p>
          </div>
        </div>

        <button
          onClick={() => setCurrentTab('digital_twin')}
          className="flex items-center gap-1 text-xs font-semibold text-[#739DB5] hover:text-[#3A105B] transition-colors"
        >
          <span>Open Full View</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <CrashCart3DView isMini={true} onOpenFull={() => setCurrentTab('digital_twin')} />
    </div>
  );
};
