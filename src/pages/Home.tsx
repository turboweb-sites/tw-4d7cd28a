import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Dashboard from './Dashboard';
import PriceForecast from './PriceForecast';
import SupplyChain from './SupplyChain';
import Header from '../components/Header';

export default function Home() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'prices':
        return <PriceForecast />;
      case 'supply':
        return <SupplyChain />;
      case 'projects':
        return (
          <div>
            <Header title="Projects" subtitle="Track project budgets and material costs" />
            <div className="p-6">
              <div className="glass rounded-xl p-8 text-center">
                <p className="text-slate-400 text-lg">Projects module — coming soon</p>
              </div>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div>
            <Header title="Analytics" subtitle="Deep-dive into cost and performance data" />
            <div className="p-6">
              <div className="glass rounded-xl p-8 text-center">
                <p className="text-slate-400 text-lg">Analytics module — coming soon</p>
              </div>
            </div>
          </div>
        );
      case 'map':
        return (
          <div>
            <Header title="Risk Map" subtitle="Geographic supply chain risk visualization" />
            <div className="p-6">
              <div className="glass rounded-xl p-8 text-center">
                <p className="text-slate-400 text-lg">Risk Map module — coming soon</p>
              </div>
            </div>
          </div>
        );
      case 'alerts':
        return (
          <div>
            <Header title="Alerts" subtitle="All active alerts and notifications" />
            <div className="p-6">
              <div className="glass rounded-xl p-8 text-center">
                <p className="text-slate-400 text-lg">Alerts module — coming soon</p>
              </div>
            </div>
          </div>
        );
      case 'ai':
        return (
          <div>
            <Header title="AI Assistant" subtitle="Ask questions about your supply chain" />
            <div className="p-6">
              <div className="glass rounded-xl p-8 text-center">
                <p className="text-slate-400 text-lg">AI Assistant module — coming soon</p>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div>
            <Header title="Settings" subtitle="Configure your account and preferences" />
            <div className="p-6">
              <div className="glass rounded-xl p-8 text-center">
                <p className="text-slate-400 text-lg">Settings module — coming soon</p>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main
        className={`transition-all duration-300 ${
          sidebarCollapsed ? 'ml-[72px]' : 'ml-[240px]'
        }`}
      >
        {renderPage()}
      </main>
    </div>
  );
}