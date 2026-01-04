
import React, { useState } from 'react';
import { ActivationPanel } from './components/ActivationPanel';
import { SupportChat } from './components/SupportChat';
import { FixResources } from './components/FixResources';
import { PrinterRepair } from './components/PrinterRepair';
import { ScannerRepair } from './components/ScannerRepair';
import { OptimizationPanel } from './components/OptimizationPanel';
import { SoftwareInstall } from './components/SoftwareInstall';
import { ShieldCheck, Bookmark, Printer, Sparkles, Gauge, Menu, X, Scan, Download } from 'lucide-react';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('activation');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'activation', label: 'Kích hoạt Windows', icon: ShieldCheck, color: 'text-green-400' },
    { id: 'optimization', label: 'Tối ưu Hệ thống', icon: Gauge, color: 'text-cyan-400' },
    { id: 'software-install', label: 'Cài đặt Phần mềm', icon: Download, color: 'text-pink-400' },
    { id: 'printer', label: 'Sửa Máy In', icon: Printer, color: 'text-orange-400' },
    { id: 'scanner', label: 'Sửa Máy Scan', icon: Scan, color: 'text-emerald-400' },
    { id: 'ai-support', label: 'Hỗ trợ Kỹ thuật AI', icon: Sparkles, color: 'text-purple-400' },
    { id: 'fix-list', label: 'Địa chỉ Sửa Lỗi', icon: Bookmark, color: 'text-blue-400' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'activation': return <ActivationPanel onKeySubmit={() => {}} />;
      case 'optimization': return <OptimizationPanel />;
      case 'software-install': return <SoftwareInstall />;
      case 'printer': return <PrinterRepair />;
      case 'scanner': return <ScannerRepair />;
      case 'ai-support': return <div className="max-w-2xl mx-auto"><SupportChat /></div>;
      case 'fix-list': return <FixResources />;
      default: return <ActivationPanel onKeySubmit={() => {}} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 flex overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-black/80 backdrop-blur-xl border-r border-white/5 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-900/40">
              <ShieldCheck className="text-white" size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight">Win<span className="text-blue-500">Assist</span></span>
          </div>

          <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar pr-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as AppTab);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all font-medium text-sm group ${
                    activeTab === item.id 
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
                    : 'text-gray-500 hover:text-gray-200 hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon size={20} className={activeTab === item.id ? item.color : 'text-gray-500 group-hover:text-gray-400'} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="p-4 glass-effect rounded-2xl border-white/5 bg-gradient-to-br from-blue-600/5 to-purple-600/5">
               <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">Thông tin</p>
               <p className="text-xs text-gray-400 leading-relaxed">Phiên bản v2.1 Pro. Dữ liệu được lưu trữ an toàn tại máy cục bộ.</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 border-b border-white/5 bg-black/40 backdrop-blur-md flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-2">
             <ShieldCheck size={20} className="text-blue-500" />
             <span className="font-bold">WinAssist</span>
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-400">
            {isSidebarOpen ? <X /> : <Menu />}
          </button>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar">
          <div className="max-w-5xl mx-auto space-y-12">
            {/* Breadcrumb / Status */}
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-600 font-bold px-2">
              <span>Main Console</span>
              <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
              <span className="text-blue-500/80">{menuItems.find(i => i.id === activeTab)?.label}</span>
            </div>

            {renderContent()}

            {/* Footer inside scroll area for better flow */}
            <footer className="pt-20 pb-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest">
               <p>© {new Date().getFullYear()} WinAssist - Hệ thống hỗ trợ chuyên nghiệp</p>
               <div className="flex gap-6">
                 <a href="#" className="hover:text-blue-500">Điều khoản</a>
                 <a href="#" className="hover:text-blue-500">Mã nguồn</a>
               </div>
            </footer>
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;
