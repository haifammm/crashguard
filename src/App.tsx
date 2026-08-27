import React from 'react';
import { CrashGuardProvider, useCrashGuard } from './context/CrashFlowContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/dashboard/Dashboard';
import { SmartCrashCartsPage } from './components/carts/SmartCrashCartsPage';
import { DigitalTwinPage } from './components/digitalTwin/DigitalTwinPage';
import { VerificationPage } from './components/verification/VerificationPage';
import { InventoryPage } from './components/inventory/InventoryPage';
import { ExpirationPage } from './components/expiration/ExpirationPage';
import { AlertsPage } from './components/alerts/AlertsPage';
import { CodeBluePage } from './components/codeBlue/CodeBluePage';
import { CodeBlueRecordsPage } from './components/records/CodeBlueRecordsPage';
import { RestockingPage } from './components/restocking/RestockingPage';
import { SettingsPage } from './components/settings/SettingsPage';
import { DemoWalkthroughModal } from './components/demo/DemoWalkthroughModal';

const AppContent: React.FC = () => {
  const { currentTab } = useCrashGuard();

  const renderCurrentTab = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'smart_carts':
        return <SmartCrashCartsPage />;
      case 'digital_twin':
        return <DigitalTwinPage />;
      case 'verification':
        return <VerificationPage />;
      case 'inventory':
        return <InventoryPage />;
      case 'expiration':
        return <ExpirationPage />;
      case 'alerts':
        return <AlertsPage />;
      case 'code_blue':
        return <CodeBluePage />;
      case 'records':
        return <CodeBlueRecordsPage />;
      case 'restocking':
        return <RestockingPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-bg text-brand-text font-sans antialiased">
      {/* Dark Purple Navigation Sidebar */}
      <Sidebar />

      {/* Main App Container */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        {/* Dynamic Page Views */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderCurrentTab()}
        </main>
      </div>

      {/* 12-Step Guided Interactive Demo Controller */}
      <DemoWalkthroughModal />
    </div>
  );
};

export function App() {
  return (
    <CrashGuardProvider>
      <AppContent />
    </CrashGuardProvider>
  );
}

export default App;
