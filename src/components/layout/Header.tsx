import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  Play, 
  AlertCircle, 
  Package,
  X
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { NavigationTab } from '../../types';

export const Header: React.FC = () => {
  const { 
    currentTab, 
    setCurrentTab, 
    searchQuery, 
    setSearchQuery, 
    isSimMode, 
    setIsSimMode,
    alerts, 
    inventory, 
    startDemo,
    activeCodeBlue
  } = useCrashFlow();

  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const alertsRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (alertsRef.current && !alertsRef.current.contains(event.target as Node)) {
        setIsAlertsOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getPageTitle = (tab: NavigationTab) => {
    switch (tab) {
      case 'dashboard': return { title: 'CrashGuard Dashboard', subtitle: 'Monitor crash cart readiness and Code Blue activity at a glance.' };
      case 'smart_carts': return { title: 'Smart Crash Carts', subtitle: 'Fleet status, readiness scores, and sensor connectivity.' };
      case 'digital_twin': return { title: 'Live Tracking', subtitle: 'Live 3D drawer and sensor telemetry for Crash Cart #02' };
      case 'verification': return { title: 'Verify Item', subtitle: 'RFID & Barcode standardized location verification.' };
      case 'inventory': return { title: 'Inventory & Supplies', subtitle: 'Track every medication and supply inside each crash cart.' };
      case 'expiration': return { title: 'Expiration Monitoring', subtitle: 'Proactive replacement for expiring & expired medications.' };
      case 'alerts': return { title: 'Alerts', subtitle: 'Active alerts requiring attention across all crash carts.' };
      case 'code_blue': return { title: 'Code Blue', subtitle: 'Live event capture and real-time resuscitation tracking.' };
      case 'records': return { title: 'Code Blue Records', subtitle: 'Post-event structured records and automated usage audit.' };
      case 'restocking': return { title: 'Restocking', subtitle: 'Automated restocking requests and replenishment workflow.' };
      case 'settings': return { title: 'Settings', subtitle: 'Hardware sensor parameters and simulation environment.' };
      default: return { title: 'CrashGuard', subtitle: 'Smart Crash Cart System' };
    }
  };

  const { title, subtitle } = getPageTitle(currentTab);

  // Filtered search items
  const filteredItems = searchQuery.trim() === '' 
    ? [] 
    : inventory.filter(i => 
        i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.slot.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.drawerName.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);

  return (
    <header className="h-20 bg-white border-b border-[#E2E8F0] px-8 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      {/* Title & Context */}
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-xl font-bold text-[#3A105B] tracking-tight">{title}</h1>
          {activeCodeBlue && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FDF2F3] text-[#BA3B46] border border-[#BA3B46]/30">
              <span className="w-2 h-2 rounded-full bg-[#BA3B46] animate-pulse"></span>
              ● CODE BLUE ACTIVE
            </span>
          )}
        </div>
        <p className="text-xs text-[#3E3749]/70 font-normal">{subtitle}</p>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-md mx-8 relative" ref={searchRef}>
        <div className="relative">
          <Search className="w-4 h-4 text-[#739DB5] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search crash carts, medications, records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            className="w-full pl-10 pr-10 py-2 text-xs bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#3A105B]/20 focus:border-[#3A105B] text-[#3E3749] placeholder-[#3E3749]/40 transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3E3749]/40 hover:text-[#3A105B]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Live Search Autocomplete Popover */}
        {isSearchFocused && searchQuery.trim() !== '' && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#E2E8F0] p-2 z-50">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#739DB5] px-2 py-1">
              Matching Items & Supplies ({filteredItems.length})
            </div>
            {filteredItems.length === 0 ? (
              <div className="text-xs text-[#3E3749]/60 p-3 text-center">No items matching "{searchQuery}"</div>
            ) : (
              <div className="space-y-1">
                {filteredItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab('inventory');
                      setIsSearchFocused(false);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[#F8FAFC] text-left transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-md bg-[#F4EEF8] flex items-center justify-center text-[#3A105B]">
                        <Package className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#3E3749]">{item.name}</div>
                        <div className="text-[10px] text-[#3E3749]/60">{item.drawerName} • Slot {item.slot}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-[#3A105B]">{item.currentQty} / {item.requiredQty}</span>
                      <div className="text-[9px] uppercase font-semibold text-[#3E3749]/60">{item.status}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Interactive Guided Demo Button */}
        <button
          onClick={startDemo}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#3A105B] hover:bg-[#3A105B]/90 text-white rounded-xl text-xs font-semibold shadow-sm transition-transform active:scale-95 border border-[#3A105B]"
        >
          <Play className="w-3.5 h-3.5 fill-white text-white" />
          <span>▶ START DEMO</span>
        </button>

        {/* Simulation Mode Badge */}
        <div 
          onClick={() => setIsSimMode(!isSimMode)}
          className="flex items-center gap-2 px-3 py-1.5 bg-[#EEF4F8] rounded-xl border border-[#739DB5]/40 cursor-pointer hover:bg-[#739DB5]/10 transition-colors"
          title="Tells judges that RFID and drawer sensors are simulated"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#739DB5] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#739DB5]"></span>
          </span>
          <span className="text-[11px] font-semibold text-[#3E3749]">● Simulation</span>
        </div>

        {/* Notification Bell with Dropdown */}
        <div className="relative" ref={alertsRef}>
          <button
            onClick={() => setIsAlertsOpen(!isAlertsOpen)}
            className="w-10 h-10 rounded-xl bg-[#F8FAFC] hover:bg-[#EEF4F8] border border-[#E2E8F0] flex items-center justify-center text-[#3E3749] transition-colors relative"
            aria-label="Alerts"
          >
            <Bell className="w-4 h-4 text-[#3E3749]" />
            {alerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#BA3B46] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                {alerts.length}
              </span>
            )}
          </button>

          {/* Notifications Flyout */}
          {isAlertsOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-4 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <span className="text-xs font-bold text-[#3A105B]">Active Alerts ({alerts.length})</span>
                <button
                  onClick={() => {
                    setCurrentTab('alerts');
                    setIsAlertsOpen(false);
                  }}
                  className="text-[11px] text-[#739DB5] hover:text-[#3A105B] font-semibold hover:underline"
                >
                  View All
                </button>
              </div>
              <div className="py-2 space-y-2 max-h-64 overflow-y-auto">
                {alerts.slice(0, 3).map(alert => (
                  <div 
                    key={alert.id} 
                    onClick={() => {
                      setCurrentTab('alerts');
                      setIsAlertsOpen(false);
                    }}
                    className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all hover:border-[#3A105B] ${
                      alert.type === 'critical' 
                        ? 'bg-[#FDF2F3] border-[#BA3B46]/30 text-[#3E3749]' 
                        : alert.type === 'warning'
                        ? 'bg-[#FDF7EC] border-[#C47D16]/30 text-[#3E3749]'
                        : 'bg-[#EEF4F8] border-[#739DB5]/30 text-[#3E3749]'
                    }`}
                  >
                    <div className="font-semibold flex items-center gap-1.5 text-[#3A105B]">
                      <AlertCircle className="w-3.5 h-3.5 text-[#C47D16]" />
                      <span>{alert.title}</span>
                    </div>
                    <p className="text-[11px] text-[#3E3749]/80 mt-1 line-clamp-2">{alert.description}</p>
                    <div className="text-[10px] text-[#3E3749]/50 mt-1.5 flex justify-between items-center">
                      <span>Crash Cart #{alert.cartId}</span>
                      <span className="font-medium text-[#739DB5]">{alert.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-3 border-l border-[#E2E8F0]">
          <div className="w-10 h-10 rounded-full bg-[#3A105B] text-white flex items-center justify-center font-bold text-xs shadow-sm">
            RN
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold text-[#3A105B] leading-tight">Sarah Jenkins, RN</div>
            <div className="text-[10px] font-normal text-[#3E3749]/70">Emergency Department</div>
          </div>
        </div>
      </div>
    </header>
  );
};
