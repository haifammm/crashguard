import React, { useState } from 'react';
import { CheckCircle, AlertTriangle, Radio, Layers, MapPin, Eye } from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';

export const CrashCartReadinessSection: React.FC = () => {
  const { carts, setSelectedCartId, setCurrentTab, selectedCartId } = useCrashFlow();
  const [filter, setFilter] = useState<'all' | 'ready' | 'attention'>('all');

  const filteredCarts = carts.filter(cart => {
    if (filter === 'ready') return cart.status === 'ready';
    if (filter === 'attention') return cart.status !== 'ready';
    return true;
  });

  const handleViewCart = (cartId: string) => {
    setSelectedCartId(cartId);
    setCurrentTab('digital_twin');
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#3A105B]">Crash Cart Readiness</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#EEF4F8] text-[#739DB5] font-semibold">
              {carts.filter(c => c.status === 'ready').length}/{carts.length} Ready
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-0.5">
            Instant operational verification across all 5 hospital crash carts
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-[#E2E8F0] self-start sm:self-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
              filter === 'all' ? 'bg-[#3A105B] text-white shadow-sm' : 'text-[#3E3749]/70 hover:text-[#3A105B]'
            }`}
          >
            All ({carts.length})
          </button>
          <button
            onClick={() => setFilter('ready')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
              filter === 'ready' ? 'bg-[#3A105B] text-white shadow-sm' : 'text-[#3E3749]/70 hover:text-[#3A105B]'
            }`}
          >
            ● Ready ({carts.filter(c => c.status === 'ready').length})
          </button>
          <button
            onClick={() => setFilter('attention')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
              filter === 'attention' ? 'bg-[#3A105B] text-white shadow-sm' : 'text-[#3E3749]/70 hover:text-[#3A105B]'
            }`}
          >
            ⚠ Attention ({carts.filter(c => c.status !== 'ready').length})
          </button>
        </div>
      </div>

      {/* Crash Cart Readiness Grid (5 Carts) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-5">
        {filteredCarts.map((cart) => {
          const isReady = cart.status === 'ready';
          const isSelected = selectedCartId === cart.id;

          return (
            <div
              key={cart.id}
              className={`rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-[#3A105B] bg-[#F4EEF8]/30 shadow-md ring-1 ring-[#3A105B]'
                  : isReady
                  ? 'border-[#E2E8F0] bg-white hover:border-[#3A105B]/30 hover:shadow-sm'
                  : 'border-[#C47D16]/40 bg-[#FDF7EC]/30 hover:border-[#C47D16]'
              }`}
            >
              <div>
                {/* Cart Header: Number + Status */}
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E2E8F0]/80">
                  <span className="text-xs font-bold text-[#3A105B]">{cart.name}</span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isReady
                        ? 'bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30'
                        : 'bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30'
                    }`}
                  >
                    {isReady ? '● READY' : '⚠ ATTN'}
                  </span>
                </div>

                {/* Status Matrix */}
                <div className="space-y-2 py-3 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Inventory</span>
                    <span className="text-xs font-bold text-[#3A105B]">{cart.inventoryPercent}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Expiration</span>
                    <span className={`text-[11px] font-semibold ${isReady ? 'text-[#2D8A68]' : 'text-[#C47D16]'}`}>
                      {cart.expirationDetail}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">RFID</span>
                    <span className="text-[11px] font-semibold text-[#2D8A68] flex items-center gap-0.5">
                      ✓ Active
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Sensors</span>
                    <span className="text-[11px] font-semibold text-[#2D8A68] flex items-center gap-0.5">
                      ✓ Active
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="pt-2 border-t border-[#E2E8F0]/80 flex items-center gap-1 text-[11px] text-[#3E3749]">
                  <MapPin className="w-3 h-3 text-[#739DB5] flex-shrink-0" />
                  <span className="font-medium truncate">{cart.location}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-3 pt-2.5 border-t border-[#E2E8F0]">
                <button
                  onClick={() => handleViewCart(cart.id)}
                  className={`w-full py-1.5 px-2 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1 ${
                    isSelected
                      ? 'bg-[#3A105B] text-white hover:bg-[#3A105B]/90 shadow-sm'
                      : 'bg-[#EEF4F8] hover:bg-[#3A105B] text-[#3A105B] hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Live Tracking</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
