import React from 'react';
import { 
  Layers, 
  Battery, 
  Thermometer, 
  Droplets, 
  Wifi, 
  CheckCircle, 
  AlertTriangle, 
  ChevronRight,
  Zap,
  Sparkles,
  Minus,
  Radio,
  Clock,
  MapPin
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

interface CrashCart3DViewProps {
  isMini?: boolean;
  onOpenFull?: () => void;
}

export const CrashCart3DView: React.FC<CrashCart3DViewProps> = ({ isMini = false, onOpenFull }) => {
  const { 
    drawers, 
    activeDrawerId, 
    toggleDrawer, 
    inventory, 
    selectedCart,
    simulateMedicationRemoval
  } = useCrashFlow();

  const getDrawerItems = (drawerId: number) => {
    return inventory.filter(i => i.drawerId === drawerId);
  };

  const activeDrawer = drawers.find(d => d.id === activeDrawerId);
  const activeItems = activeDrawerId ? getDrawerItems(activeDrawerId) : [];

  return (
    <div className={`flex flex-col lg:flex-row gap-6 ${isMini ? '' : 'p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-sm'}`}>
      
      {/* 3D Medical Crash Cart Schematic Chassis */}
      <div className={`flex-1 relative flex flex-col items-center justify-center p-6 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] ${isMini ? 'min-h-[360px]' : 'min-h-[500px]'}`}>
        
        {/* Top Assembly: IV Pole + Defibrillator + Oxygen Tank */}
        <div className="w-72 max-w-full flex items-end justify-between px-2 mb-1.5">
          {/* Medical Accessory Rail & IV Pole */}
          <div className="flex flex-col items-center">
            <div className="w-1.5 h-14 bg-[#739DB5] rounded-t-full relative shadow-xs">
              <div className="absolute -top-1 -left-2.5 w-6 h-1 bg-[#3E3749] rounded-full"></div>
              <div className="absolute top-4 -left-1.5 w-4 h-0.5 bg-[#3E3749]"></div>
            </div>
          </div>

          {/* Defibrillator Unit */}
          <div className="w-40 bg-[#3E3749] rounded-t-xl p-2.5 border-2 border-[#3A105B] shadow-md text-white">
            <div className="flex items-center justify-between text-[9px] text-[#739DB5] mb-1 px-0.5 font-bold">
              <span className="flex items-center gap-1 text-white">
                <Zap className="w-3 h-3 text-[#C47D16] fill-[#C47D16]" /> DEFIB MONITOR
              </span>
              <span className="text-[#2D8A68] font-mono text-[10px]">HR: 78 BPM</span>
            </div>

            {/* ECG Waveform Canvas */}
            <div className="h-7 bg-[#2A2433] rounded flex items-center px-1 overflow-hidden border border-[#3E3749]">
              <svg className="w-full h-6 text-[#2D8A68]" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path
                  d="M0,10 L20,10 L25,3 L30,17 L35,10 L50,10 L55,1 L60,19 L65,10 L85,10 L90,5 L95,15 L100,10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex justify-between items-center text-[8px] text-white/70 mt-1 font-mono">
              <span>LEAD II</span>
              <span>SYNC: AUTO</span>
              <span className="text-[#2D8A68]">ENERGY: 200J</span>
            </div>
          </div>

          {/* Oxygen Cylinder on Right */}
          <div className="flex flex-col items-center">
            <div className="w-5 h-16 bg-gradient-to-b from-[#2D8A68] to-[#1E624A] rounded-t-lg border border-[#1E624A] shadow-inner relative flex flex-col items-center justify-between py-1">
              <div className="w-2.5 h-1 bg-[#C47D16] rounded-xs"></div>
              <span className="text-[8px] text-white font-bold tracking-tighter transform -rotate-90">O2 TANK</span>
              <div className="w-3 h-0.5 bg-white/40"></div>
            </div>
          </div>
        </div>

        {/* Crash Cart Main Body / Frame */}
        <div className="w-80 max-w-full bg-[#E2E8F0] rounded-2xl p-3.5 border-2 border-[#CBD5E1] shadow-lg relative">
          
          {/* Cart Top Header Bar */}
          <div className="flex items-center justify-between bg-[#3A105B] text-white px-3.5 py-2 rounded-xl mb-2.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2D8A68] animate-pulse"></span>
              <span className="font-bold text-xs">{selectedCart.name}</span>
            </div>
            <span className="text-[10px] font-semibold text-[#739DB5] bg-white/10 px-2 py-0.5 rounded">
              Trauma Bay
            </span>
          </div>

          {/* 6 Drawers */}
          <div className="space-y-2">
            {drawers.map((drawer) => {
              const isOpen = activeDrawerId === drawer.id;
              const items = getDrawerItems(drawer.id);
              const hasLowStock = items.some(i => i.status === 'low_stock');
              const hasExpired = items.some(i => i.status === 'expired');

              return (
                <div
                  key={drawer.id}
                  onClick={() => toggleDrawer(drawer.id)}
                  className={`relative transition-all duration-300 transform cursor-pointer rounded-xl border p-2.5 select-none ${
                    isOpen 
                      ? 'drawer-open-shadow bg-white translate-x-3 scale-[1.02] border-[#3A105B]' 
                      : 'bg-white border-[#CBD5E1] hover:border-[#3A105B]/50 hover:translate-x-1 shadow-xs'
                  }`}
                >
                  {/* Left Color Indicator Bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-2.5 rounded-l-xl ${
                    isOpen ? 'bg-[#3A105B]' : 'bg-[#739DB5]'
                  }`}></div>

                  <div className="flex items-center justify-between pl-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-[#3A105B]">{drawer.number} —</span>
                      <span className="text-xs font-bold text-[#3E3749]">{drawer.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {hasExpired && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#FDF2F3] text-[#BA3B46] rounded border border-[#BA3B46]/30">
                          EXPIRED
                        </span>
                      )}
                      {hasLowStock && !hasExpired && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#FDF7EC] text-[#C47D16] rounded border border-[#C47D16]/30">
                          LOW STOCK
                        </span>
                      )}
                      {!hasLowStock && !hasExpired && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#2D8A68]">
                          <CheckCircle className="w-3 h-3" />
                        </span>
                      )}

                      {/* Pull Handle */}
                      <div className="w-9 h-2 bg-[#CBD5E1] rounded-full shadow-inner border border-[#94A3B8]"></div>
                    </div>
                  </div>

                  {/* Drawer Open Status Tag */}
                  {isOpen && (
                    <div className="mt-2 pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[10px]">
                      <span className="text-[#3A105B] font-semibold flex items-center gap-1">
                        ● Drawer Sensor: Open (90°)
                      </span>
                      <span className="text-[#3E3749]/70 font-medium">
                        {items.length} standardized items
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Caster Wheels & Push Base */}
          <div className="flex justify-between px-4 mt-3 pt-2 border-t border-[#CBD5E1]">
            <div className="w-5 h-5 rounded-full bg-[#3E3749] border-2 border-[#94A3B8] flex items-center justify-center shadow">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]"></div>
            </div>
            <div className="w-5 h-5 rounded-full bg-[#3E3749] border-2 border-[#94A3B8] flex items-center justify-center shadow">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]"></div>
            </div>
            <div className="w-5 h-5 rounded-full bg-[#3E3749] border-2 border-[#94A3B8] flex items-center justify-center shadow">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]"></div>
            </div>
            <div className="w-5 h-5 rounded-full bg-[#3E3749] border-2 border-[#94A3B8] flex items-center justify-center shadow">
              <div className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]"></div>
            </div>
          </div>
        </div>

        {/* Helper Hint */}
        <div className="mt-3 text-xs text-[#3E3749]/70 flex items-center gap-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#739DB5]" />
          <span>Click any drawer to visually open and view slot-level inventory</span>
        </div>
      </div>

      {/* Side Panel: Drawer Contents & Real-Time Telemetry */}
      <div className={`w-full ${isMini ? 'lg:w-72' : 'lg:w-96'} flex flex-col justify-between space-y-4`}>
        
        {/* Hardware Status Card */}
        <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#E2E8F0] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
            <div>
              <div className="text-xs font-bold text-[#3A105B]">{selectedCart.name}</div>
              <div className="text-[10px] text-[#3E3749]/60">{selectedCart.location}</div>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              selectedCart.status === 'ready' 
                ? 'bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30' 
                : 'bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30'
            }`}>
              ● {selectedCart.status === 'ready' ? 'READY' : 'ATTENTION'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 bg-white rounded-xl border border-[#E2E8F0]">
              <div className="text-[9px] uppercase font-semibold text-[#3E3749]/60">Temp</div>
              <div className="font-bold text-[#3A105B]">{selectedCart.tempCelsius}°C</div>
            </div>
            <div className="p-2 bg-white rounded-xl border border-[#E2E8F0]">
              <div className="text-[9px] uppercase font-semibold text-[#3E3749]/60">Humidity</div>
              <div className="font-bold text-[#3A105B]">{selectedCart.humidityPercent}%</div>
            </div>
            <div className="p-2 bg-white rounded-xl border border-[#E2E8F0]">
              <div className="text-[9px] uppercase font-semibold text-[#3E3749]/60">Battery</div>
              <div className="font-bold text-[#2D8A68]">{selectedCart.batteryPercent}%</div>
            </div>
            <div className="p-2 bg-white rounded-xl border border-[#E2E8F0]">
              <div className="text-[9px] uppercase font-semibold text-[#3E3749]/60">RFID Sensor</div>
              <div className="font-bold text-[#2D8A68]">✓ Active</div>
            </div>
          </div>
        </div>

        {/* Selected Drawer Items Inspector */}
        <div className="bg-white rounded-2xl p-4 border border-[#E2E8F0] shadow-sm flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] mb-3">
              <span className="text-xs font-bold text-[#3A105B]">
                {activeDrawer ? `Drawer ${activeDrawer.number} — ${activeDrawer.name}` : 'Select a Drawer to Inspect'}
              </span>
              {activeDrawer && (
                <span className="text-[10px] font-bold text-[#739DB5] bg-[#EEF4F8] px-2 py-0.5 rounded-full">
                  {activeItems.length} items
                </span>
              )}
            </div>

            {activeDrawer ? (
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {activeItems.map((item) => {
                  const isReady = item.status === 'ready';
                  const isLowStock = item.status === 'low_stock';
                  const isExpired = item.status === 'expired';

                  return (
                    <div 
                      key={item.id}
                      className={`p-3 rounded-xl border text-xs transition-all ${
                        isLowStock
                          ? 'bg-[#FDF7EC] border-[#C47D16]/40'
                          : isExpired
                          ? 'bg-[#FDF2F3] border-[#BA3B46]/40'
                          : 'bg-[#F8FAFC] border-[#E2E8F0]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-[#3A105B]">{item.name}</div>
                          <div className="text-[10px] text-[#3E3749]/70 mt-0.5 flex items-center gap-2">
                            <span>Slot: <strong className="text-[#3A105B] font-mono">{item.slot}</strong></span>
                            <span>•</span>
                            <span>Exp: {item.expirationDate}</span>
                          </div>
                        </div>

                        <span className="text-xs font-extrabold text-[#3A105B] bg-white px-2 py-0.5 rounded border border-[#E2E8F0]">
                          {item.currentQty} / {item.requiredQty}
                        </span>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-[#E2E8F0]/80 flex items-center justify-between">
                        <span className={`text-[10px] font-bold flex items-center gap-1 ${
                          isReady ? 'text-[#2D8A68]' : isLowStock ? 'text-[#C47D16]' : 'text-[#BA3B46]'
                        }`}>
                          {isReady && <CheckCircle className="w-3 h-3" />}
                          {isLowStock && <AlertTriangle className="w-3 h-3" />}
                          {isExpired && <AlertTriangle className="w-3 h-3" />}
                          {isReady ? '✓ Ready' : isLowStock ? '⚠ Low Stock' : '⚠ Expired'}
                        </span>

                        {/* Simulate Removal Trigger Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            simulateMedicationRemoval(item.id);
                          }}
                          className="px-2.5 py-1 text-[10px] font-bold bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-lg flex items-center gap-1 transition-colors"
                          title="Simulate medication removal (-1)"
                        >
                          <Minus className="w-2.5 h-2.5" />
                          <span>Simulate Removal</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-[#3E3749]/60">
                <Layers className="w-8 h-8 mx-auto mb-2 text-[#739DB5]" />
                Click any drawer on the left to inspect item slots and simulated RFID sensors.
              </div>
            )}
          </div>

          {onOpenFull && (
            <button
              onClick={onOpenFull}
              className="mt-3 w-full py-2 bg-[#EEF4F8] hover:bg-[#3A105B] text-[#3A105B] hover:text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-[#739DB5]/30"
            >
              <span>Open Dedicated Live Tracking View</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
