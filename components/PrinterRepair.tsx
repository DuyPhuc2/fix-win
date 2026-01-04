
import React, { useState } from 'react';
import { Printer, Zap, Terminal, Copy, CheckCircle2, AlertTriangle, Sparkles, Loader2, Download, Search, ExternalLink, Activity } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';

export const PrinterRepair: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [problem, setProblem] = useState('');
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const spoolerScript = `@echo off
net stop spooler
del /Q /F /S "%systemroot%\\System32\\Spool\\Printers\\*.*"
net start spooler
echo Reset Print Spooler Hoan tat!
pause`;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleAiDiagnostic = async () => {
    if (!problem.trim()) return;
    setLoading(true);
    setAiAdvice(null);
    const prompt = `Tôi đang gặp vấn đề với máy in: "${problem}". Hãy đưa ra 3-4 bước khắc phục nhanh và chuyên nghiệp nhất bằng tiếng Việt. Tập trung vào lỗi phần cứng máy in hoặc kết nối Driver.`;
    const res = await getGeminiResponse(prompt);
    setAiAdvice(res);
    setLoading(false);
  };

  const driverBrands = [
    { 
      name: 'Canon', 
      color: 'border-red-500/20 bg-red-500/5', 
      textColor: 'text-red-400',
      models: 'LBP 2900, 3300, 6030, 6230dn, G series...',
      url: 'https://vn.canon/vi/support' 
    },
    { 
      name: 'HP', 
      color: 'border-blue-500/20 bg-blue-500/5', 
      textColor: 'text-blue-400',
      models: 'LaserJet 1102, M15a, M12w, Neverstop...',
      url: 'https://support.hp.com/vn-vi/drivers/printers' 
    },
    { 
      name: 'Brother', 
      color: 'border-indigo-500/20 bg-indigo-500/5', 
      textColor: 'text-indigo-400',
      models: 'HL-L2321D, L2361DN, MFC-L2701DW...',
      url: 'https://support.brother.com/g/b/productsearch.aspx?c=vn&lang=vi' 
    },
    { 
      name: 'Epson', 
      color: 'border-cyan-500/20 bg-cyan-500/5', 
      textColor: 'text-cyan-400',
      models: 'L3110, L3210, L805, L1800 (Máy in màu)...',
      url: 'https://www.epson.com.vn/support/printers' 
    },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="px-2">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Printer className="text-blue-500" />
          Chuyên Gia Sửa Máy In
        </h2>
        <p className="text-gray-400 text-sm mt-1">Giải pháp khắc phục lỗi kẹt lệnh in và kho Driver máy in chính hãng.</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] px-2 text-blue-400 opacity-80 flex items-center gap-2">
          <Download size={14} /> Kho Driver Máy In Chính Hãng
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {driverBrands.map((brand) => (
            <div key={brand.name} className={`glass-effect p-5 rounded-2xl border ${brand.color} group transition-all hover:border-white/10`}>
              <div className="flex justify-between items-start mb-3">
                <h4 className={`font-bold text-lg ${brand.textColor}`}>{brand.name}</h4>
                <a href={brand.url} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <ExternalLink size={16} />
                </a>
              </div>
              <p className="text-[11px] text-gray-500 mb-4 line-clamp-1">
                <span className="font-semibold text-gray-400">Dòng phổ biến:</span> {brand.models}
              </p>
              <button onClick={() => window.open(brand.url, '_blank')} className="w-full py-2 bg-white/5 border border-white/5 rounded-xl text-xs font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                <Search size={14} /> Tìm Driver
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-effect p-6 rounded-2xl border-orange-500/20 bg-orange-500/5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
              <Zap size={20} />
            </div>
            <h3 className="font-bold text-lg">Sửa lỗi Kẹt lệnh in (Print Spooler)</h3>
          </div>
          <p className="text-sm text-gray-400 mb-4 italic">Dùng khi máy in bị treo lệnh 'Printing' hoặc không xóa được lệnh in cũ.</p>
          <div className="bg-black/60 font-mono text-[10px] p-4 rounded-xl border border-white/5 text-orange-100/70 mb-6 leading-relaxed">
            net stop spooler<br/>
            del /Q /F /S "%systemroot%\System32\Spool\Printers\*.*"<br/>
            net start spooler
          </div>
        </div>
        <button 
          onClick={() => handleCopy(spoolerScript, 'spooler')}
          className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
            copied === 'spooler' ? 'bg-green-600 text-white' : 'bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-900/40'
          }`}
        >
          {copied === 'spooler' ? <CheckCircle2 size={18} /> : <Copy size={18} />}
          {copied === 'spooler' ? 'ĐÃ SAO CHÉP' : 'CHÉP LỆNH RESET MÁY IN'}
        </button>
      </div>

      <div className="glass-effect p-8 rounded-3xl border-purple-500/20 bg-purple-500/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <Sparkles size={140} />
        </div>
        <div className="max-w-2xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-purple-600/20 flex items-center justify-center text-purple-400 mb-4">
              <Sparkles size={28} />
            </div>
            <h3 className="font-bold text-xl">Chẩn đoán Máy In với AI</h3>
            <p className="text-sm text-gray-500 mt-2">Ví dụ: "Máy in Canon 2900 in ra giấy trắng", "Lỗi Offline máy in HP"...</p>
          </div>
          
          <div className="space-y-4">
            <textarea 
              placeholder="Nhập tình trạng lỗi máy in tại đây..."
              value={problem}
              onChange={e => setProblem(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-purple-500 outline-none h-32 resize-none transition-all"
            />
            <button 
              onClick={handleAiDiagnostic}
              disabled={loading || !problem.trim()}
              className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-xl"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              Hỏi AI Chuyên Gia Máy In
            </button>
          </div>

          {aiAdvice && (
            <div className="mt-6 p-6 bg-purple-900/20 border border-purple-500/30 rounded-2xl text-sm text-purple-100 leading-relaxed animate-in slide-in-from-top-4">
              <div className="flex items-center gap-2 mb-3 text-purple-300 font-bold uppercase tracking-wider text-[10px]">
                <Activity size={14} /> Gợi ý sửa lỗi máy in
              </div>
              <div className="whitespace-pre-wrap">{aiAdvice}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
