import React from 'react';
import { AlertTriangle, Clock, MapPin, CheckCircle, ArrowRight, Eye, RotateCcw } from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const AlertsPage: React.FC = () => {
  const { 
    alerts, 
    createRestockRequest, 
    setCurrentTab, 
    setSelectedCartId,
    dismissAlert
  } = useCrashFlow();

  const handleAction = (alert: any) => {
    if (alert.actionType === 'restock' && alert.itemId) {
      createRestockRequest(alert.itemId, 'Alert-driven restock trigger');
      setCurrentTab('restocking');
    } else if (alert.actionType === 'replace' || alert.actionLabel === 'View Item') {
      setCurrentTab('inventory');
    } else if (alert.actionType === 'relocate' || alert.actionLabel === 'Open Live Tracking') {
      setSelectedCartId(alert.cartId);
      setCurrentTab('digital_twin');
    } else {
      setSelectedCartId(alert.cartId);
      setCurrentTab('digital_twin');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Alerts</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30">
              {alerts.length} Active
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Active alerts requiring attention across all crash carts.
          </p>
        </div>

        <button
          onClick={() => setCurrentTab('restocking')}
          className="px-4 py-2 bg-[#EEF4F8] hover:bg-[#739DB5]/20 text-[#3A105B] rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors border border-[#739DB5]/30"
        >
          <RotateCcw className="w-4 h-4" />
          <span>View Restocking Queue</span>
        </button>
      </div>

      {/* Alerts Cards Grid (Section 24) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {alerts.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-12 border border-[#E2E8F0] text-center space-y-3 shadow-sm">
            <CheckCircle className="w-10 h-10 mx-auto text-[#2D8A68]" />
            <h3 className="text-base font-bold text-[#3A105B]">All Clear — No Active Alerts</h3>
            <p className="text-xs text-[#3E3749]/70 max-w-sm mx-auto">
              All 12 crash carts in the fleet are fully stocked and verified.
            </p>
          </div>
        ) : (
          alerts.map((alert) => {
            const isLowStock = alert.title.includes('LOW STOCK');
            const isExpiring = alert.title.includes('EXPIRING') || alert.title.includes('EXPIRED');
            const isLocation = alert.title.includes('LOCATION');

            return (
              <div
                key={alert.id}
                className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:border-[#3A105B]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Alert Category & Badge */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#3A105B] flex items-center gap-1.5">
                      {isLowStock && <AlertTriangle className="w-3.5 h-3.5 text-[#C47D16]" />}
                      {isExpiring && <Clock className="w-3.5 h-3.5 text-[#C47D16]" />}
                      {isLocation && <MapPin className="w-3.5 h-3.5 text-[#BA3B46]" />}
                      {alert.title}
                    </span>
                    <span className="text-xs font-semibold text-[#739DB5]">
                      {alert.timestamp}
                    </span>
                  </div>

                  {/* Details (Section 24 Format) */}
                  <div className="mt-4 space-y-2 text-xs">
                    <div className="text-sm font-bold text-[#3A105B]">
                      Crash Cart #{alert.cartId}
                    </div>

                    <div className="text-xs font-semibold text-[#3E3749]">
                      {alert.itemName || alert.description}
                    </div>

                    <p className="text-xs text-[#3E3749]/70 leading-relaxed">
                      {alert.description}
                    </p>
                  </div>
                </div>

                {/* Action Buttons (Section 24) */}
                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="px-3 py-1.5 text-xs text-[#3E3749]/60 hover:text-[#3A105B] font-semibold transition-colors"
                  >
                    Dismiss
                  </button>

                  <button
                    onClick={() => handleAction(alert)}
                    className="px-4 py-2 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
                  >
                    {alert.actionLabel || (isLowStock ? 'Create Restocking Request' : isExpiring ? 'View Item' : 'Open Live Tracking')}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
