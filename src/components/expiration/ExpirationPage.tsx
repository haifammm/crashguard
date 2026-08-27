import React from 'react';
import { Clock, AlertTriangle, CheckCircle, Package, ArrowRight } from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const ExpirationPage: React.FC = () => {
  const { inventory, replaceExpiredItem, createRestockRequest, setCurrentTab } = useCrashFlow();

  const expiredItems = inventory.filter(i => i.status === 'expired');
  const expiringSoonItems = inventory.filter(i => i.status === 'expiring_soon');

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Expiration Monitoring</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30">
              {expiringSoonItems.length + expiredItems.length} Monitored
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Continuous shelf-life auditing for medications, sterile packs, and defibrillation electrodes.
          </p>
        </div>

        <button
          onClick={() => setCurrentTab('restocking')}
          className="px-4 py-2 bg-[#EEF4F8] hover:bg-[#739DB5]/20 text-[#3A105B] rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors border border-[#739DB5]/30"
        >
          <span>View Restocking Queue</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid: Expiring Soon (<30 Days) & Expired Items (Section 23) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Expiring Soon (<30 Days) */}
        <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FDF7EC] flex items-center justify-center text-[#C47D16]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#3A105B]">Expiring Soon</h3>
                <p className="text-xs text-[#3E3749]/70">Expires in under 30 days</p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30">
              {expiringSoonItems.length} Approaching
            </span>
          </div>

          <div className="space-y-3">
            {expiringSoonItems.length === 0 ? (
              <div className="py-8 text-center bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] text-xs text-[#3E3749]/60">
                No items expiring within the next 30 days.
              </div>
            ) : (
              expiringSoonItems.map((item) => (
                <div 
                  key={item.id}
                  className="p-4 bg-[#FDF7EC]/30 rounded-xl border border-[#C47D16]/30 space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-[#3A105B]">{item.name}</h4>
                      <div className="text-[11px] text-[#3E3749]/70 mt-0.5">{item.drawerName} • Slot {item.slot}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-[#C47D16] border border-[#C47D16]/30">
                      Expires in 12 days
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#C47D16]/20">
                    <span className="font-semibold text-[#C47D16]">⚠ Replace Soon</span>
                    <button
                      onClick={() => {
                        createRestockRequest(item.id, 'Approaching 30-day expiration threshold');
                        setCurrentTab('restocking');
                      }}
                      className="px-3.5 py-1.5 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white font-semibold rounded-lg text-xs shadow-xs transition-colors"
                    >
                      Schedule Restock
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Expired Items */}
        <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FDF2F3] flex items-center justify-center text-[#BA3B46]">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#3A105B]">Expired Items</h3>
                <p className="text-xs text-[#3E3749]/70">Immediate exchange required</p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF2F3] text-[#BA3B46] border border-[#BA3B46]/30">
              {expiredItems.length} Critical
            </span>
          </div>

          <div className="space-y-3">
            {expiredItems.length === 0 ? (
              <div className="py-8 text-center bg-[#EFF8F4] rounded-xl border border-[#2D8A68]/30 text-xs text-[#2D8A68] font-bold">
                <CheckCircle className="w-6 h-6 mx-auto mb-1.5 text-[#2D8A68]" />
                Zero expired supplies! All items on Cart #02 are compliant.
              </div>
            ) : (
              expiredItems.map((item) => (
                <div 
                  key={item.id}
                  className="p-4 bg-[#FDF2F3]/40 rounded-xl border border-[#BA3B46]/30 space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-[#3A105B]">{item.name}</h4>
                      <div className="text-[11px] text-[#3E3749]/70 mt-0.5">{item.drawerName} • Slot {item.slot}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-[#BA3B46] border border-[#BA3B46]/30">
                      Expired 3 days ago
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#BA3B46]/20">
                    <span className="font-bold text-[#BA3B46]">🔴 Replace Required</span>
                    <button
                      onClick={() => replaceExpiredItem(item.id)}
                      className="px-3.5 py-1.5 bg-[#BA3B46] hover:bg-[#BA3B46]/90 text-white font-semibold rounded-lg text-xs shadow-xs transition-colors"
                    >
                      Replace Item
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
