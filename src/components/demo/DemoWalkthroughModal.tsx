import React from 'react';
import { 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  CheckCircle, 
  RotateCcw,
  Flame,
  Layers,
  Radio,
  Package,
  ShieldCheck,
  Zap,
  FileText
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const DemoWalkthroughModal: React.FC = () => {
  const { 
    isDemoOpen, 
    demoStep, 
    nextDemoStep, 
    prevDemoStep, 
    closeDemo, 
    goToDemoStep,
    resetDemoToInitial 
  } = useCrashFlow();

  if (!isDemoOpen) return null;

  const stepsData = [
    {
      step: 1,
      phase: 'BEFORE CODE BLUE',
      title: 'Crash Cart #02 is READY',
      description: 'Crash Cart #02 is located in Trauma Bay, fully verified with 100% readiness score and all 6 drawers intact.',
      icon: Layers,
      highlight: 'Crash Cart #02 ● READY (Trauma Bay)'
    },
    {
      step: 2,
      phase: 'BEFORE CODE BLUE',
      title: 'Simulate RFID Verification of Drawer 4',
      description: 'The smart cart scans Drawer 4 and confirms Epinephrine 1mg is correctly seated in Slot B2.',
      icon: Radio,
      highlight: '✓ VERIFIED: Epinephrine • Drawer 4 (Slot B2)'
    },
    {
      step: 3,
      phase: 'DURING CODE BLUE',
      title: 'Code Blue Initiated for Case CB-0248',
      description: 'Clinical resuscitation starts. Live timer and automatic multi-sensor capture activate.',
      icon: Flame,
      highlight: '🔴 CODE BLUE ACTIVE: Case CB-0248 • Cart #02'
    },
    {
      step: 4,
      phase: 'DURING CODE BLUE',
      title: 'Drawer 4 Opens',
      description: 'Magnetic reed sensor detects Drawer 4 (Medications) opened at 90° angle.',
      icon: Layers,
      highlight: '10:31:04 — Drawer 4 Opened — Source: Drawer Sensor'
    },
    {
      step: 5,
      phase: 'DURING CODE BLUE',
      title: 'Epinephrine is Identified',
      description: 'RFID reader inside Drawer 4 detects Epinephrine 1mg/10mL at Slot B2.',
      icon: Radio,
      highlight: '10:31:08 — Epinephrine Identified — Source: RFID'
    },
    {
      step: 6,
      phase: 'DURING CODE BLUE',
      title: 'Epinephrine is Removed (Quantity 5 → 4)',
      description: 'RFID antenna detects removal of 1 vial. Quantity decrements in real time.',
      icon: Package,
      highlight: '10:31:12 — Epinephrine Removed — Source: RFID'
    },
    {
      step: 7,
      phase: 'DURING CODE BLUE',
      title: 'Event Appears in Code Blue Timeline',
      description: 'System automatically logs stock change and timeline entry with zero manual charting.',
      icon: Sparkles,
      highlight: '10:31:18 — Inventory Updated 5 → 4 — Source: System'
    },
    {
      step: 8,
      phase: 'AFTER CODE BLUE',
      title: 'Code Blue is Ended',
      description: 'Resuscitation finishes. Timer stops, telemetry stream freezes, and audit compilation begins.',
      icon: Zap,
      highlight: 'End Code Blue — Duration: 18:42'
    },
    {
      step: 9,
      phase: 'AFTER CODE BLUE',
      title: 'Code Blue Record is Generated',
      description: 'Structured post-event record compiles all 12 events, medications used, and equipment removed.',
      icon: FileText,
      highlight: 'Case CB-0248 Record Finalized (12 Events)'
    },
    {
      step: 10,
      phase: 'AFTER CODE BLUE',
      title: 'System Detects LOW STOCK',
      description: 'Automated inventory reconciliation flags Epinephrine at 4 / 5 and generates attention alert.',
      icon: Package,
      highlight: '⚠ LOW STOCK: Epinephrine 4 / 5 remaining'
    },
    {
      step: 11,
      phase: 'RESTOCKING',
      title: 'Restocking Request #RF-024 is Created',
      description: 'Automatic pharmacy request #RF-024 created for Crash Cart #02 Epinephrine (1 unit).',
      icon: RotateCcw,
      highlight: 'Request #RF-024 Created (Pending Approval)'
    },
    {
      step: 12,
      phase: 'RESTOCKED',
      title: 'Item is Restocked, Cart Returns to READY',
      description: 'Pharmacy marks request restocked. Quantity returns to 5 / 5 and cart status returns to READY.',
      icon: ShieldCheck,
      highlight: 'Epinephrine 5 / 5 ✓ READY — Crash Cart Ready'
    }
  ];

  const currentStepData = stepsData[demoStep - 1];
  const StepIcon = currentStepData.icon;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full px-4 select-none">
      <div className="bg-[#3A105B] rounded-2xl p-5 text-white shadow-xl border-2 border-white/20 relative overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-white/20">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EEF4F8] text-[#3A105B] uppercase tracking-wider">
              {currentStepData.phase}
            </span>
            <span className="text-xs font-mono font-bold text-[#739DB5]">
              Step {demoStep} of 12
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetDemoToInitial}
              title="Reset Demo to Step 1"
              className="p-1 text-white/70 hover:text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={closeDemo}
              className="p-1 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Step Content */}
        <div className="py-3.5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white flex-shrink-0 border border-white/20 shadow-sm">
              <StepIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-tight">
                {currentStepData.title}
              </h3>
              <p className="text-xs text-white/80 font-normal mt-1 leading-snug">
                {currentStepData.description}
              </p>
            </div>
          </div>

          {/* Highlight Pill */}
          <div className="p-2.5 bg-black/20 rounded-xl border border-white/15 text-xs font-semibold text-[#739DB5] flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C47D16] flex-shrink-0" />
            <span className="truncate">{currentStepData.highlight}</span>
          </div>
        </div>

        {/* Progress Bar (12 Steps) */}
        <div className="grid grid-cols-12 gap-1 py-1">
          {stepsData.map((s) => (
            <div
              key={s.step}
              onClick={() => goToDemoStep(s.step)}
              className={`h-1.5 rounded-full cursor-pointer transition-all ${
                s.step === demoStep
                  ? 'bg-white shadow'
                  : s.step < demoStep
                  ? 'bg-[#739DB5]'
                  : 'bg-white/20'
              }`}
            ></div>
          ))}
        </div>

        {/* Stepper Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-white/20">
          <button
            onClick={prevDemoStep}
            disabled={demoStep === 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="text-[10px] font-semibold text-white/60">
            Interactive Scenario
          </div>

          {demoStep < 12 ? (
            <button
              onClick={nextDemoStep}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-white text-[#3A105B] hover:bg-white/90 rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={closeDemo}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-[#2D8A68] hover:bg-[#2D8A68]/90 text-white rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95"
            >
              <span>Complete Demo ✓</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
