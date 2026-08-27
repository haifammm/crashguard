# CRASHGUARD — Smart Crash Cart System

> **Keep every crash cart ready before Code Blue, automatically capture what happens during Code Blue, and restore the cart afterward.**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.4.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

---

## 🏥 About CRASHGUARD

**CRASHGUARD** is a high-fidelity interactive healthcare web application prototype demonstrating how an IoT-enabled Smart Crash Cart platform optimizes resuscitation workflows, formulary compliance, and post-event inventory replenishment in hospitals.

### The 3 Core Questions:

* **BEFORE CODE BLUE**: *Is the crash cart ready?*
* **DURING CODE BLUE**: *What is happening to the crash cart and what items are being used?*
* **AFTER CODE BLUE**: *What was used, what was recorded, and what needs to be restocked?*

---

## 🎨 Visual Identity & Color System

CRASHGUARD uses a cohesive four-color identity:
* **Primary Purple (`#3A105B`)**: Sidebar, brand logo, active navigation, headers, key buttons.
* **White (`#FFFFFF`)**: Background, cards, tables, inspectors, panels.
* **Dark Gray-Purple (`#3E3749`)**: High-contrast typography, data labels, table values.
* **Blue-Gray (`#739DB5`)**: Secondary accents, hardware telemetry status tags, RFID & barcode indicators.
* **Status Indicators**:
  * *Ready / Verified*: `#2D8A68` (Deep medical green)
  * *Low Stock / Warning*: `#C47D16` (Subtle amber)
  * *Critical / Active Alert*: `#BA3B46` (Subtle medical crimson)

---

## 🚀 Key Features

* **Priority-First Dashboard**: Instant fleet readiness overview across all 5 monitored crash carts with top KPI metrics.
* **Interactive 6-Drawer Digital Twin**: Complete cart visual with live ECG monitor, oxygen cylinder, IV pole rail, caster wheels, and slot inspector (Slots A1, A2, B1, B2, C1, C2).
* **Item Verification Scanner**: Interactive RFID and 2D barcode scanner testing standardized placement (`✓ VERIFIED`) and misplaced items (`⚠ INCORRECT LOCATION` $\rightarrow$ `Mark Corrected`).
* **Formulary Inventory & Expiration Auditing**: Searchable supply database with slot coordinates and expiring (<30 days) drug alerts.
* **Active Code Blue Resuscitation Tracking**: Real-time timer for Case `CB-0248`, hardware event simulation (Drawer Sensors, RFID, Barcode), and automated live chronological timeline.
* **Structured Post-Event Records**: Usage breakdown for medications and equipment, drawer interactions, and inventory changes (`5 → 4`).
* **Closed-Loop Restocking**: Automated replenishment request `#RF-024` with 1-click approval and stock restoration (`5 / 5 ✓ READY`).
* **12-Step Guided Demo Mode**: Click **`▶ START DEMO`** in the top header to run through the complete clinical story.

---

## 🛠️ Getting Started Locally

### Prerequisites

* [Node.js](https://nodejs.org/) (v18+ or v20+)
* npm or yarn

### Installation & Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/crashguard.git

# Navigate into the project
cd crashguard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📄 License

MIT License. Developed for hackathon prototype and clinical demonstration purposes.
