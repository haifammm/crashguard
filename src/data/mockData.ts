import { CrashCart, InventoryItem, CartDrawer, SystemAlert, CodeBlueCase, RestockRequest } from '../types';

export const initialCarts: CrashCart[] = [
  {
    id: '01',
    cartNumber: '01',
    name: 'Crash Cart #01',
    location: 'Emergency Department',
    zone: 'ER Zone A & Triage',
    status: 'ready',
    distanceMeters: 45,
    batteryPercent: 98,
    tempCelsius: 21.8,
    humidityPercent: 42,
    connectionStatus: 'excellent',
    readinessScore: 100,
    inventoryPercent: 100,
    expirationStatus: 'clear',
    expirationDetail: '✓ Clear',
    rfidConnected: true,
    drawerSensorsConnected: true,
    lastSyncTime: 'Just now',
    coordinates: { x: 180, y: 150 }
  },
  {
    id: '02',
    cartNumber: '02',
    name: 'Crash Cart #02',
    location: 'Trauma Bay',
    zone: 'Trauma Center (Bay 2)',
    status: 'ready',
    distanceMeters: 24,
    batteryPercent: 96,
    tempCelsius: 22.4,
    humidityPercent: 45,
    connectionStatus: 'excellent',
    readinessScore: 100,
    inventoryPercent: 100,
    expirationStatus: 'clear',
    expirationDetail: '✓ Clear',
    rfidConnected: true,
    drawerSensorsConnected: true,
    lastSyncTime: 'Just now',
    coordinates: { x: 420, y: 130 }
  },
  {
    id: '03',
    cartNumber: '03',
    name: 'Crash Cart #03',
    location: 'Intensive Care Unit',
    zone: 'ICU Pod A (Beds 1-6)',
    status: 'ready',
    distanceMeters: 80,
    batteryPercent: 95,
    tempCelsius: 21.5,
    humidityPercent: 40,
    connectionStatus: 'excellent',
    readinessScore: 100,
    inventoryPercent: 100,
    expirationStatus: 'clear',
    expirationDetail: '✓ Clear',
    rfidConnected: true,
    drawerSensorsConnected: true,
    lastSyncTime: '2m ago',
    coordinates: { x: 740, y: 160 }
  },
  {
    id: '04',
    cartNumber: '04',
    name: 'Crash Cart #04',
    location: 'Emergency Department',
    zone: 'ER Zone C (Rapid Assessment)',
    status: 'attention',
    distanceMeters: 62,
    batteryPercent: 91,
    tempCelsius: 22.0,
    humidityPercent: 44,
    connectionStatus: 'good',
    readinessScore: 94,
    inventoryPercent: 94,
    expirationStatus: 'warning',
    expirationDetail: '1 item (12d)',
    rfidConnected: true,
    drawerSensorsConnected: true,
    lastSyncTime: '1m ago',
    coordinates: { x: 260, y: 390 }
  },
  {
    id: '05',
    cartNumber: '05',
    name: 'Crash Cart #05',
    location: 'Operating Room',
    zone: 'Surgical Suite 4',
    status: 'ready',
    distanceMeters: 110,
    batteryPercent: 99,
    tempCelsius: 20.8,
    humidityPercent: 38,
    connectionStatus: 'excellent',
    readinessScore: 100,
    inventoryPercent: 100,
    expirationStatus: 'clear',
    expirationDetail: '✓ Clear',
    rfidConnected: true,
    drawerSensorsConnected: true,
    lastSyncTime: 'Just now',
    coordinates: { x: 620, y: 410 }
  }
];

