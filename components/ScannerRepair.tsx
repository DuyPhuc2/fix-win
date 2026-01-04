
import React, { useState } from 'react';
import { Scan, Zap, Terminal, Copy, CheckCircle2, Sparkles, Loader2, Settings, Activity, Download, ExternalLink, Search } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';

export const ScannerRepair: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [problem, setProblem] = useState('');
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const wiaScript = `@echo off
net stop stisvc
net start stisvc
echo Reset Windows Image Acquisition (WIA) Hoan tat!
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
    const prompt = `Tôi đang gặp vấn đề với máy scan: "${problem}". Hãy đưa ra 3-4 bước khắc phục nhanh và chuyên nghiệp nhất bằng tiếng Việt. Tập trung vào lỗi WIA service, kết nối cáp hoặc phần mềm scan.`;
    const res = await getGeminiResponse(prompt);
    setAiAdvice(res);
    setLoading(false);
  };

  const scannerDriverBrands = [
    { 
      name: 'Canon Scan', 
      color: 'border-red-500/20 bg-red-500/5', 
      textColor: 'text-red-400',
      models: 'CanoScan LiDE 300, 400, DR-C225, DR-M160...',
      url: 'https://vn.canon/vi/support/software' 
    },
    { 
      name: 'HP ScanJet', 
      color: 'border-blue-500/20 bg-blue-500/5', 
      textColor: 'text-blue-400',
      models: 'ScanJet Pro 2000, 2500 f1, 3000 s3, 3500 f1...',
      url: 'https://support.hp.com/vn-vi/drivers/scanners' 
    },
    { 
      name: 'Epson Scan', 
      color: 'border-cyan-500/20 bg-cyan-500/5', 
      textColor: 'text-cyan-400',
      models: 'WorkForce DS-1630, DS-530, Perfection V39...',
      url: 'https://www.epson.com.vn/support/scanners' 
    },
    { 
      name: 'Fujitsu / Ricoh', 
      color: 'border-slate-500/20 bg-slate-500/5', 
      textColor: 'text-slate-300',
      models: 'ScanSnap iX1600, iX1300, fi-7160, fi-8170...',
      url: 'https://www.pfu.ricoh.com/global/scanners/downloads/' 
    },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-10">
      <div className="px-2">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Scan className="text-emerald-500" />
          Hỗ Trợ Máy Scan Văn Phòng
        </h2>
        <p className="text-gray-400 text-sm mt-1">Khắc phục lỗi không nhận diện máy scan, quản lý dịch vụ WIA và tìm Driver.</p>
      </div>

      {/* Scanner Driver Hub Section */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] px-2 text-emerald-400 opacity-80 flex items-center gap-2">
          <Download size={14} /> Kho Driver Máy Scan Chính Hãng
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scannerDriverBrands.map((brand) => (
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
                <Search size={14} /> Tìm Driver Scan
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-effect p-6 rounded-2xl border-emerald-500/20 bg-emerald-500/5 flex flex-col justify-between">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                <Settings size={20} />
              </div>
              <h3 className="font-bold text-lg">Mở Công Cụ Scan Nhanh</h3>
            </div>
            <p className="text-sm text-gray-400 mb-6">Mở trình "Windows Fax and Scan" mặc định có sẵn trên Windows.</p>
            <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-emerald-200 mb-6 border border-white/5">
              wiaacmgr
            </div>
          </div>
          <button 
            onClick={() => handleCopy('wiaacmgr', 'wia-open')}
            className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              copied === 'wia-open' ? 'bg-green-600 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {copied === 'wia-open' ? <CheckCircle2 size={18} /> : <Copy size={18} />}
            CHÉP LỆNH MỞ SCAN
          </button>
        </div>

        <div className="glass-effect p-6 rounded-2xl border-blue-500/20 bg-blue-500/5 flex flex-col justify-between">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                <Activity size={20} />
              </div>
              <h3 className="font-bold text-lg">Sửa Lỗi WIA Service</h3>
            </div>
            <p className="text-sm text-gray-400 mb-6">Reset dịch vụ Windows Image Acquisition khi máy scan bị báo 'Busy' hoặc 'Not Found'.</p>
            <div className="bg-black/40 rounded-xl p-4 font-mono text-[10px] text-blue-200 mb-6 border border-white/5">
              net stop stisvc<br/>
              net start stisvc
            </div>
          </div>
          <button 
            onClick={() => handleCopy(wiaScript, 'wia-reset')}
            className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              copied === 'wia-reset' ? 'bg-green-600 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'
            }`}
          >
            {copied === 'wia-reset' ? <CheckCircle2 size={18} /> : <Copy size={18} />}
            CHÉP LỆNH RESET WIA
          </button>
        </div>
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
            <h3 className="font-bold text-xl">Chẩn đoán Máy Scan với AI</h3>
            <p className="text-sm text-gray-500 mt-2">Mô tả lỗi máy scan của bạn để nhận hướng dẫn sửa lỗi tức thì.</p>
          </div>
          
          <div className="space-y-4">
            <textarea 
              placeholder="Ví dụ: Máy scan HP báo lỗi không thể giao tiếp với máy tính..."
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
              Hỏi AI Chuyên Gia Máy Scan
            </button>
          </div>

          {aiAdvice && (
            <div className="mt-6 p-6 bg-purple-900/20 border border-purple-500/30 rounded-2xl text-sm text-purple-100 leading-relaxed animate-in slide-in-from-top-4">
              <div className="flex items-center gap-2 mb-3 text-purple-300 font-bold uppercase tracking-wider text-[10px]">
                <Activity size={14} /> Gợi ý sửa lỗi máy scan
              </div>
              <div className="whitespace-pre-wrap">{aiAdvice}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
