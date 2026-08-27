import React, { useState } from 'react';
import { 
  ScanLine, 
  Radio, 
  Barcode, 
  CheckCircle, 
  AlertTriangle, 
  Layers, 
  RotateCcw,
  Check
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const VerificationPage: React.FC = () => {
  const { 
    inventory, 
    scanVerification, 
    runScanVerification, 
    correctMisplacedItem, 
    resetScanVerification,
    setCurrentTab
  } = useCrashFlow();

  const [activeScenario, setActiveScenario] = useState<'correct' | 'misplaced' | 'defib' | 'amiodarone'>('correct');

  const handleRunScan = (scenario: 'correct' | 'misplaced' | 'defib' | 'amiodarone') => {
    setActiveScenario(scenario);
    runScanVerification(scenario);
  };

  const epinephrine = inventory.find(i => i.id === 'item-401') || inventory[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Item Verification</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EEF4F8] text-[#739DB5] border border-[#739DB5]/30">
              Standardized Layout
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Verify that every medication and supply is in its standardized location via RFID & 2D Barcode scanner.
          </p>
        </div>

        <button
          onClick={resetScanVerification}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF4F8] text-[#3E3749] text-xs font-semibold border border-[#E2E8F0] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Scanner</span>
        </button>
      </div>

      {/* Main Grid: Scanning Simulator + Standardized Slot Mapping */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left 6 Cols: Scanning Simulator (Sections 21 & 22) */}
        <div className="xl:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4EEF8] flex items-center justify-center text-[#3A105B]">
                  <ScanLine className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#3A105B]">RFID / Barcode Scanner</h3>
                  <p className="text-xs text-[#3E3749]/70">Hardware verification terminal</p>
                </div>
              </div>

              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#EFF8F4] text-[#2D8A68] flex items-center gap-1 border border-[#2D8A68]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2D8A68] animate-pulse"></span>
                ANTENNA READY
              </span>
            </div>

            {/* Test Scenario Buttons */}
            <div className="p-3.5 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2">
              <div className="text-[11px] font-bold text-[#3A105B] uppercase tracking-wider">
                Select Simulation Scenario:
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => handleRunScan('correct')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeScenario === 'correct'
                      ? 'bg-[#EFF8F4] border-[#2D8A68] text-[#3E3749] shadow-xs'
                      : 'bg-white border-[#E2E8F0] text-[#3E3749] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#3A105B]">Epinephrine</span>
                    <span className="text-[10px] text-[#2D8A68] font-bold">Correct Slot</span>
                  </div>
                  <div className="text-[10px] text-[#3E3749]/70 mt-0.5">Drawer 4 — Slot B2</div>
                </button>

                <button
                  onClick={() => handleRunScan('misplaced')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeScenario === 'misplaced'
                      ? 'bg-[#FDF2F3] border-[#BA3B46] text-[#3E3749] shadow-xs'
                      : 'bg-white border-[#E2E8F0] text-[#3E3749] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#3A105B]">Epinephrine</span>
                    <span className="text-[10px] text-[#BA3B46] font-bold">Misplaced ⚠</span>
                  </div>
                  <div className="text-[10px] text-[#3E3749]/70 mt-0.5">Detected in Drawer 3</div>
                </button>

                <button
                  onClick={() => handleRunScan('defib')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeScenario === 'defib'
                      ? 'bg-[#EEF4F8] border-[#739DB5] text-[#3E3749] shadow-xs'
                      : 'bg-white border-[#E2E8F0] text-[#3E3749] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#3A105B]">Defib Pads</span>
                    <span className="text-[10px] text-[#739DB5] font-bold">Barcode</span>
                  </div>
                  <div className="text-[10px] text-[#3E3749]/70 mt-0.5">Drawer 3 — Slot A2</div>
                </button>

                <button
                  onClick={() => handleRunScan('amiodarone')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeScenario === 'amiodarone'
                      ? 'bg-[#F4EEF8] border-[#3A105B] text-[#3E3749] shadow-xs'
                      : 'bg-white border-[#E2E8F0] text-[#3E3749] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#3A105B]">Amiodarone</span>
                    <span className="text-[10px] text-[#3A105B] font-bold">RFID</span>
                  </div>
                  <div className="text-[10px] text-[#3E3749]/70 mt-0.5">Drawer 4 — Slot C1</div>
                </button>
              </div>
            </div>

            {/* Trigger Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleRunScan(activeScenario)}
                disabled={scanVerification.isScanning}
                className="py-3 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Radio className="w-4 h-4 text-[#739DB5]" />
                <span>Simulate RFID Scan</span>
              </button>

              <button
                onClick={() => handleRunScan(activeScenario)}
                disabled={scanVerification.isScanning}
                className="py-3 bg-[#EEF4F8] hover:bg-[#739DB5]/20 text-[#3A105B] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 border border-[#739DB5]/30"
              >
                <Barcode className="w-4 h-4 text-[#739DB5]" />
                <span>Simulate Barcode Scan</span>
              </button>
            </div>

            {/* Live Scan Result Card (Sections 21 & 22) */}
            <div className="pt-2">
              {scanVerification.isScanning ? (
                <div className="p-8 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] text-center space-y-2 text-xs">
                  <div className="text-sm font-bold text-[#3A105B]">Scanning RFID / Barcode...</div>
                  <p className="text-[#3E3749]/60">Interrogating near-field antenna grid</p>
                </div>
              ) : scanVerification.status === 'verified' ? (
                /* ✓ VERIFIED (Section 21) */
                <div className="p-6 bg-[#EFF8F4] rounded-xl border-2 border-[#2D8A68] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#2D8A68] text-white rounded-full text-xs font-bold flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4" />
                      ✓ VERIFIED
                    </span>
                    <span className="text-[11px] text-[#2D8A68] font-mono font-bold">
                      {scanVerification.timestamp}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#3A105B]">
                      {scanVerification.scannedItem?.name || 'Epinephrine 1mg/10mL'}
                    </h4>
                    <div className="text-xs text-[#2D8A68] font-semibold mt-0.5">
                      Correct standardized location verified
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#2D8A68]/30 text-xs">
                    <div className="bg-white rounded-lg p-3 border border-[#E2E8F0]">
                      <div className="text-[10px] text-[#3E3749]/60 font-semibold uppercase">Drawer</div>
                      <div className="font-bold text-[#3A105B] mt-0.5">
                        Drawer {scanVerification.expectedDrawer}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-[#E2E8F0]">
                      <div className="text-[10px] text-[#3E3749]/60 font-semibold uppercase">Slot</div>
                      <div className="font-bold text-[#3A105B] mt-0.5">
                        Slot {scanVerification.expectedSlot}
                      </div>
                    </div>
                  </div>
                </div>
              ) : scanVerification.status === 'misplaced_error' ? (
                /* ⚠ INCORRECT LOCATION (Section 22) */
                <div className="p-6 bg-[#FDF2F3] rounded-xl border-2 border-[#BA3B46] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-[#BA3B46] text-white rounded-full text-xs font-bold flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      ⚠ INCORRECT LOCATION
                    </span>
                    <span className="text-[11px] text-[#BA3B46] font-mono font-bold">
                      {scanVerification.timestamp}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-[#BA3B46]">
                      Epinephrine detected in Drawer 3
                    </h4>
                    <p className="text-xs text-[#3E3749]/80 mt-1">
                      Expected Drawer 4 — Slot B2. Detected in Drawer 3 — Slot A1.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#BA3B46]/30 text-xs">
                    <div className="bg-white rounded-lg p-3 border border-[#E2E8F0]">
                      <div className="text-[10px] text-[#3E3749]/60 font-semibold uppercase">Expected Location</div>
                      <div className="font-bold text-[#3A105B] mt-0.5">
                        Drawer 4 — Slot B2
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-3 border border-[#BA3B46]/40 bg-[#FDF2F3]">
                      <div className="text-[10px] text-[#BA3B46] font-semibold uppercase">Detected Location</div>
                      <div className="font-bold text-[#BA3B46] mt-0.5">
                        Drawer 3 — Slot A1
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => correctMisplacedItem('item-401')}
                      className="w-full py-2.5 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Mark Corrected</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-8 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] text-center text-xs text-[#3E3749]/60 space-y-2">
                  <ScanLine className="w-8 h-8 mx-auto text-[#739DB5]" />
                  <div className="font-bold text-[#3A105B]">Ready for Verification</div>
                  <p>Click a simulation button above to test RFID/Barcode scanning.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Standardized Cart Layout Directory */}
        <div className="xl:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4EEF8] flex items-center justify-center text-[#3A105B]">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#3A105B]">Standardized Cart Layout</h3>
                  <p className="text-xs text-[#3E3749]/70">Predefined slot coordinates across all 6 drawers</p>
                </div>
              </div>

              <span className="text-xs font-semibold text-[#739DB5]">
                Crash Cart #02 Formulary
              </span>
            </div>

            {/* Standard Directory List */}
            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {inventory.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-xs text-[#3A105B] border border-[#E2E8F0]">
                      {item.slot}
                    </div>
                    <div>
                      <div className="font-bold text-[#3A105B]">{item.name}</div>
                      <div className="text-[11px] text-[#3E3749]/70">{item.drawerName}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-[#3A105B]">{item.currentQty} / {item.requiredQty} {item.unit}</span>
                    <div className="text-[10px] font-semibold text-[#739DB5]">{item.rfidTag}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