export const initialInventory: InventoryItem[] = [
  // Drawer 1 - Airway
  {
    id: 'item-101',
    name: 'Endotracheal Tube 7.5mm',
    category: 'Equipment',
    drawerId: 1,
    drawerName: 'Drawer 1 — Airway',
    slot: 'A1',
    requiredQty: 3,
    currentQty: 3,
    unit: 'units',
    expirationDate: '2028-06-15',
    status: 'ready',
    rfidTag: 'RFID-AIR-75-01',
    barcode: '8801923011',
    batchNumber: 'LOT-2024-ET75',
    purpose: 'Standard adult tracheal intubation'
  },
  {
    id: 'item-102',
    name: 'Endotracheal Tube 8.0mm',
    category: 'Equipment',
    drawerId: 1,
    drawerName: 'Drawer 1 — Airway',
    slot: 'A2',
    requiredQty: 3,
    currentQty: 3,
    unit: 'units',
    expirationDate: '2028-06-15',
    status: 'ready',
    rfidTag: 'RFID-AIR-80-02',
    barcode: '8801923012',
    batchNumber: 'LOT-2024-ET80',
    purpose: 'Adult large tracheal intubation'
  },
  {
    id: 'item-103',
    name: 'Laryngoscope Handle & Blades (Mac 3/4)',
    category: 'Equipment',
    drawerId: 1,
    drawerName: 'Drawer 1 — Airway',
    slot: 'B1',
    requiredQty: 1,
    currentQty: 1,
    unit: 'kit',
    expirationDate: '2029-12-31',
    status: 'ready',
    rfidTag: 'RFID-AIR-LAR-03',
    barcode: '8801923013',
    batchNumber: 'LOT-MED-LARYNG-01',
    purpose: 'Direct airway visualization'
  },
  {
    id: 'item-104',
    name: 'Adult Bag-Valve-Mask (BVM) Resuscitator',
    category: 'Equipment',
    drawerId: 1,
    drawerName: 'Drawer 1 — Airway',
    slot: 'B2',
    requiredQty: 1,
    currentQty: 1,
    unit: 'unit',
    expirationDate: '2028-10-20',
    status: 'ready',
    rfidTag: 'RFID-AIR-BVM-04',
    barcode: '8801923014',
    batchNumber: 'LOT-2024-BVM99',
    purpose: 'Positive pressure ventilation'
  },

  // Drawer 2 - Breathing
  {
    id: 'item-201',
    name: 'Non-Rebreather Oxygen Mask (Adult)',
    category: 'Consumable',
    drawerId: 2,
    drawerName: 'Drawer 2 — Breathing',
    slot: 'A1',
    requiredQty: 4,
    currentQty: 4,
    unit: 'units',
    expirationDate: '2028-04-10',
    status: 'ready',
    rfidTag: 'RFID-BRT-NRB-01',
    barcode: '8801923021',
    batchNumber: 'LOT-2024-NRBM',
    purpose: 'High FiO2 oxygen delivery'
  },
  {
    id: 'item-202',
    name: 'Chest Decompression Needle (14G x 3.25")',
    category: 'Equipment',
    drawerId: 2,
    drawerName: 'Drawer 2 — Breathing',
    slot: 'B1',
    requiredQty: 2,
    currentQty: 2,
    unit: 'units',
    expirationDate: '2027-11-30',
    status: 'ready',
    rfidTag: 'RFID-BRT-CDN-02',
    barcode: '8801923022',
    batchNumber: 'LOT-2024-NEEDLE14',
    purpose: 'Emergency tension pneumothorax relief'
  },
  {
    id: 'item-203',
    name: 'Nebulizer Kit with T-Piece',
    category: 'Consumable',
    drawerId: 2,
    drawerName: 'Drawer 2 — Breathing',
    slot: 'B2',
    requiredQty: 2,
    currentQty: 2,
    unit: 'kits',
    expirationDate: '2028-01-15',
    status: 'ready',
    rfidTag: 'RFID-BRT-NEB-03',
    barcode: '8801923023',
    batchNumber: 'LOT-2024-NEBKIT',
    purpose: 'Bronchodilator aerosol administration'
  },

  // Drawer 3 - Circulation
  {
    id: 'item-301',
    name: 'Saline Flush 10mL Syringe',
    category: 'Consumable',
    drawerId: 3,
    drawerName: 'Drawer 3 — Circulation',
    slot: 'A1',
    requiredQty: 6,
    currentQty: 6,
    unit: 'syringes',
    expirationDate: '2028-08-20',
    status: 'ready',
    rfidTag: 'RFID-CIR-SAL-01',
    barcode: '8801923031',
    batchNumber: 'LOT-2024-SAL100',
    purpose: 'Line flushing post medication bolus'
  },
  {
    id: 'item-302',
    name: 'Defibrillator Adult Pacing / Defib Pads',
    category: 'Equipment',
    drawerId: 3,
    drawerName: 'Drawer 3 — Circulation',
    slot: 'A2',
    requiredQty: 2,
    currentQty: 2,
    unit: 'pairs',
    expirationDate: '2028-03-30',
    status: 'ready',
    rfidTag: 'RFID-CIR-PAD-02',
    barcode: '8801923032',
    batchNumber: 'LOT-2024-DEFIBPAD',
    purpose: 'Cardioversion, defibrillation & pacing'
  },
  {
    id: 'item-303',
    name: 'Pressure Infusion Bag 1000mL',
    category: 'Equipment',
    drawerId: 3,
    drawerName: 'Drawer 3 — Circulation',
    slot: 'B1',
    requiredQty: 2,
    currentQty: 2,
    unit: 'units',
    expirationDate: '2029-05-15',
    status: 'ready',
    rfidTag: 'RFID-CIR-PIB-03',
    barcode: '8801923033',
    batchNumber: 'LOT-2024-PRESSBAG',
    purpose: 'Rapid fluid bolus administration'
  },

  // Drawer 4 - Medications (Standardized)
  {
    id: 'item-401',
    name: 'Epinephrine 1mg / 10mL (1:10,000)',
    category: 'Medication',
    drawerId: 4,
    drawerName: 'Drawer 4 — Medications',
    slot: 'B2',
    requiredQty: 5,
    currentQty: 5,
    unit: 'vials',
    expirationDate: '2027-08-20',
    status: 'ready',
    rfidTag: 'RFID-MED-EPI-01',
    barcode: '8801923041',
    batchNumber: 'LOT-2024-EPI10K',
    dosage: '1mg IV/IO Q3-5min',
    purpose: 'First-line vasopressor in cardiac arrest'
  },
  {
    id: 'item-402',
    name: 'Amiodarone 150mg / 3mL',
    category: 'Medication',
    drawerId: 4,
    drawerName: 'Drawer 4 — Medications',
    slot: 'C1',
    requiredQty: 2,
    currentQty: 2,
    unit: 'vials',
    expirationDate: '2027-11-15',
    status: 'ready',
    rfidTag: 'RFID-MED-AMI-02',
    barcode: '8801923042',
    batchNumber: 'LOT-2024-AMIO150',
    dosage: '300mg IV push initial, 150mg 2nd',
    purpose: 'Refractory VF / Pulseless VT antiarrhythmic'
  },
  {
    id: 'item-403',
    name: 'Atropine Sulfate 1mg / 10mL',
    category: 'Medication',
    drawerId: 4,
    drawerName: 'Drawer 4 — Medications',
    slot: 'A1',
    requiredQty: 2,
    currentQty: 2,
    unit: 'syringes',
    expirationDate: '2027-10-15',
    status: 'ready',
    rfidTag: 'RFID-MED-ATR-03',
    barcode: '8801923043',
    batchNumber: 'LOT-2024-ATROP10',
    dosage: '1mg IV Q3-5min (max 3mg)',
    purpose: 'Symptomatic bradycardia treatment'
  },
  {
    id: 'item-404',
    name: 'Sodium Bicarbonate 8.4% 50mEq / 50mL',
    category: 'Medication',
    drawerId: 4,
    drawerName: 'Drawer 4 — Medications',
    slot: 'A2',
    requiredQty: 2,
    currentQty: 2,
    unit: 'vials',
    expirationDate: '2027-04-18',
    status: 'ready',
    rfidTag: 'RFID-MED-BIC-04',
    barcode: '8801923044',
    batchNumber: 'LOT-2024-BICARB50',
    dosage: '1 mEq/kg IV push',
    purpose: 'Metabolic acidosis & hyperkalemia'
  },
  {
    id: 'item-405',
    name: 'Calcium Chloride 10% 1g / 10mL',
    category: 'Medication',
    drawerId: 4,
    drawerName: 'Drawer 4 — Medications',
    slot: 'B1',
    requiredQty: 2,
    currentQty: 2,
    unit: 'syringes',
    expirationDate: '2027-12-05',
    status: 'ready',
    rfidTag: 'RFID-MED-CAL-05',
    barcode: '8801923045',
    batchNumber: 'LOT-2024-CALCHLOR',
    dosage: '500mg - 1000mg IV slow push',
    purpose: 'Hyperkalemia, hypocalcemia, CCB toxicity'
  },
  {
    id: 'item-406',
    name: 'Adenosine 6mg / 2mL',
    category: 'Medication',
    drawerId: 4,
    drawerName: 'Drawer 4 — Medications',
    slot: 'C2',
    requiredQty: 3,
    currentQty: 3,
    unit: 'vials',
    expirationDate: '2028-02-14',
    status: 'ready',
    rfidTag: 'RFID-MED-ADE-06',
    barcode: '8801923046',
    batchNumber: 'LOT-2024-ADENO06',
    dosage: '6mg rapid IV push with 20mL flush',
    purpose: 'Supraventricular tachycardia (SVT)'
  },

  // Drawer 5 - IV / Access
  {
    id: 'item-501',
    name: 'IV Cannula 18G Green',
    category: 'Equipment',
    drawerId: 5,
    drawerName: 'Drawer 5 — IV / Access',
    slot: 'A1',
    requiredQty: 10,
    currentQty: 10,
    unit: 'units',
    expirationDate: '2028-01-20',
    status: 'ready',
    rfidTag: 'RFID-IVA-18G-01',
    barcode: '8801923051',
    batchNumber: 'LOT-2024-IV18G',
    purpose: 'Rapid venous infusion & blood administration'
  },
  {
    id: 'item-502',
    name: 'IV Cannula 20G Pink',
    category: 'Equipment',
    drawerId: 5,
    drawerName: 'Drawer 5 — IV / Access',
    slot: 'A2',
    requiredQty: 15,
    currentQty: 15,
    unit: 'units',
    expirationDate: '2028-01-25',
    status: 'ready',
    rfidTag: 'RFID-IVA-20G-02',
    barcode: '8801923052',
    batchNumber: 'LOT-2024-IV20G',
    purpose: 'Standard peripheral intravenous line'
  },
  {
    id: 'item-503',
    name: 'IV Extension Set with T-Connector',
    category: 'Consumable',
    drawerId: 5,
    drawerName: 'Drawer 5 — IV / Access',
    slot: 'B1',
    requiredQty: 6,
    currentQty: 6,
    unit: 'units',
    expirationDate: '2028-09-12',
    status: 'ready',
    rfidTag: 'RFID-IVA-EXT-03',
    barcode: '8801923053',
    batchNumber: 'LOT-2024-EXTSET',
    purpose: 'Needleless secondary injection port'
  },
  {
    id: 'item-504',
    name: 'Tegaderm IV Dressing (10x12cm)',
    category: 'Consumable',
    drawerId: 5,
    drawerName: 'Drawer 5 — IV / Access',
    slot: 'B2',
    requiredQty: 10,
    currentQty: 10,
    unit: 'dressings',
    expirationDate: '2028-07-30',
    status: 'ready',
    rfidTag: 'RFID-IVA-TEG-04',
    barcode: '8801923054',
    batchNumber: 'LOT-2024-TEG1012',
    purpose: 'Catheter site stabilization'
  },

  // Drawer 6 - Miscellaneous
  {
    id: 'item-601',
    name: 'Sterile Surgical Scalpel #10',
    category: 'Equipment',
    drawerId: 6,
    drawerName: 'Drawer 6 — Miscellaneous',
    slot: 'A1',
    requiredQty: 2,
    currentQty: 2,
    unit: 'units',
    expirationDate: '2029-01-10',
    status: 'ready',
    rfidTag: 'RFID-MSC-SCP-01',
    barcode: '8801923061',
    batchNumber: 'LOT-2024-SCALPEL',
    purpose: 'Emergency cricothyroidotomy incision'
  },
  {
    id: 'item-602',
    name: 'Sterile Gauze Sponges 4x4 (Pack of 10)',
    category: 'Consumable',
    drawerId: 6,
    drawerName: 'Drawer 6 — Miscellaneous',
    slot: 'A2',
    requiredQty: 4,
    currentQty: 4,
    unit: 'packs',
    expirationDate: '2028-11-15',
    status: 'ready',
    rfidTag: 'RFID-MSC-GAU-02',
    barcode: '8801923062',
    batchNumber: 'LOT-2024-GAUZE44',
    purpose: 'Hemostasis and skin preparation'
  },
  {
    id: 'item-603',
    name: 'ACLS Resuscitation Documentation Kit',
    category: 'Equipment',
    drawerId: 6,
    drawerName: 'Drawer 6 — Miscellaneous',
    slot: 'B1',
    requiredQty: 2,
    currentQty: 2,
    unit: 'sets',
    expirationDate: '2030-01-01',
    status: 'ready',
    rfidTag: 'RFID-MSC-DOC-03',
    barcode: '8801923063',
    batchNumber: 'LOT-2024-ACLSKIT',
    purpose: 'Backup paper code sheets and chart markers'
  }
];

