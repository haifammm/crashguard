import React from 'react';
import { Activity, AlertTriangle, Clock, Flame, CheckCircle } from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const MetricCards: React.FC = () => {
  const { setCurrentTab, alerts, carts } = useCrashFlow();

  const readyCartsCount = carts.filter(c => c.status === 'ready').length;
  const attentionCartsCount = carts.filter(c => c.status !== 'ready').length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {/* Card 1: CRASH CARTS */}
      <div 
        onClick={() => setCurrentTab('smart_carts')}
        className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-[#3A105B]/40 hover:shadow-md transition-all duration-150 cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#3E3749]/70">CRASH CARTS</span>
          <div className="w-10 h-10 rounded-xl bg-[#EEF4F8] flex items-center justify-center text-[#3A105B]">
            <Activity className="w-5 h-5 text-[#3A105B]" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-[#3A105B]">{carts.length}</div>
        </div>
        <div className="mt-3 flex items-center gap-3 pt-3 border-t border-[#E2E8F0] text-xs">
          <span className="inline-flex items-center gap-1 font-semibold text-[#2D8A68]">
            <CheckCircle className="w-3.5 h-3.5" /> {readyCartsCount} Ready
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#C47D16]">
            <AlertTriangle className="w-3.5 h-3.5" /> {attentionCartsCount} Attention
          </span>
        </div>
      </div>

      {/* Card 2: INVENTORY ALERTS */}
      <div 
        onClick={() => setCurrentTab('alerts')}
        className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-[#3A105B]/40 hover:shadow-md transition-all duration-150 cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#3E3749]/70">INVENTORY ALERTS</span>
          <div className="w-10 h-10 rounded-xl bg-[#FDF7EC] flex items-center justify-center text-[#C47D16]">
            <AlertTriangle className="w-5 h-5 text-[#C47D16]" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-[#3A105B]">{alerts.length}</div>
        </div>
        <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs font-medium text-[#C47D16]">
          Require attention
        </div>
      </div>

      {/* Card 3: EXPIRING ITEMS */}
      <div 
        onClick={() => setCurrentTab('inventory')}
        className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-[#3A105B]/40 hover:shadow-md transition-all duration-150 cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#3E3749]/70">EXPIRING ITEMS</span>
          <div className="w-10 h-10 rounded-xl bg-[#EEF4F8] flex items-center justify-center text-[#739DB5]">
            <Clock className="w-5 h-5 text-[#739DB5]" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-[#3A105B]">3</div>
        </div>
        <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs font-medium text-[#3E3749]/70">
          Within 30 days
        </div>
      </div>

      {/* Card 4: CODE BLUE */}
      <div 
        onClick={() => setCurrentTab('records')}
        className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-[#3A105B]/40 hover:shadow-md transition-all duration-150 cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#3E3749]/70">CODE BLUE</span>
          <div className="w-10 h-10 rounded-xl bg-[#F4EEF8] flex items-center justify-center text-[#3A105B]">
            <Flame className="w-5 h-5 text-[#3A105B]" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-3xl font-extrabold text-[#3A105B]">24</div>
        </div>
        <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs font-medium text-[#3E3749]/70">
          This month
        </div>
      </div>
    </div>
  );
};
