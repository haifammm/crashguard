import React from 'react';
import { 
  Layers, 
  Sparkles, 
  Sliders,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { CrashCart3DView } from './CrashCart3DView';

export const DigitalTwinPage: React.FC = () => {
  const { 
    carts, 
    selectedCartId, 
    setSelectedCartId, 
    selectedCart, 
    drawers, 
    activeDrawerId, 
    closeAllDrawers,
    simulateDrawerOpen
  } = useCrashFlow();

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header & Cart Selector */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Live Tracking</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EEF4F8] text-[#739DB5] border border-[#739DB5]/30">
              Live Hardware Sync
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Live view of {selectedCart.name} ({selectedCart.location})
          </p>
        </div>

        {/* Cart Switcher Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#3E3749]/60 mr-1">Select Cart:</span>
          {carts.map((cart) => (
            <button
              key={cart.id}
              onClick={() => setSelectedCartId(cart.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCartId === cart.id
                  ? 'bg-[#3A105B] text-white shadow-sm'
                  : 'bg-[#F8FAFC] text-[#3E3749] hover:bg-[#EEF4F8] border border-[#E2E8F0]'
              }`}
            >
              #{cart.id}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Drawer Simulation Trigger Bar */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#3A105B]">
          <Sliders className="w-4 h-4 text-[#739DB5]" />
          <span>Simulate Drawer Open / Close:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {drawers.map((d) => (
            <button
              key={d.id}
              onClick={() => simulateDrawerOpen(d.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                activeDrawerId === d.id
                  ? 'bg-[#3A105B] text-white border-[#3A105B] shadow-sm'
                  : 'bg-[#F8FAFC] text-[#3E3749] border-[#E2E8F0] hover:border-[#3A105B]'
              }`}
            >
              Drawer {d.number} — {d.name}
            </button>
          ))}
          <button
            onClick={closeAllDrawers}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#3E3749] transition-colors"
          >
            Close All
          </button>
        </div>
      </div>

      {/* Full Interactive Digital Twin Visual & Details */}
      <CrashCart3DView isMini={false} />
    </div>
  );
};
