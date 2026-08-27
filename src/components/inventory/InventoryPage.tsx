import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  XCircle, 
  Radio,
  Barcode,
  Layers,
  Sparkles,
  RotateCcw,
  Check,
  RefreshCw,
  ScanLine,
  Eye,
  Sliders
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { ItemCategory, ItemStatus } from '../../types';

export const InventoryPage: React.FC = () => {
  const { 
    inventory, 
    updateItemQuantity, 
    createRestockRequest, 
    setCurrentTab,
    replaceExpiredItem,
    scanVerification,
    runScanVerification,
    correctMisplacedItem,
    resetScanVerification
  } = useCrashFlow();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'low_stock' | 'missing' | 'expiring_soon' | 'expired' | 'misplaced'>('all');
  const [activeTab, setActiveTab] = useState<'inventory_table' | 'standardized_locations' | 'verify_item' | 'expiration_monitoring'>('inventory_table');

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.drawerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.slot.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.rfidTag.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: ItemStatus) => {
    switch (status) {
      case 'ready':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30">
            <CheckCircle className="w-3 h-3" /> Ready
          </span>
        );
      case 'low_stock':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30">
            <AlertTriangle className="w-3 h-3" /> Low Stock
          </span>
        );
      case 'missing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF2F3] text-[#BA3B46] border border-[#BA3B46]/30">
            <XCircle className="w-3 h-3" /> Missing
          </span>
        );
      case 'expiring_soon':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30">
            <Clock className="w-3 h-3" /> Expiring Soon
          </span>
        );
      case 'expired':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FDF2F3] text-[#BA3B46] border border-[#BA3B46]/30">
            <AlertTriangle className="w-3 h-3" /> Expired
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3A105B]">Inventory</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EEF4F8] text-[#739DB5] border border-[#739DB5]/30">
              {inventory.length} Standardized Items
            </span>
          </div>
          <p className="text-xs text-[#3E3749]/70 mt-1">
            Track every medication and supply inside each crash cart.
          </p>
        </div>

        {/* Feature Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-[#F8FAFC] p-1.5 rounded-xl border border-[#E2E8F0]">
          <button
            onClick={() => setActiveTab('inventory_table')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'inventory_table' ? 'bg-[#3A105B] text-white shadow-sm' : 'text-[#3E3749]/70 hover:text-[#3A105B]'
            }`}
          >
            Inventory Table
          </button>
          <button
            onClick={() => setActiveTab('standardized_locations')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'standardized_locations' ? 'bg-[#3A105B] text-white shadow-sm' : 'text-[#3E3749]/70 hover:text-[#3A105B]'
            }`}
          >
            Standardized Locations
          </button>
          <button
            onClick={() => setActiveTab('verify_item')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'verify_item' ? 'bg-[#3A105B] text-white shadow-sm' : 'text-[#3E3749]/70 hover:text-[#3A105B]'
            }`}
          >
            Verify Item (Scanner)
          </button>
          <button
            onClick={() => setActiveTab('expiration_monitoring')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'expiration_monitoring' ? 'bg-[#3A105B] text-white shadow-sm' : 'text-[#3E3749]/70 hover:text-[#3A105B]'
            }`}
          >
            Expiration Monitoring
          </button>
        </div>
      </div>

      {/* VIEW 1: INVENTORY TABLE (Sections 18 & 19) */}
      {activeTab === 'inventory_table' && (
        <div className="space-y-4">
          {/* Search & Filters */}
          <div className="bg-white rounded-2xl p-4 border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#739DB5] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search medication or supply..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#3A105B]/20 text-[#3E3749]"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'All' },
                { id: 'ready', label: 'Ready' },
                { id: 'low_stock', label: 'Low Stock' },
                { id: 'missing', label: 'Missing' },
                { id: 'expiring_soon', label: 'Expiring Soon' },
                { id: 'expired', label: 'Expired' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setStatusFilter(f.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    statusFilter === f.id
                      ? 'bg-[#3A105B] text-white shadow-sm'
                      : 'bg-[#F8FAFC] text-[#3E3749]/70 hover:text-[#3A105B] border border-[#E2E8F0]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table (Columns per Section 19: Item, Cart, Location, Current, Required, Expiration, Status) */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#3E3749]/70">
                    <th className="py-3.5 px-5">Item</th>
                    <th className="py-3.5 px-4">Cart</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4 text-center">Current</th>
                    <th className="py-3.5 px-4 text-center">Required</th>
                    <th className="py-3.5 px-4">Expiration</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-xs">
                  {filteredInventory.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                      {/* Item */}
                      <td className="py-3.5 px-5">
                        <div className="font-bold text-[#3A105B]">{item.name}</div>
                        <div className="text-[10px] text-[#3E3749]/60 font-mono mt-0.5">
                          {item.rfidTag} • NDC {item.barcode}
                        </div>
                      </td>

                      {/* Cart */}
                      <td className="py-3.5 px-4 font-semibold text-[#3A105B]">
                        Cart #02
                      </td>

                      {/* Location */}
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-[#3E3749]">
                          Drawer {item.drawerId} — {item.slot}
                        </span>
                      </td>

                      {/* Current */}
                      <td className="py-3.5 px-4 text-center font-bold text-sm text-[#3A105B]">
                        <span className={`px-2 py-0.5 rounded-lg ${
                          item.currentQty < item.requiredQty ? 'bg-[#FDF7EC] text-[#C47D16] border border-[#C47D16]/30' : ''
                        }`}>
                          {item.currentQty}
                        </span>
                      </td>

                      {/* Required */}
                      <td className="py-3.5 px-4 text-center font-semibold text-[#3E3749]/70">
                        {item.requiredQty}
                      </td>

                      {/* Expiration */}
                      <td className="py-3.5 px-4 font-medium text-[#3E3749]">
                        {item.expirationDate}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        {getStatusBadge(item.status)}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-5 text-right">
                        {item.currentQty < item.requiredQty ? (
                          <button
                            onClick={() => {
                              createRestockRequest(item.id, 'Inventory threshold replenishment');
                              setCurrentTab('restocking');
                            }}
                            className="px-2.5 py-1 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors"
                          >
                            Restock
                          </button>
                        ) : (
                          <button
                            onClick={() => updateItemQuantity(item.id, -1)}
                            className="px-2.5 py-1 bg-[#EEF4F8] hover:bg-[#739DB5]/20 text-[#3A105B] rounded-lg text-xs font-semibold transition-colors"
                          >
                            -1 Use
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: STANDARDIZED LOCATIONS (Section 20) */}
      {activeTab === 'standardized_locations' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm">
            <h2 className="text-base font-bold text-[#3A105B] mb-1">Standardized Crash Cart Layout</h2>
            <p className="text-xs text-[#3E3749]/70 mb-5">
              Immediate clarity on: Where should the item be? Where is it now? Is it correct?
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Epinephrine Standardized Location Card */}
              <div className="rounded-2xl border-2 border-[#3A105B] p-5 bg-white shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <h3 className="text-base font-bold text-[#3A105B]">Epinephrine 1mg/10mL</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30">
                    ✓ RFID Verified
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Crash Cart:</span>
                    <span className="font-bold text-[#3A105B]">#02 (Trauma Bay)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Expected location:</span>
                    <span className="font-bold text-[#3A105B]">Drawer 4 — Slot B2</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Current location:</span>
                    <span className="font-bold text-[#2D8A68]">Drawer 4 — Slot B2</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Quantity:</span>
                    <span className="font-bold text-[#3A105B]">
                      {inventory.find(i => i.id === 'item-401')?.currentQty || 5} / 5
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Verification:</span>
                    <span className="font-semibold text-[#2D8A68] flex items-center gap-1">
                      <Radio className="w-3 h-3 text-[#739DB5]" /> ✓ RFID Verified
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#3E3749]/70 font-medium">Status:</span>
                    <span className="font-bold text-[#2D8A68]">✓ Ready</span>
                  </div>
                </div>
              </div>

              {/* Amiodarone Standardized Location Card */}
              <div className="rounded-2xl border border-[#E2E8F0] p-5 bg-white shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <h3 className="text-base font-bold text-[#3A105B]">Amiodarone 150mg/3mL</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30">
                    ✓ RFID Verified
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Crash Cart:</span>
                    <span className="font-bold text-[#3A105B]">#02 (Trauma Bay)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Expected location:</span>
                    <span className="font-bold text-[#3A105B]">Drawer 4 — Slot C1</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Current location:</span>
                    <span className="font-bold text-[#2D8A68]">Drawer 4 — Slot C1</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Quantity:</span>
                    <span className="font-bold text-[#3A105B]">2 / 2</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Verification:</span>
                    <span className="font-semibold text-[#2D8A68]">✓ RFID Verified</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#3E3749]/70 font-medium">Status:</span>
                    <span className="font-bold text-[#2D8A68]">✓ Ready</span>
                  </div>
                </div>
              </div>

              {/* Defibrillator Pads Standardized Location Card */}
              <div className="rounded-2xl border border-[#E2E8F0] p-5 bg-white shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <h3 className="text-base font-bold text-[#3A105B]">Defibrillator Pads</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EFF8F4] text-[#2D8A68] border border-[#2D8A68]/30">
                    ✓ Barcode Verified
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Crash Cart:</span>
                    <span className="font-bold text-[#3A105B]">#02 (Trauma Bay)</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Expected location:</span>
                    <span className="font-bold text-[#3A105B]">Drawer 3 — Slot A2</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Current location:</span>
                    <span className="font-bold text-[#2D8A68]">Drawer 3 — Slot A2</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Quantity:</span>
                    <span className="font-bold text-[#3A105B]">2 / 2</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                    <span className="text-[#3E3749]/70 font-medium">Verification:</span>
                    <span className="font-semibold text-[#2D8A68]">✓ Barcode Verified</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#3E3749]/70 font-medium">Status:</span>
                    <span className="font-bold text-[#2D8A68]">✓ Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: RFID / BARCODE VERIFICATION (Sections 21 & 22) */}
      {activeTab === 'verify_item' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#3A105B]">Verify Item</h2>
              <p className="text-xs text-[#3E3749]/70 mt-1">
                Simulate optical barcode and RFID antenna scans to verify medication placement.
              </p>
            </div>

            {/* Scanning Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => runScanVerification('correct')}
                className="px-5 py-3 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
              >
                <Radio className="w-4 h-4 text-[#739DB5]" />
                <span>Simulate RFID Scan (Epinephrine)</span>
              </button>

              <button
                onClick={() => runScanVerification('defib')}
                className="px-5 py-3 bg-[#EEF4F8] hover:bg-[#739DB5]/20 text-[#3A105B] rounded-xl text-xs font-bold flex items-center gap-2 border border-[#739DB5]/40 transition-all"
              >
                <Barcode className="w-4 h-4 text-[#739DB5]" />
                <span>Simulate Barcode Scan (Defib Pads)</span>
              </button>

              <button
                onClick={() => runScanVerification('misplaced')}
                className="px-5 py-3 bg-[#FDF7EC] hover:bg-[#FDF7EC]/80 text-[#C47D16] rounded-xl text-xs font-bold flex items-center gap-2 border border-[#C47D16]/40 transition-all"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Simulate Incorrect Location (Misplaced)</span>
              </button>
            </div>

            {/* Scan Output Screen */}
            <div className="mt-6 p-6 rounded-2xl border bg-[#F8FAFC] border-[#E2E8F0]">
              {scanVerification.isScanning ? (
                <div className="py-12 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 mx-auto text-[#739DB5] animate-spin" />
                  <div className="text-sm font-bold text-[#3A105B]">Scanning RFID / Barcode...</div>
                  <p className="text-xs text-[#3E3749]/60">Interrogating near-field antenna grid</p>
                </div>
              ) : scanVerification.status === 'verified' ? (
                /* Correct Placement Output (Section 21) */
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[#2D8A68]">
                    <CheckCircle className="w-8 h-8 text-[#2D8A68]" />
                    <div>
                      <h3 className="text-xl font-bold text-[#2D8A68]">✓ VERIFIED</h3>
                      <p className="text-xs text-[#3E3749]/70">Correct Location Confirmed</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 text-xs">
                    <div className="p-4 bg-white rounded-xl border border-[#E2E8F0]">
                      <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Item</span>
                      <div className="text-sm font-bold text-[#3A105B] mt-0.5">
                        {scanVerification.scannedItem?.name || 'Epinephrine 1mg/10mL'}
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded-xl border border-[#E2E8F0]">
                      <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Crash Cart</span>
                      <div className="text-sm font-bold text-[#3A105B] mt-0.5">#02 (Trauma Bay)</div>
                    </div>

                    <div className="p-4 bg-white rounded-xl border border-[#E2E8F0]">
                      <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Drawer</span>
                      <div className="text-sm font-bold text-[#3A105B] mt-0.5">
                        Drawer {scanVerification.detectedDrawer}
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded-xl border border-[#E2E8F0]">
                      <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Slot</span>
                      <div className="text-sm font-bold text-[#3A105B] mt-0.5">
                        Slot {scanVerification.detectedSlot}
                      </div>
                    </div>
                  </div>
                </div>
              ) : scanVerification.status === 'misplaced_error' ? (
                /* Incorrect Location Output (Section 22) */
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[#BA3B46]">
                    <AlertTriangle className="w-8 h-8 text-[#BA3B46]" />
                    <div>
                      <h3 className="text-xl font-bold text-[#BA3B46]">⚠ INCORRECT LOCATION</h3>
                      <p className="text-xs text-[#3E3749]/70">Item detected in wrong drawer</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 text-xs">
                    <div className="p-4 bg-white rounded-xl border border-[#BA3B46]/30">
                      <span className="text-[10px] uppercase font-semibold text-[#3E3749]/60">Expected Location</span>
                      <div className="text-sm font-bold text-[#3A105B] mt-0.5">
                        Drawer 4 — Slot B2
                      </div>
                    </div>

                    <div className="p-4 bg-[#FDF2F3] rounded-xl border border-[#BA3B46]/40">
                      <span className="text-[10px] uppercase font-semibold text-[#BA3B46]">Detected Location</span>
                      <div className="text-sm font-bold text-[#BA3B46] mt-0.5">
                        Drawer 3 — Slot A1
                      </div>
                    </div>
                  </div>

                  {/* Mark Corrected Action Button (Section 22) */}
                  <div className="pt-3">
                    <button
                      onClick={() => correctMisplacedItem('item-401')}
                      className="px-5 py-2.5 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Mark Corrected</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-[#3E3749]/60 space-y-2">
                  <ScanLine className="w-8 h-8 mx-auto text-[#739DB5]" />
                  <div className="font-bold text-[#3A105B]">Scanner Standby</div>
                  <p>Click "Simulate RFID Scan" or "Simulate Barcode Scan" to run test.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: EXPIRATION MONITORING (Section 23) */}
      {activeTab === 'expiration_monitoring' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Expiring Soon Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <h3 className="text-base font-bold text-[#3A105B] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C47D16]" />
                  <span>Expiring Soon (&lt; 30 Days)</span>
                </h3>
                <span className="text-xs px-2.5 py-0.5 bg-[#FDF7EC] text-[#C47D16] font-bold rounded-full border border-[#C47D16]/30">
                  1 item
                </span>
              </div>

              <div className="p-4 rounded-xl border border-[#C47D16]/40 bg-[#FDF7EC]/40 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-[#3A105B] text-sm">Amiodarone 150mg / 3mL</div>
                    <div className="text-[11px] text-[#3E3749]/70 mt-0.5">Crash Cart #04 • Drawer 4 (Slot C1)</div>
                  </div>
                  <span className="font-bold text-[#C47D16] bg-white px-2 py-0.5 rounded border border-[#C47D16]/30">
                    Expires in 12 days
                  </span>
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => {
                      createRestockRequest('item-402', 'Approaching 30-day expiration threshold');
                      setCurrentTab('restocking');
                    }}
                    className="px-3 py-1 bg-[#3A105B] text-white rounded-lg text-xs font-semibold"
                  >
                    Request Replacement
                  </button>
                </div>
              </div>
            </div>

            {/* Expired Card */}
            <div className="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <h3 className="text-base font-bold text-[#3A105B] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#BA3B46]" />
                  <span>Expired Items</span>
                </h3>
                <span className="text-xs px-2.5 py-0.5 bg-[#FDF2F3] text-[#BA3B46] font-bold rounded-full border border-[#BA3B46]/30">
                  0 items on Cart #02
                </span>
              </div>

              <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-center py-8 text-xs text-[#3E3749]/60">
                <CheckCircle className="w-6 h-6 mx-auto mb-2 text-[#2D8A68]" />
                <div className="font-bold text-[#3A105B]">No Expired Items on Crash Cart #02</div>
                <p className="text-[11px] mt-0.5">All active medications & flushes are within valid shelf-life.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
