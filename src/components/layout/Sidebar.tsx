import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Layers, 
  Package, 
  AlertTriangle, 
  Flame, 
  FileText, 
  RotateCcw, 
  Sliders, 
  Wifi, 
  Radio, 
  ShieldCheck, 
  Sparkles,
  CheckCircle
} from 'lucide-react';
import { useCrashFlow } from '../../context/CrashFlowContext';
import { NavigationTab } from '../../types';

interface NavItem {
  id: NavigationTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  badgeColor?: string;
  highlight?: boolean;
}

export const Sidebar: React.FC = () => {
  const { 
    currentTab, 
    setCurrentTab, 
    alerts, 
    restockRequests, 
    activeCodeBlue,
    startDemo
  } = useCrashFlow();

  const pendingRestockCount = restockRequests.filter(r => r.status === 'Pending').length;
  const criticalAlertsCount = alerts.length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'smart_carts', label: 'Smart Crash Carts', icon: Activity, badge: '5' },
    { id: 'digital_twin', label: 'Live Tracking', icon: Layers },
    { id: 'inventory', label: 'Inventory & Verify', icon: Package },
    { 
      id: 'alerts', 
      label: 'Alerts', 
      icon: AlertTriangle, 
      badge: criticalAlertsCount > 0 ? criticalAlertsCount : undefined,
      badgeColor: 'bg-[#C47D16] text-white'
    },
    { 
      id: 'code_blue', 
      label: 'Code Blue', 
      icon: Flame, 
      badge: activeCodeBlue ? 'ACTIVE' : undefined,
      badgeColor: 'bg-[#BA3B46] text-white animate-pulse',
      highlight: !!activeCodeBlue
    },
    { id: 'records', label: 'Code Blue Records', icon: FileText, badge: '24' },
    { 
      id: 'restocking', 
      label: 'Restocking', 
      icon: RotateCcw, 
      badge: pendingRestockCount > 0 ? pendingRestockCount : undefined,
      badgeColor: 'bg-[#C47D16] text-white'
    },
    { id: 'settings', label: 'Settings', icon: Sliders }
  ];

  return (
    <aside className="w-64 bg-[#3A105B] text-white flex flex-col justify-between border-r border-[#3A105B] select-none z-30 flex-shrink-0 h-screen sticky top-0 shadow-lg">
      {/* Brand Header */}
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/20">
            <Activity className="w-6 h-6 text-[#739DB5]" />
          </div>
          <div>
            <div className="text-xl font-bold tracking-wide text-white">CRASHGUARD</div>
            <p className="text-[11px] font-normal text-white/70">Smart Crash Cart System</p>
          </div>
        </div>

        {/* Guided Demo Shortcut */}
        <button
          onClick={startDemo}
          className="mt-4 w-full flex items-center justify-between px-3 py-2 bg-white/10 hover:bg-white/15 text-white rounded-lg border border-white/15 transition-all text-left group"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#739DB5]" />
            <span className="text-xs font-semibold">Start Guided Demo</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 bg-[#739DB5]/30 text-white font-semibold rounded">
            ▶ 12 Steps
          </span>
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors text-left ${
                isActive
                  ? 'bg-white text-[#3A105B] font-bold shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              } ${item.highlight && !isActive ? 'bg-[#BA3B46]/30 text-white border border-[#BA3B46]' : ''}`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#3A105B]' : 'text-white/70'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    item.badgeColor || (isActive ? 'bg-[#3A105B] text-white' : 'bg-white/15 text-white')
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom System Status */}
      <div className="p-4 border-t border-white/10 bg-[#3A105B] space-y-2.5 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#739DB5] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#739DB5]"></span>
            </span>
            <span className="font-medium text-white text-[11px]">System Online</span>
          </div>
          <ShieldCheck className="w-4 h-4 text-[#739DB5]" />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="bg-white/5 rounded-md p-2 border border-white/5 flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-[#739DB5] flex-shrink-0" />
            <div>
              <div className="text-[9px] text-white/50 leading-tight">RFID / Barcode</div>
              <div className="text-[10px] font-semibold text-white">✓ Connected</div>
            </div>
          </div>
          <div className="bg-white/5 rounded-md p-2 border border-white/5 flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-[#739DB5] flex-shrink-0" />
            <div>
              <div className="text-[9px] text-white/50 leading-tight">Drawer Sensors</div>
              <div className="text-[10px] font-semibold text-white">✓ Connected</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-white/50 px-1 pt-1">
          <span className="flex items-center gap-1.5">
            <Wifi className="w-3 h-3 text-[#739DB5]" /> BLE Mesh
          </span>
          <span>Cart #02 Active</span>
        </div>
      </div>
    </aside>
  );
};
