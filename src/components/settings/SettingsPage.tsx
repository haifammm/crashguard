import React, { useState } from 'react';
import { 
  Sliders, 
  Cpu, 
  RotateCcw, 
  Activity, 
  Radio, 
  Layers, 
  ShieldCheck, 
  Check 
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const SettingsPage: React.FC = () => {
  const { 
    isSimMode, 
    setIsSimMode, 
    resetDemoToInitial, 
    selectedCart, 
    simulateDrawerOpen, 
    simulateRfidScan, 
    simulateBarcodeScan,
    simulateMedicationRemoval 
  } = useCrashFlow();

  const [rfidFreq, setRfidFreq] = useState('915 MHz (UHF EPC Gen2)');
  const [sensorSampling, setSensorSampling] = useState('100 ms (Real-time)');
  const [autoRestockThreshold, setAutoRestockThreshold] = useState('Immediate (&lt;100%)');

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Settings</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EEF4F8] text-[#739DB5] border border-[#739DB5]/30">
              Simulation Console
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Hardware sensor parameters and simulation environment configuration.
          </p>
        </div>

        <button
          onClick={() => {
            resetDemoToInitial();
            alert('Simulation state reset to standard hospital baseline.');
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Simulation Baseline</span>
        </button>
      </div>

      {/* Grid: Hardware Sim Controls + Telemetry JSON Monitor */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left 6 Cols: Hardware Simulation Controls */}
        <div className="xl:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div>
                <h3 className="text-base font-bold text-[#3A105B]">Hardware Simulation Controls</h3>
                <p className="text-xs text-[#3E3749]/70">Simulate cart sensors, RFID and optical readers</p>
              </div>

              <span className="text-xs font-bold text-[#2D8A68] flex items-center gap-1">
                ● Connected
              </span>
            </div>

            <div className="space-y-4 text-xs">
              {/* Simulation Mode Toggle */}
              <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#3A105B]">Simulation Mode</div>
                  <p className="text-[11px] text-[#3E3749]/70">Synthetic IoT inputs active for testing & demonstration</p>
                </div>
                <button
                  onClick={() => setIsSimMode(!isSimMode)}
                  className={`w-12 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                    isSimMode ? 'bg-[#3A105B] justify-end' : 'bg-gray-300 justify-start'
                  }`}
                >
                  <div className="w-5 h-5 rounded-full bg-white shadow-sm"></div>
                </button>
              </div>

              {/* Hardware Sensitivity Settings */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[11px] font-bold text-[#3A105B] block mb-1">
                    RFID Interrogation Frequency
                  </label>
                  <select
                    value={rfidFreq}
                    onChange={(e) => setRfidFreq(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#3E3749] focus:outline-none focus:border-[#3A105B]"
                  >
                    <option>915 MHz (UHF EPC Gen2)</option>
                    <option>13.56 MHz (HF ISO 15693)</option>
                    <option>2.4 GHz (BLE Near-Field)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#3A105B] block mb-1">
                    Drawer Sensor Sampling Rate
                  </label>
                  <select
                    value={sensorSampling}
                    onChange={(e) => setSensorSampling(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#3E3749] focus:outline-none focus:border-[#3A105B]"
                  >
                    <option>100 ms (Real-time)</option>
                    <option>250 ms (Balanced)</option>
                    <option>500 ms (Low Power)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#3A105B] block mb-1">
                    Automated Restock Trigger Rule
                  </label>
                  <select
                    value={autoRestockThreshold}
                    onChange={(e) => setAutoRestockThreshold(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#3E3749] focus:outline-none focus:border-[#3A105B]"
                  >
                    <option>Immediate (&lt;100% Baseline Stock)</option>
                    <option>End of Code Blue Event</option>
                    <option>Batch Scheduled Replenishment</option>
                  </select>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2.5">
                <div className="font-bold text-[#3A105B]">Instant Hardware Trigger Panel</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => simulateDrawerOpen(4)}
                    className="p-2 bg-white hover:bg-[#EEF4F8] text-[#3A105B] rounded-lg text-xs font-semibold border border-[#E2E8F0] transition-colors text-left"
                  >
                    Open Drawer 4
                  </button>
                  <button
                    onClick={() => simulateRfidScan('item-401')}
                    className="p-2 bg-white hover:bg-[#EEF4F8] text-[#3A105B] rounded-lg text-xs font-semibold border border-[#E2E8F0] transition-colors text-left"
                  >
                    Scan RFID Epinephrine
                  </button>
                  <button
                    onClick={() => simulateBarcodeScan('item-401')}
                    className="p-2 bg-white hover:bg-[#EEF4F8] text-[#3A105B] rounded-lg text-xs font-semibold border border-[#E2E8F0] transition-colors text-left"
                  >
                    Scan 2D Barcode
                  </button>
                  <button
                    onClick={() => simulateMedicationRemoval('item-401')}
                    className="p-2 bg-white hover:bg-[#FDF7EC] text-[#C47D16] rounded-lg text-xs font-semibold border border-[#E2E8F0] transition-colors text-left"
                  >
                    Remove Medication (-1)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Raw IoT Telemetry Log */}
        <div className="xl:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div>
                <h3 className="text-base font-bold text-[#3A105B]">Simulated IoT Telemetry Packet</h3>
                <p className="text-xs text-[#3E3749]/70">Live JSON payload transmission via BLE mesh</p>
              </div>

              <span className="text-[10px] font-mono font-bold text-[#739DB5]">
                PORT 8080 • BLE 5.4
              </span>
            </div>

            <div className="bg-[#3E3749] text-white rounded-xl p-4 font-mono text-xs overflow-x-auto space-y-1 shadow-inner max-h-96">
              <div className="text-white/50">// Connected to Crash Cart #{selectedCart.id} Gateway</div>
              <div>{`{`}</div>
              <div className="pl-4 text-[#739DB5]">"cart_id": "CART-{selectedCart.id}",</div>
              <div className="pl-4 text-[#739DB5]">"location": "{selectedCart.location}",</div>
              <div className="pl-4 text-[#C47D16]">"battery_soc_pct": {selectedCart.batteryPercent},</div>
              <div className="pl-4 text-[#C47D16]">"temp_celsius": {selectedCart.tempCelsius},</div>
              <div className="pl-4 text-[#C47D16]">"humidity_pct": {selectedCart.humidityPercent},</div>
              <div className="pl-4 text-[#2D8A68]">"drawer_sensors": [0, 0, 0, 1, 0, 0],</div>
              <div className="pl-4 text-[#2D8A68]">"active_rfid_tags_detected": 26,</div>
              <div className="pl-4 text-white">"readiness_compliance_score": {selectedCart.readinessScore},</div>
              <div className="pl-4 text-white/60">"status": "{selectedCart.status.toUpperCase()}"</div>
              <div>{`}`}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