export const initialDrawers: CartDrawer[] = [
  {
    id: 1,
    number: 1,
    name: 'Airway',
    description: 'Endotracheal tubes, laryngoscopes, stylets, bag-valve-mask',
    sensorStatus: 'online',
    isOpen: false,
    status: 'ready',
    itemCount: 4,
    slots: [
      { slotId: 'A1', label: 'Slot A1', itemId: 'item-101', status: 'ok' },
      { slotId: 'A2', label: 'Slot A2', itemId: 'item-102', status: 'ok' },
      { slotId: 'B1', label: 'Slot B1', itemId: 'item-103', status: 'ok' },
      { slotId: 'B2', label: 'Slot B2', itemId: 'item-104', status: 'ok' }
    ]
  },
  {
    id: 2,
    number: 2,
    name: 'Breathing',
    description: 'Non-rebreather masks, nebulizers, decompression needles, PEEP',
    sensorStatus: 'online',
    isOpen: false,
    status: 'ready',
    itemCount: 3,
    slots: [
      { slotId: 'A1', label: 'Slot A1', itemId: 'item-201', status: 'ok' },
      { slotId: 'B1', label: 'Slot B1', itemId: 'item-202', status: 'ok' },
      { slotId: 'B2', label: 'Slot B2', itemId: 'item-203', status: 'ok' }
    ]
  },
  {
    id: 3,
    number: 3,
    name: 'Circulation',
    description: 'Saline flushes, adult defib pads, pressure bags, stopcocks',
    sensorStatus: 'online',
    isOpen: false,
    status: 'ready',
    itemCount: 3,
    slots: [
      { slotId: 'A1', label: 'Slot A1', itemId: 'item-301', status: 'ok' },
      { slotId: 'A2', label: 'Slot A2', itemId: 'item-302', status: 'ok' },
      { slotId: 'B1', label: 'Slot B1', itemId: 'item-303', status: 'ok' }
    ]
  },
  {
    id: 4,
    number: 4,
    name: 'Medications',
    description: 'Epinephrine, Amiodarone, Atropine, Sodium Bicarb, Adenosine, Calcium',
    sensorStatus: 'online',
    isOpen: false,
    status: 'ready',
    itemCount: 6,
    slots: [
      { slotId: 'A1', label: 'Slot A1', itemId: 'item-403', status: 'ok' },
      { slotId: 'A2', label: 'Slot A2', itemId: 'item-404', status: 'ok' },
      { slotId: 'B1', label: 'Slot B1', itemId: 'item-405', status: 'ok' },
      { slotId: 'B2', label: 'Slot B2', itemId: 'item-401', status: 'ok' },
      { slotId: 'C1', label: 'Slot C1', itemId: 'item-402', status: 'ok' },
      { slotId: 'C2', label: 'Slot C2', itemId: 'item-406', status: 'ok' }
    ]
  },
  {
    id: 5,
    number: 5,
    name: 'IV / Access',
    description: 'IV Cannulas (18G, 20G), extension sets, tourniquets, dressings',
    sensorStatus: 'online',
    isOpen: false,
    status: 'ready',
    itemCount: 4,
    slots: [
      { slotId: 'A1', label: 'Slot A1', itemId: 'item-501', status: 'ok' },
      { slotId: 'A2', label: 'Slot A2', itemId: 'item-502', status: 'ok' },
      { slotId: 'B1', label: 'Slot B1', itemId: 'item-503', status: 'ok' },
      { slotId: 'B2', label: 'Slot B2', itemId: 'item-504', status: 'ok' }
    ]
  },
  {
    id: 6,
    number: 6,
    name: 'Miscellaneous',
    description: 'Scalpels, sterile gauze, sterile gloves, documentation kits',
    sensorStatus: 'online',
    isOpen: false,
    status: 'ready',
    itemCount: 3,
    slots: [
      { slotId: 'A1', label: 'Slot A1', itemId: 'item-601', status: 'ok' },
      { slotId: 'A2', label: 'Slot A2', itemId: 'item-602', status: 'ok' },
      { slotId: 'B1', label: 'Slot B1', itemId: 'item-603', status: 'ok' }
    ]
  }
];

