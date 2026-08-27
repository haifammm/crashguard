import React from 'react';
import { 
  Flame, 
  Clock, 
  Layers, 
  Radio, 
  Barcode, 
  Minus, 
  Square, 
  CheckCircle, 
  AlertTriangle, 
  Play,
  Activity
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const CodeBluePage: React.FC = () => {
  const { 
    activeCodeBlue, 
    startCodeBlue, 
    endCodeBlue, 
    codeBlueTimerSeconds, 
    simulateDrawerOpen, 
    simulateRfidScan, 
    simulateBarcodeScan, 
    simulateMedicationRemoval, 
    simulateEquipmentRemoval,
    selectedCart,
    inventory
  } = useCrashFlow();

  const epinephrine = inventory.find(i => i.id === 'item-401') || inventory[0];
  const ivCannula = inventory.find(i => i.id === 'item-502') || inventory[0];

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Active Code Blue Header Banner (Section 25) */}
      {activeCodeBlue ? (
        <div className="bg-[#3A105B] rounded-2xl p-6 text-white shadow-md border-2 border-[#BA3B46]">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-3 py-0.5 rounded-full text-xs font-black bg-[#BA3B46] text-white uppercase tracking-wider">
                  🔴 CODE BLUE ACTIVE
                </span>
                <span className="text-xs font-mono text-white/70">
                  Case: {activeCodeBlue.caseId}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-white mt-1">
                Active Resuscitation • Crash Cart #{activeCodeBlue.cartId}
              </h1>
              <p className="text-xs text-white/80">
                Location: {selectedCart.location} ({selectedCart.zone}) • Start Time: {activeCodeBlue.startTime}
              </p>
            </div>

            {/* Live Timer & End Code Blue Action */}
            <div className="flex items-center gap-4 w-full lg:w-auto justify-end">
              <div className="bg-black/30 px-5 py-3 rounded-xl border border-white/20 text-center">
                <div className="text-[10px] font-semibold uppercase text-white/70 tracking-widest flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3 text-[#739DB5]" /> Live Duration
                </div>
                <div className="text-3xl font-mono font-extrabold text-white tracking-widest mt-0.5">
                  {formatTimer(codeBlueTimerSeconds)}
                </div>
              </div>

              {/* End Code Blue Button (Section 29) */}
              <button
                onClick={endCodeBlue}
                className="px-6 py-4 bg-[#BA3B46] hover:bg-[#BA3B46]/90 text-white rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95 flex items-center gap-2"
              >
                <Square className="w-4 h-4 fill-white" />
                <span>End Code Blue</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Standby State */
        <div className="bg-white rounded-2xl p-8 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F4EEF8] flex items-center justify-center text-[#3A105B]">
              <Flame className="w-6 h-6 text-[#3A105B]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#3A105B]">Code Blue Standby</h2>
              <p className="text-xs text-[#3E3749]/70 mt-0.5">
                Ready to automatically capture drawer sensors, RFID tags, and medication timestamps.
              </p>
            </div>
          </div>

          <button
            onClick={() => startCodeBlue('02')}
            className="px-6 py-3 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Initiate Code Blue (Cart #02)</span>
          </button>
        </div>
      )}

      {/* Main Grid: Simulation Controls Pad + Live Event Capture Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left 5 Cols: Simulation Controls (Section 27) */}
        <div className="xl:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div>
                <h3 className="text-sm font-bold text-[#3A105B]">Simulation Controls</h3>
                <p className="text-[11px] text-[#3E3749]/60">Trigger smart crash cart sensors for demonstration</p>
              </div>
              <span className="text-[10px] font-semibold text-[#2D8A68] bg-[#EFF8F4] px-2 py-0.5 rounded-full border border-[#2D8A68]/30">
                Sensors Ready
              </span>
            </div>

            {/* Hardware Trigger Buttons (Section 27) */}
            <div className="space-y-2.5">
              <button
                onClick={() => simulateDrawerOpen(4)}
                disabled={!activeCodeBlue}
                className="w-full p-3.5 bg-[#F8FAFC] hover:bg-[#EEF4F8] disabled:opacity-40 rounded-xl border border-[#E2E8F0] text-left transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF4F8] flex items-center justify-center text-[#3A105B]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#3A105B]">Simulate Drawer Open</div>
                    <div className="text-[10px] text-[#3E3749]/60">Drawer 4 (Medications) magnetic sensor</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#3A105B]">Trigger →</span>
              </button>

              <button
                onClick={() => simulateRfidScan('item-401')}
                disabled={!activeCodeBlue}
                className="w-full p-3.5 bg-[#F8FAFC] hover:bg-[#EEF4F8] disabled:opacity-40 rounded-xl border border-[#E2E8F0] text-left transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF4F8] flex items-center justify-center text-[#3A105B]">
                    <Radio className="w-4 h-4 text-[#739DB5]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#3A105B]">Simulate RFID Scan</div>
                    <div className="text-[10px] text-[#3E3749]/60">Identifies Epinephrine 1mg at Slot B2</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#3A105B]">Trigger →</span>
              </button>

              <button
                onClick={() => simulateBarcodeScan('item-401')}
                disabled={!activeCodeBlue}
                className="w-full p-3.5 bg-[#F8FAFC] hover:bg-[#EEF4F8] disabled:opacity-40 rounded-xl border border-[#E2E8F0] text-left transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF4F8] flex items-center justify-center text-[#3A105B]">
                    <Barcode className="w-4 h-4 text-[#739DB5]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#3A105B]">Simulate Barcode Scan</div>
                    <div className="text-[10px] text-[#3E3749]/60">Optical barcode scan for NDC verification</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#3A105B]">Trigger →</span>
              </button>

              <button
                onClick={() => simulateMedicationRemoval('item-401')}
                disabled={!activeCodeBlue}
                className="w-full p-3.5 bg-[#FDF7EC] hover:bg-[#FDF7EC]/80 disabled:opacity-40 rounded-xl border border-[#C47D16]/30 text-left transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#C47D16] text-white flex items-center justify-center">
                    <Minus className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#3A105B]">Simulate Medication Removal</div>
                    <div className="text-[10px] text-[#C47D16]">Epinephrine removed ({epinephrine.currentQty} → {Math.max(0, epinephrine.currentQty - 1)})</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#C47D16]">-1 Dose →</span>
              </button>

              <button
                onClick={() => simulateEquipmentRemoval('item-502')}
                disabled={!activeCodeBlue}
                className="w-full p-3.5 bg-[#F8FAFC] hover:bg-[#EEF4F8] disabled:opacity-40 rounded-xl border border-[#E2E8F0] text-left transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF4F8] flex items-center justify-center text-[#3A105B]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#3A105B]">Simulate Equipment Removal</div>
                    <div className="text-[10px] text-[#3E3749]/60">IV Cannula removed from Drawer 5</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#3A105B]">Trigger →</span>
              </button>
            </div>
          </div>

          {/* Quick Cart State Pill */}
          <div className="bg-white rounded-2xl p-4 border border-[#E2E8F0] shadow-sm text-xs">
            <div className="font-bold text-[#3A105B] pb-2 border-b border-[#E2E8F0] flex items-center justify-between">
              <span>Crash Cart #02 Synchronized Stock</span>
              <span className="text-[10px] text-[#739DB5]">Live</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <div className="text-[10px] text-[#3E3749]/70 font-semibold">Epinephrine 1mg</div>
                <div className="text-base font-extrabold text-[#3A105B] mt-0.5">
                  {epinephrine.currentQty} / {epinephrine.requiredQty} vials
                </div>
                <div className={`text-[9px] font-bold mt-1 ${epinephrine.currentQty < epinephrine.requiredQty ? 'text-[#C47D16]' : 'text-[#2D8A68]'}`}>
                  ● {epinephrine.status === 'ready' ? 'READY' : 'LOW STOCK'}
                </div>
              </div>

              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <div className="text-[10px] text-[#3E3749]/70 font-semibold">IV Cannula 20G</div>
                <div className="text-base font-extrabold text-[#3A105B] mt-0.5">
                  {ivCannula.currentQty} / {ivCannula.requiredQty} units
                </div>
                <div className={`text-[9px] font-bold mt-1 ${ivCannula.currentQty < ivCannula.requiredQty ? 'text-[#C47D16]' : 'text-[#2D8A68]'}`}>
                  ● {ivCannula.status === 'ready' ? 'READY' : 'LOW STOCK'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Live Event Capture & Automatic Timeline (Sections 26 & 28) */}
        <div className="xl:col-span-7 bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] mb-4">
              <div>
                <h3 className="text-base font-bold text-[#3A105B]">Code Blue Timeline</h3>
                <p className="text-xs text-[#3E3749]/70">Automatic event capture with exact timestamps and hardware sources</p>
              </div>

              <span className="text-xs font-semibold text-[#739DB5]">
                {activeCodeBlue ? `${activeCodeBlue.events.length} Events Captured` : 'Standby'}
              </span>
            </div>

            {/* Timeline Stream (Section 28) */}
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {(!activeCodeBlue || activeCodeBlue.events.length === 0) ? (
                <div className="py-16 text-center text-xs text-[#3E3749]/60 space-y-2">
                  <Clock className="w-8 h-8 mx-auto text-[#739DB5]" />
                  <div className="font-bold text-[#3A105B]">No Active Events</div>
                  <p>Initiate Code Blue and trigger sensors to view the real-time event feed.</p>
                </div>
              ) : (
                activeCodeBlue.events.map((event) => {
                  return (
                    <div 
                      key={event.id}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs hover:bg-[#EEF4F8] transition-colors"
                    >
                      {/* Large Timestamp (Section 28) */}
                      <div className="text-right w-16 flex-shrink-0 font-mono font-bold text-sm text-[#3A105B]">
                        {event.timestamp}
                      </div>

                      {/* Timeline Dot */}
                      <div className="mt-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#3A105B]"></div>
                      </div>

                      {/* Event Details */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#3A105B] text-xs">{event.eventName}</span>
                          <span className="px-2 py-0.5 rounded text-[9px] font-semibold uppercase bg-white border border-[#E2E8F0] text-[#739DB5]">
                            Source: {event.source}
                          </span>
                        </div>

                        {event.details && (
                          <p className="text-[11px] text-[#3E3749]/80 mt-1 font-normal">{event.details}</p>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {activeCodeBlue && (
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#3E3749]/70">
              <span>Automatic audit trail recording</span>
              <span className="font-semibold text-[#3A105B]">Zero Manual Transcription</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
