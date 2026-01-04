
import React, { useState } from 'react';
// Added missing Sparkles icon to the imports
import { Gauge, Trash2, ShieldAlert, Zap, Copy, CheckCircle2, Download, AlertCircle, Terminal, HardDrive, Network, Activity, Sparkles } from 'lucide-react';

interface OptimizationTask {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
  command: string;
  category: 'cleanup' | 'repair' | 'network' | 'performance';
}

export const OptimizationPanel: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tasks: OptimizationTask[] = [
    // --- DỌN DẸP ---
    {
      id: 'clean-temp',
      title: 'Dọn dẹp Temp',
      desc: 'Xóa các tập tin tạm thời của người dùng và hệ thống.',
      icon: <Trash2 size={18} />,
      color: 'text-blue-400',
      command: `del /s /f /q %temp%\\*.* & rd /s /q %temp% & md %temp% & del /s /f /q C:\\WINDOWS\\Temp\\*.*`,
      category: 'cleanup'
    },
    {
      id: 'clean-prefetch',
      title: 'Dọn dẹp Prefetch',
      desc: 'Xóa dữ liệu nạp trước giúp làm sạch cache khởi động ứng dụng.',
      icon: <HardDrive size={18} />,
      color: 'text-blue-400',
      command: `del /s /f /q C:\\WINDOWS\\Prefetch\\*.*`,
      category: 'cleanup'
    },
    // --- SỬA LỖI ---
    {
      id: 'sfc-scan',
      title: 'Quét lỗi SFC',
      desc: 'Kiểm tra và sửa chữa các tập tin hệ thống Windows bị hỏng.',
      icon: <ShieldAlert size={18} />,
      color: 'text-green-400',
      command: `sfc /scannow`,
      category: 'repair'
    },
    {
      id: 'dism-repair',
      title: 'Sửa lỗi DISM',
      desc: 'Sửa chữa Windows Image bằng công cụ Deployment Image Servicing.',
      icon: <Activity size={18} />,
      color: 'text-green-400',
      command: `dism /online /cleanup-image /restorehealth`,
      category: 'repair'
    },
    // --- MẠNG ---
    {
      id: 'flush-dns',
      title: 'Xóa Cache DNS',
      desc: 'Làm mới bộ nhớ đệm DNS để sửa lỗi không truy cập được web.',
      icon: <Network size={18} />,
      color: 'text-yellow-400',
      command: `ipconfig /flushdns`,
      category: 'network'
    },
    {
      id: 'winsock-reset',
      title: 'Reset Winsock',
      desc: 'Khôi phục cài đặt mạng mặc định nếu bị lỗi kết nối driver.',
      icon: <Zap size={18} />,
      color: 'text-yellow-400',
      command: `netsh winsock reset`,
      category: 'network'
    },
    // --- HIỆU NĂNG ---
    {
      id: 'disable-hiber',
      title: 'Tắt Hibernate',
      desc: 'Giải phóng vài GB ổ cứng bằng cách tắt chế độ ngủ đông.',
      icon: <Gauge size={18} />,
      color: 'text-purple-400',
      command: `powercfg -h off`,
      category: 'performance'
    },
    {
      id: 'optimize-io',
      title: 'Tối ưu Đọc/Ghi',
      desc: 'Tăng tốc ổ cứng bằng cách tắt ghi nhật ký truy cập lần cuối.',
      icon: <Zap size={18} />,
      color: 'text-purple-400',
      command: `fsutil behavior set disablelastaccess 1`,
      category: 'performance'
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (task: OptimizationTask) => {
    const content = `@echo off\n:: WinAssist Optimization - ${task.title}\necho Dang thuc thi: ${task.title}...\n${task.command}\necho.\necho Hoan tat!\npause`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Win_Optimize_${task.id}.bat`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const categories = [
    { id: 'cleanup', name: 'Dọn dẹp hệ thống', color: 'text-blue-400' },
    { id: 'repair', name: 'Sửa lỗi tập tin', color: 'text-green-400' },
    { id: 'network', name: 'Kết nối mạng', color: 'text-yellow-400' },
    { id: 'performance', name: 'Tăng tốc máy tính', color: 'text-purple-400' }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="px-2">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Gauge className="text-cyan-500" />
          Tối ưu hóa Windows Pro
        </h2>
        <p className="text-gray-400 text-sm mt-1">Danh sách các lệnh riêng biệt để bạn tùy chọn thực thi theo nhu cầu.</p>
      </div>

      <div className="bg-amber-900/10 border border-amber-500/20 p-4 rounded-xl flex gap-3 text-amber-200/80 text-xs">
        <AlertCircle className="shrink-0" size={16} />
        <p>Hầu hết các lệnh này yêu cầu quyền <strong>Administrator</strong>. Hãy chạy CMD với quyền Admin trước khi dán lệnh.</p>
      </div>

      {categories.map(cat => (
        <div key={cat.id} className="space-y-4">
          <h3 className={`text-xs font-bold uppercase tracking-[0.2em] px-2 ${cat.color} opacity-80 flex items-center gap-2`}>
            <div className={`w-1.5 h-1.5 rounded-full bg-current`}></div>
            {cat.name}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.filter(t => t.category === cat.id).map((task) => (
              <div key={task.id} className="glass-effect p-5 rounded-2xl border-white/5 flex flex-col justify-between group hover:border-white/10 transition-all bg-white/[0.01]">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-white/5 ${task.color}`}>
                      {task.icon}
                    </div>
                    <h3 className="font-bold text-sm">{task.title}</h3>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed min-h-[32px]">{task.desc}</p>
                  
                  <div className="bg-black/40 rounded-lg p-2.5 border border-white/5 font-mono text-[10px] text-gray-400 flex justify-between items-center group/code">
                    <span className="truncate mr-2">{task.command}</span>
                    <Terminal size={12} className="shrink-0 opacity-20" />
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleCopy(task.command, task.id)}
                    className={`flex-1 py-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-2 transition-all ${
                      copiedId === task.id ? 'bg-green-600 text-white shadow-lg shadow-green-900/20' : 'bg-white/5 hover:bg-white/10 text-gray-300'
                    }`}
                  >
                    {copiedId === task.id ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                    {copiedId === task.id ? 'ĐÃ CHÉP' : 'SAO CHÉP LỆNH'}
                  </button>
                  <button
                    onClick={() => handleDownload(task)}
                    className="px-3 py-2 bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white rounded-lg transition-all border border-blue-500/20"
                    title="Tải file .bat"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="glass-effect p-6 rounded-2xl border-dashed border-white/10 flex items-center justify-between gap-6 bg-gradient-to-r from-blue-500/5 to-transparent">
        <div className="flex items-center gap-4 text-left">
          <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
            <Sparkles size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm">Bạn cần lệnh tùy chỉnh khác?</h4>
            <p className="text-[11px] text-gray-500">Mô tả nhu cầu của bạn cho AI, nó sẽ tạo lệnh CMD/PowerShell riêng cho bạn.</p>
          </div>
        </div>
        <button className="px-5 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all border border-white/10">
          Hỏi AI ngay
        </button>
      </div>
    </div>
  );
};
