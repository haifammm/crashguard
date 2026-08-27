import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { 
  CrashCart, 
  InventoryItem, 
  CartDrawer, 
  SystemAlert, 
  CodeBlueCase, 
  CodeBlueEvent, 
  RestockRequest, 
  NavigationTab,
  ScanVerificationResult
} from '../types';
import { 
  initialCarts, 
  initialInventory, 
  initialDrawers, 
  initialAlerts, 
  initialPastRecords, 
  initialRestockRequests 
} from '../data/mockData';

interface CrashGuardContextType {
  // Navigation
  currentTab: NavigationTab;
  setCurrentTab: (tab: NavigationTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSimMode: boolean;
  setIsSimMode: (val: boolean) => void;

  // Carts
  carts: CrashCart[];
  selectedCartId: string;
  setSelectedCartId: (id: string) => void;
  selectedCart: CrashCart;

  // Digital Twin & Drawers
  drawers: CartDrawer[];
  activeDrawerId: number | null;
  setActiveDrawerId: (id: number | null) => void;
  toggleDrawer: (id: number) => void;
  closeAllDrawers: () => void;

  // Inventory
  inventory: InventoryItem[];
  getItemById: (id: string) => InventoryItem | undefined;
  updateItemQuantity: (id: string, delta: number) => void;
  replaceExpiredItem: (itemId: string) => void;

  // Alerts
  alerts: SystemAlert[];
  dismissAlert: (id: string) => void;
  resolveAlert: (id: string) => void;
  createAlert: (alert: Omit<SystemAlert, 'id' | 'timestamp'>) => void;

  // Code Blue
  activeCodeBlue: CodeBlueCase | null;
  startCodeBlue: (cartId?: string) => void;
  endCodeBlue: () => void;
  codeBlueTimerSeconds: number;
  addCodeBlueEvent: (
    eventName: string, 
    source: CodeBlueEvent['source'], 
    item?: string, 
    drawer?: string, 
    details?: string
  ) => void;
  simulateDrawerOpen: (drawerId?: number) => void;
  simulateRfidScan: (itemId?: string) => void;
  simulateBarcodeScan: (itemId?: string) => void;
  simulateMedicationRemoval: (itemId?: string) => void;
  simulateEquipmentRemoval: (itemId?: string) => void;

  // Records
  pastRecords: CodeBlueCase[];
  selectedRecord: CodeBlueCase | null;
  setSelectedRecord: (record: CodeBlueCase | null) => void;

  // Restocking
  restockRequests: RestockRequest[];
  createRestockRequest: (itemId: string, reason?: string) => void;
  approveRestockRequest: (requestId: string) => void;
  completeRestock: (requestId: string) => void;

  // Verification
  scanVerification: ScanVerificationResult;
  runScanVerification: (scenario: 'correct' | 'misplaced' | 'defib' | 'amiodarone') => void;
  correctMisplacedItem: (itemId: string) => void;
  resetScanVerification: () => void;

  // Guided Demo Mode (12-step)
  isDemoOpen: boolean;
  demoStep: number;
  startDemo: () => void;
  nextDemoStep: () => void;
  prevDemoStep: () => void;
  closeDemo: () => void;
  goToDemoStep: (step: number) => void;
  resetDemoToInitial: () => void;
}

const CrashGuardContext = createContext<CrashGuardContextType | undefined>(undefined);

export const CrashGuardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSimMode, setIsSimMode] = useState(true);

  // State collections (5 crash carts)
  const [carts, setCarts] = useState<CrashCart[]>(initialCarts);
  const [selectedCartId, setSelectedCartId] = useState<string>('02');
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [drawers, setDrawers] = useState<CartDrawer[]>(initialDrawers);
  const [activeDrawerId, setActiveDrawerId] = useState<number | null>(null);
  const [alerts, setAlerts] = useState<SystemAlert[]>(initialAlerts);
  const [pastRecords, setPastRecords] = useState<CodeBlueCase[]>(initialPastRecords);
  const [selectedRecord, setSelectedRecord] = useState<CodeBlueCase | null>(null);
  const [restockRequests, setRestockRequests] = useState<RestockRequest[]>(initialRestockRequests);

  // Code Blue active state
  const [activeCodeBlue, setActiveCodeBlue] = useState<CodeBlueCase | null>(null);
  const [codeBlueTimerSeconds, setCodeBlueTimerSeconds] = useState<number>(0);

  // Scan Verification state
  const [scanVerification, setScanVerification] = useState<ScanVerificationResult>({
    isScanning: false,
    expectedDrawer: 4,
    expectedDrawerName: 'Drawer 4 — Medications',
    expectedSlot: 'B2',
    detectedDrawer: 4,
    detectedDrawerName: 'Drawer 4 — Medications',
    detectedSlot: 'B2',
    isCorrectLocation: true,
    status: 'idle'
  });

  // Guided Demo Mode (12-step)
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoStep, setDemoStep] = useState(1);

  // Derive active selected cart
  const selectedCart = useMemo(() => {
    return carts.find(c => c.id === selectedCartId) || carts[1]; // default Cart #02
  }, [carts, selectedCartId]);

  // Code Blue Timer ticker
  useEffect(() => {
    let interval: any = null;
    if (activeCodeBlue && activeCodeBlue.isActive) {
      interval = setInterval(() => {
        setCodeBlueTimerSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeCodeBlue]);

  // Helper: Format relative timestamp
  const getTimestamp = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  };

  const getRelativeTime = (seconds: number) => {
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    return `+${mm}:${ss}`;
  };

  // Drawer Toggling
  const toggleDrawer = (id: number) => {
    setActiveDrawerId(prev => (prev === id ? null : id));
    setDrawers(prev =>
      prev.map(d => (d.id === id ? { ...d, isOpen: !d.isOpen } : d))
    );
  };

  const closeAllDrawers = () => {
    setActiveDrawerId(null);
    setDrawers(prev => prev.map(d => ({ ...d, isOpen: false })));
  };

  const getItemById = (id: string) => inventory.find(i => i.id === id);

  // Update Item Quantity with cascaded alerts and drawer state
  const updateItemQuantity = (id: string, delta: number) => {
    setInventory(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.currentQty + delta);
          let newStatus = item.status;
          if (newQty === 0) newStatus = 'missing';
          else if (newQty < item.requiredQty) newStatus = 'low_stock';
          else if (item.status === 'low_stock' || item.status === 'missing') newStatus = 'ready';
          return { ...item, currentQty: newQty, status: newStatus };
        }
        return item;
      })
    );
  };

  // Replace Expired Item
  const replaceExpiredItem = (itemId: string) => {
    setInventory(prev =>
      prev.map(item => {
        if (item.id === itemId) {
          return {
            ...item,
            currentQty: item.requiredQty,
            status: 'ready',
            expirationDate: '2028-08-26'
          };
        }
        return item;
      })
    );

    // Resolve alert
    setAlerts(prev => prev.filter(a => a.itemId !== itemId));

    // Update drawer slot
    setDrawers(prev =>
      prev.map(d => ({
        ...d,
        slots: d.slots.map(s => (s.itemId === itemId ? { ...s, status: 'ok' } : s))
      }))
    );
  };

  // Alert Management
  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const createAlert = (alertData: Omit<SystemAlert, 'id' | 'timestamp'>) => {
    const newAlert: SystemAlert = {
      ...alertData,
      id: `alt-${Date.now()}`,
      timestamp: 'Just now'
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  // Add Code Blue Event to Active Case
  const addCodeBlueEvent = (
    eventName: string,
    source: CodeBlueEvent['source'],
    item?: string,
    drawer?: string,
    details?: string
  ) => {
    const event: CodeBlueEvent = {
      id: `ev-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: getTimestamp(),
      relativeTime: getRelativeTime(codeBlueTimerSeconds),
      eventName,
      source,
      item,
      drawer,
      status: 'Recorded',
      details
    };

    if (activeCodeBlue) {
      setActiveCodeBlue(prev => {
        if (!prev) return null;
        return {
          ...prev,
          events: [...prev.events, event]
        };
      });
    }
  };

  // Code Blue Lifecycle
  const startCodeBlue = (cartId: string = '02') => {
    const now = new Date();
    const startTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const initialEvent: CodeBlueEvent = {
      id: `ev-${Date.now()}`,
      timestamp: getTimestamp(),
      relativeTime: '+00:00',
      eventName: 'Code Blue Initiated',
      source: 'System',
      status: 'Recorded',
      details: `Resuscitation team dispatched to Trauma Bay. Case CB-0248 active on Cart #${cartId}.`
    };

    const newCase: CodeBlueCase = {
      caseId: 'CB-0248',
      cartId,
      room: 'Trauma Bay 2',
      startTime: startTimeStr,
      durationSeconds: 0,
      isActive: true,
      events: [initialEvent],
      medsUsed: [],
      cartInteractions: { drawerOpenings: 0, itemsRemoved: 0, barcodeScans: 0 },
      inventoryDiffs: []
    };

    setActiveCodeBlue(newCase);
    setCodeBlueTimerSeconds(0);
    setCurrentTab('code_blue');

    // Update cart status to in_use
    setCarts(prev =>
      prev.map(c => (c.id === cartId ? { ...c, status: 'in_use' } : c))
    );
  };

  const endCodeBlue = () => {
    if (!activeCodeBlue) return;

    const now = new Date();
    const endTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const finalDuration = codeBlueTimerSeconds;

    const endEvent: CodeBlueEvent = {
      id: `ev-end-${Date.now()}`,
      timestamp: getTimestamp(),
      relativeTime: getRelativeTime(finalDuration),
      eventName: 'Code Blue Terminated & Report Finalized',
      source: 'System',
      status: 'Verified',
      details: `${activeCodeBlue.events.length + 1} events logged with full hardware sensor verification.`
    };

    const finalizedCase: CodeBlueCase = {
      ...activeCodeBlue,
      endTime: endTimeStr,
      durationSeconds: finalDuration,
      isActive: false,
      events: [...activeCodeBlue.events, endEvent],
      medsUsed: [
        { name: 'Epinephrine 1mg / 10mL', count: 1, drawer: 'Drawer 4' }
      ],
      cartInteractions: {
        drawerOpenings: Math.max(1, activeCodeBlue.events.filter(e => e.eventName.includes('Opened')).length),
        itemsRemoved: Math.max(1, activeCodeBlue.events.filter(e => e.eventName.includes('Removed')).length),
        barcodeScans: activeCodeBlue.events.filter(e => e.source === 'Barcode').length
      },
      inventoryDiffs: [
        { item: 'Epinephrine 1mg / 10mL', drawer: 'Drawer 4', before: 5, after: 4, change: -1 }
      ]
    };

    // Save into past records
    setPastRecords(prev => [finalizedCase, ...prev.filter(r => r.caseId !== finalizedCase.caseId)]);
    setSelectedRecord(finalizedCase);
    setActiveCodeBlue(null);

    // Cart changes from in_use to attention (requires restocking)
    setCarts(prev =>
      prev.map(c => (c.id === finalizedCase.cartId ? { ...c, status: 'attention', readinessScore: 94 } : c))
    );

    // Automatically generate restocking request for used Epinephrine
    const newRestock: RestockRequest = {
      id: `RF-02${Math.floor(Math.random() * 80 + 20)}`,
      cartId: finalizedCase.cartId,
      item: 'Epinephrine 1mg / 10mL',
      itemId: 'item-401',
      drawerId: 4,
      slot: 'B2',
      quantity: 1,
      reason: 'Used during Code Blue (Case ' + finalizedCase.caseId + ')',
      status: 'Pending',
      requestedAt: 'Just now'
    };

    setRestockRequests(prev => [newRestock, ...prev.filter(r => r.itemId !== 'item-401')]);

    // Open Drawer 4 to show result
    setActiveDrawerId(4);
    setDrawers(prev => prev.map(d => (d.id === 4 ? { ...d, isOpen: true } : d)));
  };

  // Hardware Simulation Handlers
  const simulateDrawerOpen = (drawerId: number = 4) => {
    setActiveDrawerId(drawerId);
    setDrawers(prev =>
      prev.map(d => (d.id === drawerId ? { ...d, isOpen: true, sensorStatus: 'open' } : d))
    );
    addCodeBlueEvent(
      `Drawer ${drawerId} (${drawers.find(d => d.id === drawerId)?.name || 'Medications'}) Opened`,
      'Drawer Sensor',
      undefined,
      `Drawer ${drawerId}`,
      'Magnetic lock switch released, door angle: 90°'
    );
  };

  const simulateRfidScan = (itemId: string = 'item-401') => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    addCodeBlueEvent(
      `${item.name} Identified`,
      'RFID',
      item.name,
      `Drawer ${item.drawerId}`,
      `Tag ${item.rfidTag} detected at Slot ${item.slot}`
    );
  };

  const simulateBarcodeScan = (itemId: string = 'item-401') => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    addCodeBlueEvent(
      `2D Barcode Scanned: ${item.name}`,
      'Barcode',
      item.name,
      `Drawer ${item.drawerId}`,
      `Barcode #${item.barcode} matched National Drug Code NDC-0074-1241-01`
    );
  };

  const simulateMedicationRemoval = (itemId: string = 'item-401') => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    const oldQty = item.currentQty;
    const newQty = Math.max(0, oldQty - 1);

    // Update inventory
    setInventory(prev =>
      prev.map(i =>
        i.id === itemId
          ? {
              ...i,
              currentQty: newQty,
              status: newQty < i.requiredQty ? 'low_stock' : 'ready'
            }
          : i
      )
    );

    // Add Code Blue events
    addCodeBlueEvent(
      `${item.name} Removed`,
      'RFID',
      item.name,
      `Drawer ${item.drawerId}`,
      `Antenna signal disconnected. Dose: ${item.dosage || '1mg'}`
    );

    setTimeout(() => {
      addCodeBlueEvent(
        `Inventory Updated (${oldQty} → ${newQty})`,
        'System',
        item.name,
        `Drawer ${item.drawerId}`,
        `Current stock: ${newQty} / ${item.requiredQty}. Warning: Low Stock.`
      );
    }, 400);

    // Add low-stock alert if not already present
    createAlert({
      type: 'warning',
      title: 'LOW STOCK ALERT',
      description: `${item.name} (${newQty} / ${item.requiredQty} remaining).`,
      cartId: '02',
      itemId: item.id,
      itemName: item.name,
      drawer: item.drawerName,
      slot: item.slot,
      actionLabel: 'Create Restocking Request',
      actionType: 'restock'
    });
  };

  const simulateEquipmentRemoval = (itemId: string = 'item-502') => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    const oldQty = item.currentQty;
    const newQty = Math.max(0, oldQty - 1);

    setInventory(prev =>
      prev.map(i =>
        i.id === itemId
          ? {
              ...i,
              currentQty: newQty,
              status: newQty < i.requiredQty ? 'low_stock' : 'ready'
            }
          : i
      )
    );

    addCodeBlueEvent(
      `${item.name} Removed`,
      'RFID',
      item.name,
      `Drawer ${item.drawerId}`,
      `Quantity changed: ${oldQty} → ${newQty}`
    );
  };

  // Restocking Actions
  const createRestockRequest = (itemId: string, reason: string = 'Inventory replenishment') => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    const req: RestockRequest = {
      id: `RF-02${Math.floor(Math.random() * 90 + 10)}`,
      cartId: '02',
      item: item.name,
      itemId: item.id,
      drawerId: item.drawerId,
      slot: item.slot,
      quantity: item.requiredQty - item.currentQty,
      reason,
      status: 'Pending',
      requestedAt: 'Just now'
    };

    setRestockRequests(prev => [req, ...prev]);
  };

  const approveRestockRequest = (requestId: string) => {
    setRestockRequests(prev =>
      prev.map(r => (r.id === requestId ? { ...r, status: 'Approved' } : r))
    );
  };

  const completeRestock = (requestId: string) => {
    const request = restockRequests.find(r => r.id === requestId);
    if (!request) return;

    // Restore inventory item to full required quantity
    setInventory(prev =>
      prev.map(item => {
        if (item.id === request.itemId || (request.itemId === 'item-401' && item.id === 'item-401')) {
          return {
            ...item,
            currentQty: item.requiredQty,
            status: 'ready'
          };
        }
        return item;
      })
    );

    // Update request to Restocked
    setRestockRequests(prev =>
      prev.map(r => (r.id === requestId ? { ...r, status: 'Restocked', completedAt: 'Just now' } : r))
    );

    // Dismiss alert
    setAlerts(prev => prev.filter(a => a.itemId !== request.itemId));

    // Restore Cart #02 status back to READY (100% readiness)
    setCarts(prev =>
      prev.map(c =>
        c.id === request.cartId
          ? {
              ...c,
              status: 'ready',
              readinessScore: 100
            }
          : c
      )
    );

    // Update drawer slots
    setDrawers(prev =>
      prev.map(d => ({
        ...d,
        status: 'ready',
        slots: d.slots.map(s => (s.itemId === request.itemId ? { ...s, status: 'ok' } : s))
      }))
    );
  };

  // Scan Verification
  const runScanVerification = (scenario: 'correct' | 'misplaced' | 'defib' | 'amiodarone') => {
    setScanVerification(prev => ({ ...prev, isScanning: true, status: 'scanning' }));

    setTimeout(() => {
      if (scenario === 'correct') {
        const item = inventory.find(i => i.id === 'item-401');
        setScanVerification({
          isScanning: false,
          scanType: 'rfid',
          scannedItem: item,
          expectedDrawer: 4,
          expectedDrawerName: 'Drawer 4 — Medications',
          expectedSlot: 'B2',
          detectedDrawer: 4,
          detectedDrawerName: 'Drawer 4 — Medications',
          detectedSlot: 'B2',
          isCorrectLocation: true,
          status: 'verified',
          timestamp: getTimestamp()
        });
      } else if (scenario === 'misplaced') {
        const item = inventory.find(i => i.id === 'item-401');
        setScanVerification({
          isScanning: false,
          scanType: 'rfid',
          scannedItem: item,
          expectedDrawer: 4,
          expectedDrawerName: 'Drawer 4 — Medications',
          expectedSlot: 'B2',
          detectedDrawer: 3,
          detectedDrawerName: 'Drawer 3 — Circulation',
          detectedSlot: 'A1',
          isCorrectLocation: false,
          status: 'misplaced_error',
          timestamp: getTimestamp()
        });
      } else if (scenario === 'defib') {
        const item = inventory.find(i => i.id === 'item-302');
        setScanVerification({
          isScanning: false,
          scanType: 'barcode',
          scannedItem: item,
          expectedDrawer: 3,
          expectedDrawerName: 'Drawer 3 — Circulation',
          expectedSlot: 'A2',
          detectedDrawer: 3,
          detectedDrawerName: 'Drawer 3 — Circulation',
          detectedSlot: 'A2',
          isCorrectLocation: true,
          status: 'verified',
          timestamp: getTimestamp()
        });
      } else {
        const item = inventory.find(i => i.id === 'item-402');
        setScanVerification({
          isScanning: false,
          scanType: 'rfid',
          scannedItem: item,
          expectedDrawer: 4,
          expectedDrawerName: 'Drawer 4 — Medications',
          expectedSlot: 'C1',
          detectedDrawer: 4,
          detectedDrawerName: 'Drawer 4 — Medications',
          detectedSlot: 'C1',
          isCorrectLocation: true,
          status: 'verified',
          timestamp: getTimestamp()
        });
      }
    }, 600);
  };

  const correctMisplacedItem = (itemId: string) => {
    setScanVerification(prev => ({
      ...prev,
      detectedDrawer: prev.expectedDrawer,
      detectedDrawerName: prev.expectedDrawerName,
      detectedSlot: prev.expectedSlot,
      isCorrectLocation: true,
      status: 'verified'
    }));

    // Clear misplaced alert
    setAlerts(prev => prev.filter(a => a.type !== 'location_error'));
  };

  const resetScanVerification = () => {
    setScanVerification({
      isScanning: false,
      expectedDrawer: 4,
      expectedDrawerName: 'Drawer 4 — Medications',
      expectedSlot: 'B2',
      detectedDrawer: 4,
      detectedDrawerName: 'Drawer 4 — Medications',
      detectedSlot: 'B2',
      isCorrectLocation: true,
      status: 'idle'
    });
  };

  // Guided Demo Engine (12-Step)
  const startDemo = () => {
    setIsDemoOpen(true);
    setDemoStep(1);
    setCurrentTab('dashboard');
  };

  const closeDemo = () => {
    setIsDemoOpen(false);
  };

  const goToDemoStep = (step: number) => {
    setDemoStep(step);
    executeDemoStep(step);
  };

  const nextDemoStep = () => {
    const next = Math.min(12, demoStep + 1);
    setDemoStep(next);
    executeDemoStep(next);
  };

  const prevDemoStep = () => {
    const prev = Math.max(1, demoStep - 1);
    setDemoStep(prev);
    executeDemoStep(prev);
  };

  const resetDemoToInitial = () => {
    setCarts(initialCarts);
    setInventory(initialInventory);
    setDrawers(initialDrawers);
    setAlerts(initialAlerts);
    setRestockRequests(initialRestockRequests);
    setActiveCodeBlue(null);
    setActiveDrawerId(null);
    setDemoStep(1);
  };

  const executeDemoStep = (step: number) => {
    switch (step) {
      case 1:
        // DEMO STEP 1: Show Crash Cart #02 Ready on Dashboard
        setCurrentTab('dashboard');
        setSelectedCartId('02');
        break;
      case 2:
        // DEMO STEP 2: Simulate RFID verification -> Epinephrine Correct Location Drawer 4 - B2
        setCurrentTab('verification');
        runScanVerification('correct');
        break;
      case 3:
        // DEMO STEP 3: Start Code Blue
        setCurrentTab('code_blue');
        if (!activeCodeBlue) {
          startCodeBlue('02');
        }
        break;
      case 4:
        // DEMO STEP 4: Digital Twin shows Drawer 4 opening
        setCurrentTab('code_blue');
        simulateDrawerOpen(4);
        break;
      case 5:
        // DEMO STEP 5: RFID identifies Epinephrine
        setCurrentTab('code_blue');
        simulateRfidScan('item-401');
        break;
      case 6:
        // DEMO STEP 6: Simulate medication removal (Epinephrine: 5 -> 4)
        setCurrentTab('code_blue');
        simulateMedicationRemoval('item-401');
        break;
      case 7:
        // DEMO STEP 7: Automatically add event to Code Blue Timeline
        setCurrentTab('code_blue');
        break;
      case 8:
        // DEMO STEP 8: End Code Blue
        endCodeBlue();
        setCurrentTab('records');
        break;
      case 9:
        // DEMO STEP 9: Generate Code Blue Record
        setCurrentTab('records');
        break;
      case 10:
        // DEMO STEP 10: System detects Epinephrine 4/5 Low Stock
        setCurrentTab('inventory');
        break;
      case 11:
        // DEMO STEP 11: Automatically generate Restocking Request
        setCurrentTab('restocking');
        break;
      case 12:
        // DEMO STEP 12: Mark item restocked -> 5/5 -> Cart Status returns to READY!
        setCurrentTab('restocking');
        if (restockRequests.length > 0) {
          completeRestock(restockRequests[0].id);
        }
        break;
      default:
        break;
    }
  };

  return (
    <CrashGuardContext.Provider
      value={{
        currentTab,
        setCurrentTab,
        searchQuery,
        setSearchQuery,
        isSimMode,
        setIsSimMode,
        carts,
        selectedCartId,
        setSelectedCartId,
        selectedCart,
        drawers,
        activeDrawerId,
        setActiveDrawerId,
        toggleDrawer,
        closeAllDrawers,
        inventory,
        getItemById,
        updateItemQuantity,
        replaceExpiredItem,
        alerts,
        dismissAlert,
        resolveAlert,
        createAlert,
        activeCodeBlue,
        startCodeBlue,
        endCodeBlue,
        codeBlueTimerSeconds,
        addCodeBlueEvent,
        simulateDrawerOpen,
        simulateRfidScan,
        simulateBarcodeScan,
        simulateMedicationRemoval,
        simulateEquipmentRemoval,
        pastRecords,
        selectedRecord,
        setSelectedRecord,
        restockRequests,
        createRestockRequest,
        approveRestockRequest,
        completeRestock,
        scanVerification,
        runScanVerification,
        correctMisplacedItem,
        resetScanVerification,
        isDemoOpen,
        demoStep,
        startDemo,
        nextDemoStep,
        prevDemoStep,
        closeDemo,
        goToDemoStep,
        resetDemoToInitial
      }}
    >
      {children}
    </CrashGuardContext.Provider>
  );
};

// Aliases for compatibility
export const useCrashGuard = () => {
  const context = useContext(CrashGuardContext);
  if (!context) {
    throw new Error('useCrashGuard must be used within a CrashGuardProvider');
  }
  return context;
};

export const useCrashFlow = useCrashGuard;
export const CrashFlowProvider = CrashGuardProvider;