export const initialAlerts: SystemAlert[] = [
  {
    id: 'alt-01',
    type: 'warning',
    title: 'EXPIRING SOON',
    description: 'Amiodarone 150mg/3mL expires in 12 days on Crash Cart #04.',
    cartId: '04',
    itemId: 'item-402-c4',
    itemName: 'Amiodarone 150mg/3mL',
    drawer: 'Drawer 4 — Medications',
    slot: 'C1',
    timestamp: '12m ago',
    actionLabel: 'View Item',
    actionType: 'replace'
  },
  {
    id: 'alt-02',
    type: 'location_error',
    title: 'INCORRECT LOCATION',
    description: 'Epinephrine detected in Drawer 3 instead of Drawer 4.',
    cartId: '03',
    itemId: 'item-401-c3',
    itemName: 'Epinephrine 1mg/10mL',
    drawer: 'Drawer 3 — Circulation',
    slot: 'A1',
    timestamp: '25m ago',
    actionLabel: 'Open Live Tracking',
    actionType: 'relocate'
  },
  {
    id: 'alt-03',
    type: 'warning',
    title: 'LOW STOCK',
    description: 'IV Cannula 20G (12 / 15 remaining) on Crash Cart #04.',
    cartId: '04',
    itemId: 'item-502-c4',
    itemName: 'IV Cannula 20G',
    drawer: 'Drawer 5 — IV / Access',
    slot: 'A2',
    timestamp: '34m ago',
    actionLabel: 'Create Restocking Request',
    actionType: 'restock'
  }
];

