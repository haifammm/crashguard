import React from 'react';
import { AlertCircle, AlertTriangle, ArrowRight, CheckCircle, Clock } from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const CriticalAlertsWidget: React.FC = () => {
  const { 
    alerts, 
    setCurrentTab, 
    createRestockRequest, 
    setSelectedCartId
  } = useCrashFlow();

  const handleAction = (alert: any) => {
    if (alert.actionType === 'restock' && alert.itemId) {
      createRestockRequest(alert.itemId, 'Low stock threshold reached');
      setCurrentTab('restocking');
    } else if (alert.actionType === 'replace' || alert.actionLabel === 'View Item') {
      setCurrentTab('inventory');
    } else {
      setSelectedCartId(alert.cartId);
      setCurrentTab('digital_twin');
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FDF7EC] flex items-center justify-center text-[#C47D16] border border-[#C47D16]/30">
              <AlertTriangle className="w-5 h-5 text-[#C47D16]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#3A105B]">Critical Alerts</h2>
              <p className="text-xs text-[#3E3749]/70">Active low stock and expiration warnings</p>
            </div>
          </div>

          <button
            onClick={() => setCurrentTab('alerts')}
            className="text-xs font-semibold text-[#739DB5] hover:text-[#3A105B] flex items-center gap-1 hover:underline"
          >
            <span>View All ({alerts.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {alerts.length === 0 ? (
            <div className="py-8 text-center bg-[#F8FAFC] rounded-xl border border-dashed border-[#E2E8F0]">
              <CheckCircle className="w-8 h-8 mx-auto text-[#2D8A68] mb-2" />
              <div className="text-xs font-bold text-[#3A105B]">No Active Alerts</div>
              <p className="text-[11px] text-[#3E3749]/70">All crash carts & inventory are 100% compliant</p>
            </div>
          ) : (
            alerts.slice(0, 4).map((alert) => {
              const isLowStock = alert.title.includes('LOW STOCK');
              const isExpiring = alert.title.includes('EXPIRING') || alert.title.includes('EXPIRED');

              return (
                <div
                  key={alert.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    isLowStock
                      ? 'bg-[#FDF7EC]/50 border-[#C47D16]/30 text-[#3E3749]'
                      : isExpiring
                      ? 'bg-[#FDF2F3]/50 border-[#BA3B46]/30 text-[#3E3749]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#3E3749]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 bg-white border border-[#E2E8F0]">
                        {isLowStock ? <AlertTriangle className="w-3.5 h-3.5 text-[#C47D16]" /> : <Clock className="w-3.5 h-3.5 text-[#BA3B46]" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#3A105B]">{alert.title}</div>
                        <div className="text-[10px] font-semibold text-[#3E3749]/70 mt-0.5">
                          Crash Cart #{alert.cartId} • {alert.drawer}
                        </div>
                        <p className="text-xs text-[#3E3749]/80 mt-1">{alert.description}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAction(alert)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#3A105B] hover:bg-[#3A105B]/90 text-white whitespace-nowrap shadow-xs transition-colors"
                    >
                      {alert.actionLabel}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#3E3749]/70">
        <span>Automatic telemetry remediation</span>
        <span className="font-semibold text-[#3A105B]">Continuous BLE Scan</span>
      </div>
    </div>
  );
};
