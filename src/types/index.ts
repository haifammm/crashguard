export type CartStatus = 'ready' | 'attention' | 'in_use' | 'unavailable';

export interface CrashCart {
  id: string;
  name: string;
  cartNumber: string;
  location: string;
  zone: string;
  status: CartStatus;
  distanceMeters: number;
  batteryPercent: number;
  tempCelsius: number;
  humidityPercent: number;
  connectionStatus: 'excellent' | 'good' | 'poor';
  readinessScore: number;
  inventoryPercent: number;
  expirationStatus: 'clear' | 'warning' | 'expired';
  expirationDetail: string;
  rfidConnected: boolean;
  drawerSensorsConnected: boolean;
  lastSyncTime: string;
  coordinates: { x: number; y: number };
}

export type ItemCategory = 'Medication' | 'Equipment' | 'Consumable' | 'Resuscitation';
export type ItemStatus = 'ready' | 'low_stock' | 'missing' | 'expiring_soon' | 'expired' | 'misplaced';

export interface InventoryItem {
  id: string;
  name: string;
  category: ItemCategory;
  drawerId: number;
  drawerName: string;
  slot: string;
  requiredQty: number;
  currentQty: number;
  unit: string;
  expirationDate: string; // YYYY-MM-DD or formatted
  status: ItemStatus;
  rfidTag: string;
  barcode: string;
  batchNumber: string;
  dosage?: string;
  purpose?: string;
  isMisplaced?: boolean;
  detectedDrawerId?: number;
  detectedDrawerName?: string;
  detectedSlot?: string;
}

export interface DrawerSlot {
  slotId: string;
  label: string;
  itemId?: string;
  item?: InventoryItem;
  status: 'ok' | 'low_stock' | 'empty' | 'misplaced' | 'expired';
}

export interface CartDrawer {
  id: number;
  number: number;
  name: string;
  description: string;
  sensorStatus: 'online' | 'open' | 'closed';
  isOpen: boolean;
  status: 'ready' | 'low_stock' | 'attention';
  itemCount: number;
  slots: DrawerSlot[];
}

export type EventSource = 'Drawer Sensor' | 'RFID' | 'Barcode' | 'System' | 'Clinician';
export type EventStatus = 'Recorded' | 'Verified' | 'Pending';

export interface CodeBlueEvent {
  id: string;
  timestamp: string;
  relativeTime: string;
  eventName: string;
  item?: string;
  drawer?: string;
  source: EventSource;
  status: EventStatus;
  details?: string;
  badgeType?: 'primary' | 'success' | 'warning' | 'critical' | 'neutral';
}

export interface CodeBlueCase {
  caseId: string;
  cartId: string;
  room: string;
  startTime: string;
  endTime?: string;
  durationSeconds: number;
  isActive: boolean;
  events: CodeBlueEvent[];
  medsUsed: { name: string; count: number; drawer: string }[];
  cartInteractions: { drawerOpenings: number; itemsRemoved: number; barcodeScans: number };
  inventoryDiffs: { item: string; drawer: string; before: number; after: number; change: number }[];
  notes?: string;
}

export interface RestockRequest {
  id: string;
  cartId: string;
  item: string;
  itemId: string;
  drawerId: number;
  slot: string;
  quantity: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Restocked';
  requestedAt: string;
  completedAt?: string;
}

export type AlertType = 'critical' | 'warning' | 'location_error';

export interface SystemAlert {
  id: string;
  type: AlertType;
  title: string;
  description: string;
  cartId: string;
  itemId?: string;
  itemName?: string;
  drawer?: string;
  slot?: string;
  timestamp: string;
  actionLabel: string;
  actionType: 'replace' | 'restock' | 'relocate' | 'view_cart';
  isResolved?: boolean;
}

export interface ScanVerificationResult {
  isScanning: boolean;
  scanType?: 'rfid' | 'barcode';
  scannedItem?: InventoryItem;
  expectedDrawer: number;
  expectedDrawerName: string;
  expectedSlot: string;
  detectedDrawer: number;
  detectedDrawerName: string;
  detectedSlot: string;
  isCorrectLocation: boolean;
  status: 'idle' | 'scanning' | 'verified' | 'misplaced_error';
  timestamp?: string;
}

export type NavigationTab = 
  | 'dashboard'
  | 'smart_carts'
  | 'digital_twin'
  | 'verification'
  | 'inventory'
  | 'expiration'
  | 'alerts'
  | 'code_blue'
  | 'records'
  | 'restocking'
  | 'settings';
