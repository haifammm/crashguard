import React, { useState } from 'react';
import { 
  FileText, 
  Flame, 
  Clock, 
  CheckCircle, 
  Printer, 
  Download, 
  Layers, 
  Package, 
  Radio, 
  Barcode, 
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { CodeBlueCase } from '../../types';

export const CodeBlueRecordsPage: React.FC = () => {
  const { pastRecords, selectedRecord, setSelectedRecord, setCurrentTab } = useCrashFlow();
  const [activeCase, setActiveCase] = useState<CodeBlueCase>(selectedRecord || pastRecords[0]);

  const handleSelectCase = (rec: CodeBlueCase) => {
    setActiveCase(rec);
    setSelectedRecord(rec);
  };

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Code Blue Records</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30">
              {pastRecords.length} Archived Cases
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Structured post-event clinical documentation generated automatically from hardware sensors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#F8FAFC] hover:bg-[#EEF4F8] text-[#3E3749] rounded-xl text-xs font-semibold border border-[#E2E8F0] transition-colors"
          >
            <Printer className="w-4 h-4 text-[#739DB5]" />
            <span>Print Record</span>
          </button>
          <button 
            onClick={() => alert(`Exporting clinical audit package for Case ${activeCase.caseId}`)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-semibold transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export Audit PDF</span>
          </button>
        </div>
      </div>

      {/* Grid: Cases Sidebar + Structured Code Blue Record */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left 4 Cols: Cases List */}
        <div className="xl:col-span-4 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#3E3749]/70 px-1">
            All Code Blue Records ({pastRecords.length})
          </div>

          <div className="space-y-2.5">
            {pastRecords.map((record) => {
              const isSelected = activeCase.caseId === record.caseId;
              return (
                <div
                  key={record.caseId}
                  onClick={() => handleSelectCase(record)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#3A105B] text-white border-[#3A105B] shadow-sm'
                      : 'bg-white hover:bg-[#F8FAFC] text-[#3E3749] border-[#E2E8F0]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-[#F4EEF8] text-[#3A105B]'
                      }`}>
                        <Flame className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold">{record.caseId}</div>
                        <div className={`text-[11px] ${isSelected ? 'text-white/80' : 'text-[#3E3749]/70'}`}>
                          Crash Cart #{record.cartId} • {record.room}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className={`text-xs font-mono font-bold ${isSelected ? 'text-white' : 'text-[#3A105B]'}`}>
                        {formatDuration(record.durationSeconds)}
                      </div>
                      <span className={`text-[10px] font-semibold ${isSelected ? 'text-white/80' : 'text-[#2D8A68]'}`}>
                        ● {record.events.length} Events
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 8 Cols: Structured Code Blue Record (Section 30, 31, 32) */}
        <div className="xl:col-span-8 bg-white rounded-2xl p-6 lg:p-8 border border-[#E2E8F0] shadow-sm space-y-6">
          
          {/* Section 30: Code Blue Record Metadata Header */}
          <div className="pb-5 border-b border-[#E2E8F0]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#3A105B]">Code Blue Record</h2>
                <div className="text-xs text-[#3E3749]/70 mt-0.5">Structured Resuscitation Telemetry Log</div>
              </div>
              <span className="px-3 py-1 bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30 rounded-full text-xs font-bold">
                ✓ Finalized & Locked
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 mt-4 text-xs">
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Case ID</span>
                <div className="font-bold text-[#3A105B] text-sm mt-0.5">{activeCase.caseId}</div>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Crash Cart</span>
                <div className="font-bold text-[#3A105B] text-sm mt-0.5">#{activeCase.cartId}</div>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Start</span>
                <div className="font-bold text-[#3A105B] text-sm mt-0.5">{activeCase.startTime}</div>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">End</span>
                <div className="font-bold text-[#3A105B] text-sm mt-0.5">{activeCase.endTime || '10:49'}</div>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Duration</span>
                <div className="font-bold text-[#3A105B] text-sm mt-0.5">{formatDuration(activeCase.durationSeconds)}</div>
              </div>
              <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
                <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Events</span>
                <div className="font-bold text-[#3A105B] text-sm mt-0.5">{activeCase.events.length}</div>
              </div>
            </div>
          </div>

          {/* Section 31: RECORD SUMMARY */}
          <div>
            <h3 className="text-sm font-bold text-[#3A105B] uppercase tracking-wider mb-3">Record Summary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              
              {/* Medications Used */}
              <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="font-bold text-[#3A105B] flex items-center justify-between">
                  <span>Medications Used</span>
                  <Package className="w-4 h-4 text-[#739DB5]" />
                </div>
                <div className="space-y-1 pt-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#3E3749]">Epinephrine</span>
                    <span className="font-bold text-[#3A105B]">1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3E3749]">Amiodarone</span>
                    <span className="font-bold text-[#3A105B]">1</span>
                  </div>
                </div>
              </div>

              {/* Equipment Used */}
              <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="font-bold text-[#3A105B] flex items-center justify-between">
                  <span>Equipment Used</span>
                  <Layers className="w-4 h-4 text-[#739DB5]" />
                </div>
                <div className="space-y-1 pt-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#3E3749]">IV Cannula</span>
                    <span className="font-bold text-[#3A105B]">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3E3749]">Defib Pads</span>
                    <span className="font-bold text-[#3A105B]">1 set</span>
                  </div>
                </div>
              </div>

              {/* Cart Interactions & Items Removed */}
              <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="font-bold text-[#3A105B]">Cart Interactions</div>
                <div className="space-y-1 pt-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#3E3749]">Drawer Interactions:</span>
                    <span className="font-bold text-[#3A105B]">4</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3E3749]">Items Removed:</span>
                    <span className="font-bold text-[#3A105B]">3</span>
                  </div>
                </div>
              </div>

              {/* Inventory Changes */}
              <div className="col-span-full p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="font-bold text-[#3A105B]">Inventory Changes</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-[#E2E8F0]">
                    <span className="font-semibold text-[#3E3749]">Epinephrine</span>
                    <span className="font-extrabold text-[#BA3B46]">5 → 4</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-[#E2E8F0]">
                    <span className="font-semibold text-[#3E3749]">IV Cannula</span>
                    <span className="font-extrabold text-[#BA3B46]">15 → 12</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 32: EVENT HISTORY Table */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#3A105B] uppercase tracking-wider">Event History</h3>
              <span className="text-xs text-[#3E3749]/60 font-medium">{activeCase.events.length} Telemetry Events</span>
            </div>

            <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#3E3749]/70">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Event</th>
                    <th className="py-3 px-4">Item</th>
                    <th className="py-3 px-4">Drawer</th>
                    <th className="py-3 px-4">Source</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {activeCase.events.map((event) => (
                    <tr key={event.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-[#3A105B]">{event.timestamp}</td>
                      <td className="py-3 px-4 font-semibold text-[#3E3749]">{event.eventName}</td>
                      <td className="py-3 px-4 text-[#3E3749]/80">{event.item || '—'}</td>
                      <td className="py-3 px-4 text-[#3E3749]/80">{event.drawer || '—'}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EEF4F8] text-[#3A105B]">
                          {event.source}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-[#2D8A68]">
                        {event.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Action Jump */}
          <div className="p-4 bg-[#EEF4F8] rounded-xl border border-[#739DB5]/30 flex items-center justify-between">
            <div className="text-xs">
              <span className="font-bold text-[#3A105B]">Automatic Restocking Request Created: </span>
              <span className="text-[#3E3749]/80">Epinephrine (1 unit) & IV Cannula (3 units) flagged for replenishment.</span>
            </div>
            <button
              onClick={() => setCurrentTab('restocking')}
              className="px-4 py-2 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
            >
              <span>View Restocking</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
