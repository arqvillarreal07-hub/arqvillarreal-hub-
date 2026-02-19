
import React, { useState, useEffect } from 'react';
import { AppView } from './types';
import DashboardView from './views/DashboardView';
import FinanzasView from './views/FinanzasView';
import ProyectoView from './views/ProyectoView';
import PipelineView from './views/PipelineView';
import CajaChicaView from './views/CajaChicaView';
import ChatView from './views/ChatView';
import ReportesView from './views/ReportesView';
import BottomNav from './components/BottomNav';
import Header from './components/Header';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD: return <DashboardView />;
      case AppView.FINANZAS: return <FinanzasView />;
      case AppView.PROYECTO: return <ProyectoView />;
      case AppView.PIPELINE: return <PipelineView />;
      case AppView.CAJA_CHICA: return <CajaChicaView />;
      case AppView.CHAT: return <ChatView />;
      case AppView.REPORTES: return <ReportesView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="relative flex flex-col h-screen max-w-md mx-auto bg-background-light dark:bg-background-dark overflow-hidden border-x border-slate-200 dark:border-border-dark shadow-2xl">
      <Header currentView={currentView} onToggleTheme={() => setIsDarkMode(!isDarkMode)} />
      
      <main className="flex-1 overflow-y-auto custom-scrollbar pb-32">
        {renderView()}
      </main>

      <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
      
      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 size-14 rounded-full bg-primary text-white shadow-[0_8px_30px_rgb(236,91,19,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-30">
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>
    </div>
  );
};

export default App;