export const initialRestockRequests: RestockRequest[] = [
  {
    id: 'RF-024',
    cartId: '02',
    item: 'Epinephrine 1mg / 10mL',
    itemId: 'item-401',
    drawerId: 4,
    slot: 'B2',
    quantity: 1,
    reason: 'Used during Code Blue',
    status: 'Pending',
    requestedAt: 'Today at 10:49'
  },
  {
    id: 'RF-023',
    cartId: '01',
    item: 'IV Extension Set with T-Connector',
    itemId: 'item-503',
    drawerId: 5,
    slot: 'B1',
    quantity: 2,
    reason: 'Routine restocking threshold reached',
    status: 'Approved',
    requestedAt: 'Yesterday at 16:30',
    completedAt: 'Yesterday at 18:00'
  }
];

export const initialPastRecords: CodeBlueCase[] = [
  {
    caseId: 'CB-0248',
    cartId: '02',
    room: 'Trauma Bay 2',
    startTime: '10:31',
    endTime: '10:49',
    durationSeconds: 1122, // 18m 42s
    isActive: false,
    events: [
      {
        id: 'ev-1',
        timestamp: '10:31:00',
        relativeTime: '+00:00',
        eventName: 'Code Blue Initiated',
        source: 'System',
        status: 'Recorded',
        details: 'Case CB-0248 activated by Resuscitation Team lead'
      },
      {
        id: 'ev-2',
        timestamp: '10:31:04',
        relativeTime: '+00:04',
        eventName: 'Drawer 4 (Medications) Opened',
        drawer: 'Drawer 4',
        source: 'Drawer Sensor',
        status: 'Recorded',
        details: 'Magnetic sensor trigger'
      },
      {
        id: 'ev-3',
        timestamp: '10:31:08',
        relativeTime: '+00:08',
        eventName: 'Epinephrine 1mg/10mL Identified',
        item: 'Epinephrine',
        drawer: 'Drawer 4',
        source: 'RFID',
        status: 'Verified',
        details: 'Tag RFID-MED-EPI-01 verified in Slot B2'
      },
      {
        id: 'ev-4',
        timestamp: '10:31:12',
        relativeTime: '+00:12',
        eventName: 'Epinephrine Removed',
        item: 'Epinephrine',
        drawer: 'Drawer 4',
        source: 'RFID',
        status: 'Recorded',
        details: 'Antenna signal loss detected'
      },
      {
        id: 'ev-5',
        timestamp: '10:31:18',
        relativeTime: '+00:18',
        eventName: 'Inventory Auto-Updated (5 → 4)',
        item: 'Epinephrine',
        source: 'System',
        status: 'Recorded',
        details: 'Quantity updated to 4'
      },
      {
        id: 'ev-6',
        timestamp: '10:34:22',
        relativeTime: '+03:22',
        eventName: 'Drawer 5 (IV / Access) Opened',
        drawer: 'Drawer 5',
        source: 'Drawer Sensor',
        status: 'Recorded',
        details: 'Hardware sensor trigger'
      },
      {
        id: 'ev-7',
        timestamp: '10:34:27',
        relativeTime: '+03:27',
        eventName: 'IV Cannula 20G Removed',
        item: 'IV Cannula 20G',
        drawer: 'Drawer 5',
        source: 'RFID',
        status: 'Recorded',
        details: 'Quantity changed from 15 to 12'
      },
      {
        id: 'ev-8',
        timestamp: '10:37:15',
        relativeTime: '+06:15',
        eventName: 'Amiodarone 150mg Identified',
        item: 'Amiodarone',
        drawer: 'Drawer 4',
        source: 'RFID',
        status: 'Verified',
        details: 'Tag RFID-MED-AMI-02 recognized'
      },
      {
        id: 'ev-9',
        timestamp: '10:37:20',
        relativeTime: '+06:20',
        eventName: 'Amiodarone Removed',
        item: 'Amiodarone',
        drawer: 'Drawer 4',
        source: 'RFID',
        status: 'Recorded',
        details: '1st dose administered'
      },
      {
        id: 'ev-10',
        timestamp: '10:42:00',
        relativeTime: '+11:00',
        eventName: 'Drawer 4 Closed',
        drawer: 'Drawer 4',
        source: 'Drawer Sensor',
        status: 'Recorded',
        details: 'Sensor lock confirmed'
      },
      {
        id: 'ev-11',
        timestamp: '10:48:50',
        relativeTime: '+17:50',
        eventName: 'ROSC Achieved (Spontaneous Circulation)',
        source: 'Clinician',
        status: 'Recorded',
        details: 'Pulse restored at 78 bpm'
      },
      {
        id: 'ev-12',
        timestamp: '10:49:42',
        relativeTime: '+18:42',
        eventName: 'Code Blue Terminated & Report Finalized',
        source: 'System',
        status: 'Verified',
        details: '12 automated telemetry events locked'
      }
    ],
    medsUsed: [
      { name: 'Epinephrine 1mg / 10mL', count: 1, drawer: 'Drawer 4' },
      { name: 'Amiodarone 150mg / 3mL', count: 1, drawer: 'Drawer 4' }
    ],
    cartInteractions: {
      drawerOpenings: 4,
      itemsRemoved: 3,
      barcodeScans: 2
    },
    inventoryDiffs: [
      { item: 'Epinephrine 1mg / 10mL', drawer: 'Drawer 4', before: 5, after: 4, change: -1 },
      { item: 'IV Cannula 20G', drawer: 'Drawer 5', before: 15, after: 12, change: -3 }
    ],
    notes: 'Primary arrest VF converted to NSR after 1st cycle defibrillation and 1x Epinephrine bolus.'
  },
  {
    caseId: 'CB-0247',
    cartId: '01',
    room: 'ER Resuscitation Bay 1',
    startTime: '08:14',
    endTime: '08:26',
    durationSeconds: 738, // 12m 18s
    isActive: false,
    events: [
      { id: 'c1-1', timestamp: '08:14:00', relativeTime: '+00:00', eventName: 'Code Blue Started', source: 'System', status: 'Recorded' },
      { id: 'c1-2', timestamp: '08:14:15', relativeTime: '+00:15', eventName: 'Drawer 4 Opened', drawer: 'Drawer 4', source: 'Drawer Sensor', status: 'Recorded' },
      { id: 'c1-3', timestamp: '08:14:22', relativeTime: '+00:22', eventName: 'Epinephrine Removed (x2)', item: 'Epinephrine', drawer: 'Drawer 4', source: 'RFID', status: 'Recorded' },
      { id: 'c1-4', timestamp: '08:17:30', relativeTime: '+03:30', eventName: 'Atropine Sulfate Removed', item: 'Atropine', drawer: 'Drawer 4', source: 'RFID', status: 'Recorded' },
      { id: 'c1-5', timestamp: '08:26:18', relativeTime: '+12:18', eventName: 'Code Blue Finalized', source: 'System', status: 'Verified' }
    ],
    medsUsed: [
      { name: 'Epinephrine 1mg / 10mL', count: 2, drawer: 'Drawer 4' },
      { name: 'Atropine Sulfate 1mg', count: 1, drawer: 'Drawer 4' }
    ],
    cartInteractions: { drawerOpenings: 3, itemsRemoved: 3, barcodeScans: 1 },
    inventoryDiffs: [
      { item: 'Epinephrine 1mg / 10mL', drawer: 'Drawer 4', before: 5, after: 3, change: -2 },
      { item: 'Atropine Sulfate 1mg', drawer: 'Drawer 4', before: 2, after: 1, change: -1 }
    ]
  },
  {
    caseId: 'CB-0246',
    cartId: '03',
    room: 'ICU Pod 3',
    startTime: '02:40',
    endTime: '03:02',
    durationSeconds: 1324, // 22m 04s
    isActive: false,
    events: [
      { id: 'c2-1', timestamp: '02:40:00', relativeTime: '+00:00', eventName: 'Code Blue Started', source: 'System', status: 'Recorded' },
      { id: 'c2-2', timestamp: '02:40:12', relativeTime: '+00:12', eventName: 'Drawer 4 Opened', drawer: 'Drawer 4', source: 'Drawer Sensor', status: 'Recorded' },
      { id: 'c2-3', timestamp: '02:40:30', relativeTime: '+00:30', eventName: 'Epinephrine Removed (x3)', item: 'Epinephrine', drawer: 'Drawer 4', source: 'RFID', status: 'Recorded' },
      { id: 'c2-4', timestamp: '02:44:00', relativeTime: '+04:00', eventName: 'Amiodarone Removed (x2)', item: 'Amiodarone', drawer: 'Drawer 4', source: 'RFID', status: 'Recorded' },
      { id: 'c2-5', timestamp: '02:48:15', relativeTime: '+08:15', eventName: 'Sodium Bicarbonate Removed', item: 'Sodium Bicarb', drawer: 'Drawer 4', source: 'RFID', status: 'Recorded' },
      { id: 'c2-6', timestamp: '03:02:04', relativeTime: '+22:04', eventName: 'Code Blue Completed', source: 'System', status: 'Verified' }
    ],
    medsUsed: [
      { name: 'Epinephrine 1mg / 10mL', count: 3, drawer: 'Drawer 4' },
      { name: 'Amiodarone 150mg / 3mL', count: 2, drawer: 'Drawer 4' },
      { name: 'Sodium Bicarbonate 50mEq', count: 1, drawer: 'Drawer 4' }
    ],
    cartInteractions: { drawerOpenings: 5, itemsRemoved: 6, barcodeScans: 4 },
    inventoryDiffs: [
      { item: 'Epinephrine 1mg / 10mL', drawer: 'Drawer 4', before: 5, after: 2, change: -3 },
      { item: 'Amiodarone 150mg / 3mL', drawer: 'Drawer 4', before: 2, after: 0, change: -2 }
    ]
  }
];
