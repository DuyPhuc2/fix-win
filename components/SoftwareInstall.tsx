
import React, { useState } from 'react';
import { Download, Globe, Keyboard, FileArchive, CheckCircle2, Copy, ExternalLink, Terminal, Zap, Monitor, HardDrive, Shield } from 'lucide-react';

interface Software {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
  wingetId: string;
  url: string;
  category: 'typing' | 'utility' | 'browser' | 'system';
}

export const SoftwareInstall: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const softwares: Software[] = [
    // --- GÕ TIẾNG VIỆT ---
    {
      id: 'unikey',
      name: 'UniKey',
      desc: 'Bộ gõ tiếng Việt phổ biến nhất (Bản chính thức từ Phạm Kim Long).',
      icon: <Keyboard size={18} />,
      color: 'text-orange-400',
      wingetId: 'PhamKimLong.UniKey',
      url: 'https://www.unikey.org/download.html',
      category: 'typing'
    },
    {
      id: 'evkey',
      name: 'EVKey',
      desc: 'Bộ gõ tiếng Việt hiện đại, hỗ trợ tốt cho Game và App 64-bit.',
      icon: <Keyboard size={18} />,
      color: 'text-orange-400',
      wingetId: 'LamQuangMinh.EVKey',
      url: 'https://evkeyvn.com/',
      category: 'typing'
    },
    // --- TRÌNH DUYỆT ---
    {
      id: 'chrome',
      name: 'Google Chrome',
      desc: 'Trình duyệt web nhanh, bảo mật và phổ biến nhất thế giới.',
      icon: <Globe size={18} />,
      color: 'text-blue-400',
      wingetId: 'Google.Chrome',
      url: 'https://www.google.com/chrome/',
      category: 'browser'
    },
    {
      id: 'coccoc',
      name: 'Cốc Cốc',
      desc: 'Trình duyệt tối ưu cho người Việt, tích hợp tải video & tra từ điển.',
      icon: <Globe size={18} />,
      color: 'text-green-400',
      wingetId: 'CocCoc.CocCoc',
      url: 'https://coccoc.com/',
      category: 'browser'
    },
    // --- TIỆN ÍCH & ĐIỀU KHIỂN ---
    {
      id: 'winrar',
      name: 'WinRAR',
      desc: 'Công cụ nén và giải nén file mạnh mẽ, hỗ trợ mọi định dạng.',
      icon: <FileArchive size={18} />,
      color: 'text-purple-400',
      wingetId: 'RARLab.WinRAR',
      url: 'https://www.win-rar.com/download.html',
      category: 'utility'
    },
    {
      id: 'ultraview',
      name: 'UltraViewer',
      desc: 'Điều khiển máy tính từ xa để hỗ trợ kỹ thuật (Made in Vietnam).',
      icon: <Monitor size={18} />,
      color: 'text-blue-500',
      wingetId: 'UltraViewer.UltraViewer',
      url: 'https://ultraviewer.net/vi/download.html',
      category: 'utility'
    },
    {
      id: 'anydesk',
      name: 'AnyDesk',
      desc: 'Phần mềm điều khiển máy tính từ xa siêu nhanh và nhẹ.',
      icon: <Zap size={18} />,
      color: 'text-red-500',
      wingetId: 'AnyDeskSoftwareGmbH.AnyDesk',
      url: 'https://anydesk.com/en/downloads',
      category: 'utility'
    },
    // --- HỆ THỐNG & Ổ ĐĨA ---
    {
      id: 'diskmgmt',
      name: 'Disk Management',
      desc: 'Công cụ Windows giúp chia ổ đĩa, định dạng và quản lý phân vùng.',
      icon: <HardDrive size={18} />,
      color: 'text-emerald-400',
      wingetId: 'OPEN_COMMAND:diskmgmt.msc',
      url: '#',
      category: 'system'
    },
    {
      id: 'partition-wizard',
      name: 'MiniTool Partition',
      desc: 'Công cụ chia ổ đĩa chuyên nghiệp, mạnh mẽ hơn trình mặc định.',
      icon: <Shield size={18} />,
      color: 'text-blue-300',
      wingetId: 'MiniTool.PartitionWizard.Free',
      url: 'https://www.partitionwizard.com/free-partition-manager.html',
      category: 'system'
    }
  ];

  const handleAction = (sw: Software) => {
    if (sw.wingetId.startsWith('OPEN_COMMAND:')) {
      const cmd = sw.wingetId.replace('OPEN_COMMAND:', '');
      navigator.clipboard.writeText(cmd);
      setCopiedId(sw.id);
      setTimeout(() => setCopiedId(null), 2000);
    } else {
      handleCopy(`winget install -e --id ${sw.wingetId}`, sw.id);
    }
  };

  const handleCopy = (cmd: string, id: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadBat = (sw: Software) => {
    if (sw.wingetId.startsWith('OPEN_COMMAND:')) return;
    const content = `@echo off\necho Dang cai dat ${sw.name} qua Winget...\nwinget install -e --id ${sw.wingetId} --accept-package-agreements --accept-source-agreements\necho.\necho Hoan tat! Neu Winget chua co, hay tai thu cong tu link: ${sw.url}\npause`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Install_${sw.id}.bat`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const categories = [
    { id: 'typing', name: 'Bộ gõ Tiếng Việt', color: 'text-orange-400' },
    { id: 'browser', name: 'Trình duyệt Web', color: 'text-blue-400' },
    { id: 'utility', name: 'Tiện ích & Điều khiển', color: 'text-purple-400' },
    { id: 'system', name: 'Quản lý Ổ đĩa & Hệ thống', color: 'text-emerald-400' }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="px-2">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Download className="text-pink-500" />
          Cài đặt Phần mềm & Công cụ
        </h2>
        <p className="text-gray-400 text-sm mt-1">Cài đặt phần mềm nhanh hoặc mở các công cụ hệ thống quan trọng.</p>
      </div>

      <div className="bg-blue-900/10 border border-blue-500/20 p-4 rounded-xl flex gap-3 text-blue-200/80 text-xs">
        <Terminal className="shrink-0" size={16} />
        <p>Gợi ý: Sử dụng <strong>Winget</strong> để cài đặt sạch. Đối với "Chia ổ đĩa", bạn có thể dùng lệnh mở nhanh <strong>Disk Management</strong>.</p>
      </div>

      {categories.map(cat => (
        <div key={cat.id} className="space-y-4">
          <h3 className={`text-xs font-bold uppercase tracking-[0.2em] px-2 ${cat.color} opacity-80 flex items-center gap-2`}>
            {cat.name}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {softwares.filter(s => s.category === cat.id).map((sw) => (
              <div key={sw.id} className="glass-effect p-5 rounded-2xl border-white/5 flex flex-col justify-between group hover:border-white/10 transition-all bg-white/[0.01]">
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-white/5 ${sw.color}`}>
                        {sw.icon}
                      </div>
                      <h3 className="font-bold text-sm">{sw.name}</h3>
                    </div>
                    {sw.url !== '#' && (
                      <a 
                        href={sw.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-1.5 bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all"
                        title="Mở trang chủ tải về"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed min-h-[32px]">{sw.desc}</p>
                  
                  <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 font-mono text-[9px] text-gray-400 flex justify-between items-center">
                    <span className="truncate mr-2">
                      {sw.wingetId.startsWith('OPEN_COMMAND:') ? sw.wingetId.replace('OPEN_COMMAND:', '') : `winget install ${sw.wingetId}`}
                    </span>
                    <Terminal size={10} className="shrink-0 opacity-20" />
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleAction(sw)}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-bold flex items-center justify-center gap-2 transition-all ${
                      copiedId === sw.id ? 'bg-green-600 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-300'
                    }`}
                  >
                    {copiedId === sw.id ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                    {copiedId === sw.id ? 'ĐÃ CHÉP' : sw.wingetId.startsWith('OPEN_COMMAND:') ? 'CHÉP LỆNH MỞ' : 'CHÉP LỆNH CÀI'}
                  </button>
                  {!sw.wingetId.startsWith('OPEN_COMMAND:') && (
                    <button
                      onClick={() => handleDownloadBat(sw)}
                      className="px-3 py-2 bg-pink-600/10 hover:bg-pink-600 text-pink-400 hover:text-white rounded-lg transition-all border border-pink-500/20"
                      title="Tạo file .bat cài nhanh"
                    >
                      <Zap size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="glass-effect p-6 rounded-2xl border-dashed border-white/10 bg-gradient-to-r from-emerald-500/5 to-transparent flex flex-col md:flex-row items-center text-center md:text-left gap-4">
        <HardDrive className="text-emerald-400 shrink-0" size={32} />
        <div className="flex-1">
          <h4 className="font-bold text-sm">Hướng dẫn chia ổ đĩa (Disk Management)</h4>
          <p className="text-[11px] text-gray-500 mt-1">Dán lệnh <strong>diskmgmt.msc</strong> vào hộp thoại Run (Win+R). Tại đây bạn có thể nhấn chuột phải vào phân vùng muốn thu nhỏ (Shrink) và tạo phân vùng mới.</p>
        </div>
        <button 
          onClick={() => handleCopy('diskmgmt.msc', 'footer-disk')}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all"
        >
          {copiedId === 'footer-disk' ? 'ĐÃ CHÉP' : 'CHÉP LỆNH MỞ NHANH'}
        </button>
      </div>
    </div>
  );
};
