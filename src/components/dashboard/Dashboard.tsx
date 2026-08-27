import React from 'react';
import { MetricCards } from './MetricCards';
import { CrashCartReadinessSection } from './CrashCartReadinessSection';
import { DigitalTwinWidget } from './DigitalTwinWidget';
import { CriticalAlertsWidget } from './CriticalAlertsWidget';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { FileText, ArrowRight, CheckCircle2, Flame, Clock } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { pastRecords, setCurrentTab, setSelectedRecord, activeCodeBlue, startCodeBlue } = useCrashFlow();

  return (
    <div className="space-y-8 pb-12">
      {/* Dashboard Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-[#3A105B] tracking-tight">
            CrashGuard Dashboard
          </h1>
          <p className="text-sm font-normal text-[#3E3749]/80 mt-1">
            Monitor crash cart readiness and Code Blue activity at a glance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (!activeCodeBlue) startCodeBlue('02');
              setCurrentTab('code_blue');
            }}
            className="px-4 py-2 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm transition-all"
          >
            <Flame className="w-4 h-4 text-white" />
            <span>{activeCodeBlue ? 'View Active Code Blue' : 'Simulate Code Blue'}</span>
          </button>
        </div>
      </div>

      {/* Top 4 KPI Status Cards (5 Carts Fleet) */}
      <MetricCards />

      {/* 1. CRASH CART READINESS (Priority #1) */}
      <CrashCartReadinessSection />

      {/* 2. DIGITAL TWIN & 3. ALERTS */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-7">
          <DigitalTwinWidget />
        </div>
        <div className="xl:col-span-5 space-y-8">
          <CriticalAlertsWidget />

          {/* Recent Code Blue Cases Timeline */}
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4EEF8] flex items-center justify-center text-[#3A105B]">
                    <FileText className="w-5 h-5 text-[#3A105B]" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#3A105B]">Code Blue Records</h2>
                    <p className="text-xs text-[#3E3749]/70">Automated post-event telemetry logs</p>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentTab('records')}
                  className="text-xs font-semibold text-[#739DB5] hover:text-[#3A105B] flex items-center gap-1 hover:underline"
                >
                  <span>All Records</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {pastRecords.slice(0, 2).map((record) => (
                  <div
                    key={record.caseId}
                    onClick={() => {
                      setSelectedRecord(record);
                      setCurrentTab('records');
                    }}
                    className="p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF4F8] border border-[#E2E8F0] cursor-pointer transition-all flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#3A105B] border border-[#E2E8F0]">
                        <Flame className="w-4 h-4 text-[#3A105B]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#3A105B]">{record.caseId}</span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.2 bg-[#EEF4F8] text-[#3A105B] rounded">
                            Cart #{record.cartId}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#3E3749]/70 font-normal mt-0.5">
                          {record.room} • {record.events.length} events
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold text-[#3A105B] flex items-center gap-1 justify-end font-mono">
                        <Clock className="w-3 h-3 text-[#739DB5]" />
                        <span>{Math.floor(record.durationSeconds / 60)}m {record.durationSeconds % 60}s</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2D8A68]">
                        <CheckCircle2 className="w-3 h-3" /> Recorded
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#3E3749]/70">
              <span>Audit-ready compliance</span>
              <span className="font-semibold text-[#2D8A68]">✓ 100% EHR Export Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
