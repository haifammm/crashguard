import React, { useState } from 'react';
import { 
  Activity, 
  MapPin, 
  CheckCircle, 
  AlertTriangle, 
  Layers, 
  Radio,
  Eye,
  Package
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { CartStatus } from '../../types';

export const SmartCrashCartsPage: React.FC = () => {
  const { 
    carts, 
    setSelectedCartId, 
    setCurrentTab 
  } = useCrashFlow();

  const [statusFilter, setStatusFilter] = useState<'all' | CartStatus>('all');

  const filteredCarts = carts.filter(c => statusFilter === 'all' || c.status === statusFilter);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Smart Crash Carts</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EEF4F8] text-[#739DB5] border border-[#739DB5]/30">
              {carts.length} Fleet Units
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Real-time readiness monitoring, RFID inventory connectivity, and automated telemetry across all hospital units.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#F8FAFC] p-1.5 rounded-xl border border-[#E2E8F0]">
          {(['all', 'ready', 'attention', 'in_use'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize ${
                statusFilter === filter
                  ? 'bg-[#3A105B] text-white shadow-sm'
                  : 'text-[#3E3749]/70 hover:text-[#3A105B]'
              }`}
            >
              {filter === 'all' ? `All (${carts.length})` : `${filter.replace('_', ' ')} (${carts.filter(c => c.status === filter).length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Fleet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCarts.map((cart) => {
          const isReady = cart.status === 'ready';

          return (
            <div
              key={cart.id}
              className={`bg-white rounded-2xl p-5 border transition-all flex flex-col justify-between space-y-4 ${
                isReady
                  ? 'border-[#E2E8F0] hover:border-[#3A105B]/40 hover:shadow-md'
                  : 'border-[#C47D16]/40 bg-[#FDF7EC]/20 hover:border-[#C47D16]'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between pb-3 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF4F8] flex items-center justify-center text-[#3A105B] font-bold text-xs">
                      #{cart.id}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#3A105B]">{cart.name}</h3>
                      <div className="text-[11px] text-[#3E3749]/70 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#739DB5]" />
                        <span>{cart.location}</span>
                      </div>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isReady 
                      ? 'bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30' 
                      : 'bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30'
                  }`}>
                    {isReady ? '● READY' : '⚠ ATTENTION'}
                  </span>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2.5 py-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Inventory</span>
                    <div className="text-sm font-bold text-[#3A105B]">{cart.inventoryPercent}%</div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Expiration</span>
                    <div className={`text-xs font-semibold ${isReady ? 'text-[#2D8A68]' : 'text-[#C47D16]'}`}>
                      {cart.expirationDetail}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">RFID</span>
                    <div className="text-xs font-semibold text-[#2D8A68] flex items-center gap-1">
                      <Radio className="w-3 h-3 text-[#739DB5]" /> ✓ Connected
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Sensors</span>
                    <div className="text-xs font-semibold text-[#2D8A68] flex items-center gap-1">
                      <Layers className="w-3 h-3 text-[#739DB5]" /> ✓ Connected
                    </div>
                  </div>
                </div>

                {/* Environmental */}
                <div className="pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#3E3749]/70">
                  <span>Battery: <strong className="text-[#3A105B]">{cart.batteryPercent}%</strong></span>
                  <span>Temp: <strong className="text-[#3A105B]">{cart.tempCelsius}°C</strong></span>
                  <span>Humidity: <strong className="text-[#3A105B]">{cart.humidityPercent}%</strong></span>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E2E8F0]">
                <button
                  onClick={() => {
                    setSelectedCartId(cart.id);
                    setCurrentTab('digital_twin');
                  }}
                  className="py-2 px-3 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Live Tracking</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedCartId(cart.id);
                    setCurrentTab('inventory');
                  }}
                  className="py-2 px-3 bg-[#EEF4F8] hover:bg-[#739DB5]/20 text-[#3A105B] font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-[#739DB5]/30"
                >
                  <Package className="w-3.5 h-3.5 text-[#739DB5]" />
                  <span>View Items</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
