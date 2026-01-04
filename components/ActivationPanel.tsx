
import React, { useState, useEffect } from 'react';
import { Copy, Terminal, ShieldAlert, CheckCircle2, ChevronRight, Save, Zap, Trash2, Plus, Sparkles, Loader2, Wrench, Download, BookmarkPlus, Info } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';

interface ActivationPanelProps {
  onKeySubmit: (key: string) => void;
}

const DEFAULT_KEY = "6NG2J-JHWFQ-HCWD7-D3F3F-R3KTY";

export const ActivationPanel: React.FC<ActivationPanelProps> = ({ onKeySubmit }) => {
  const [productKey, setProductKey] = useState('');
  const [isGenerated, setIsGenerated] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [savedKeys, setSavedKeys] = useState<string[]>([]);
  const [showSaveTooltip, setShowSaveTooltip] = useState(false);
  
  // AI Troubleshooting states
  const [errorCode, setErrorCode] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Load keys from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('win_assist_keys');
    if (stored) {
      setSavedKeys(JSON.parse(stored));
    } else {
      setSavedKeys([DEFAULT_KEY]);
    }
  }, []);

  const updateSavedKeys = (keys: string[]) => {
    setSavedKeys(keys);
    localStorage.setItem('win_assist_keys', JSON.stringify(keys));
  };

  const handleGenerate = (keyToUse?: string) => {
    const finalKey = (keyToUse || productKey).trim();
    if (finalKey.length >= 20) {
      setProductKey(finalKey);
      setIsGenerated(true);
      onKeySubmit(finalKey);
    }
  };

  const handleDownloadScript = () => {
    const finalKey = productKey.trim();
    if (finalKey.length < 20) return;

    const batchContent = `@echo off
:: WinAssist Auto Activation Script
:: Kiem tra quyen Administrator
>nul 2>&1 "%SYSTEMROOT%\\system32\\cacls.exe" "%SYSTEMROOT%\\system32\\config\\system"
if '%errorlevel%' NEQ '0' (
    echo Dang yeu cau quyen quan tri (Admin)...
    goto UACPrompt
) else ( goto gotAdmin )

:UACPrompt
    echo Set UAC = CreateObject^("Shell.Application"^) > "%temp%\\getadmin.vbs"
    echo UAC.ShellExecute "%~s0", "", "", "runas", 1 >> "%temp%\\getadmin.vbs"
    "%temp%\\getadmin.vbs"
    exit /B

:gotAdmin
    if exist "%temp%\\getadmin.vbs" ( del "%temp%\\getadmin.vbs" )
    pushd "%CD%"
    CD /D "%~dp0"

cls
echo ============================================
echo      WINASSIST AUTO ACTIVATOR
echo ============================================
echo.
echo Dang thiet lap Key: ${finalKey}
slmgr.vbs /ipk ${finalKey}
echo.
echo Dang gui yeu cau kich hoat toi Microsoft...
slmgr.vbs /ato
echo.
echo Kiem tra thoi han ban quyen...
slmgr.vbs /xpr
echo.
echo ============================================
echo Hoan tat! Neu co loi, hay dung AI Troubleshooting.
echo ============================================
pause`;

    const blob = new Blob([batchContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Activate_Windows_${finalKey.substring(0, 5)}.bat`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleTroubleshoot = async () => {
    if (!errorCode.trim()) return;
    setIsAiLoading(true);
    setAiSuggestion(null);
    
    const prompt = `Hãy giải thích mã lỗi kích hoạt Windows "${errorCode}" và cung cấp tối đa 3-4 bước khắc phục cụ thể, kỹ thuật nhưng dễ hiểu bằng tiếng Việt. Định dạng câu trả lời gọn gàng.`;
    const response = await getGeminiResponse(prompt);
    
    setAiSuggestion(response || "Không thể lấy thông tin hỗ trợ lúc này.");
    setIsAiLoading(false);
  };

  const saveToCollection = () => {
    const key = productKey.trim();
    if (key.length >= 20 && !savedKeys.includes(key)) {
      updateSavedKeys([key, ...savedKeys]);
    }
  };

  const removeFromCollection = (keyToRemove: string) => {
    updateSavedKeys(savedKeys.filter(k => k !== keyToRemove));
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const steps = [
    {
      title: "Cài đặt Product Key",
      cmd: `slmgr.vbs /ipk ${productKey}`,
      desc: "Thiết lập mã sản phẩm vào trình quản lý bản quyền hệ thống."
    },
    {
      title: "Kích hoạt Online",
      cmd: "slmgr.vbs /ato",
      desc: "Yêu cầu Windows kết nối tới máy chủ Microsoft để kích hoạt."
    }
  ];

  return (
    <div className="space-y-8">
      {/* Key Collection Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2 text-blue-300 px-1">
          <Save size={20} />
          Bộ sưu tập Key của bạn
        </h3>
        
        <div className="grid gap-3">
          {savedKeys.length === 0 ? (
            <div className="glass-effect p-8 rounded-2xl border-dashed border-white/10 text-center text-gray-500">
              Chưa có Key nào được lưu.
            </div>
          ) : (
            savedKeys.map((key, idx) => (
              <div 
                key={idx} 
                className="glass-effect p-4 rounded-xl border-white/5 bg-white/5 flex items-center justify-between group hover:border-blue-500/30 transition-all"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/10 flex items-center justify-center text-blue-400 font-bold text-xs">
                    {idx + 1}
                  </div>
                  <span className="font-mono text-sm text-gray-300 truncate">{key}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleGenerate(key)}
                    className="p-2 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white rounded-lg transition-all"
                    title="Dùng ngay"
                  >
                    <Zap size={16} />
                  </button>
                  <button
                    onClick={() => removeFromCollection(key)}
                    className="p-2 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    title="Xóa khỏi bộ sưu tập"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Input Section */}
      <div className="glass-effect p-6 rounded-2xl blue-glow relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Terminal size={120} />
        </div>
        
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-blue-400 relative z-10">
          <Plus size={24} />
          Nhập Key Mới
        </h2>
        
        <div className="space-y-4 relative z-10">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Windows 10/11 Pro Product Key</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="XXXXX-XXXXX-XXXXX-XXXXX-XXXXX"
                value={productKey}
                onChange={(e) => setProductKey(e.target.value.toUpperCase())}
                className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-lg font-mono tracking-wider focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all placeholder:opacity-30"
              />
              
              <div className="relative">
                <button
                  onClick={saveToCollection}
                  onMouseEnter={() => setShowSaveTooltip(true)}
                  onMouseLeave={() => setShowSaveTooltip(false)}
                  disabled={productKey.length < 20 || savedKeys.includes(productKey)}
                  className={`px-4 h-full flex items-center justify-center rounded-lg transition-all border shadow-lg ${
                    productKey.length >= 20 && !savedKeys.includes(productKey)
                    ? 'bg-blue-600/20 border-blue-500/50 text-blue-400 hover:bg-blue-600 hover:text-white hover:shadow-blue-500/20'
                    : 'bg-white/5 border-white/10 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  <BookmarkPlus size={20} />
                </button>
                
                {showSaveTooltip && (
                  <div className="absolute bottom-full right-0 mb-3 w-56 p-3 bg-[#1a1a1a] border border-blue-500/30 rounded-xl shadow-2xl z-20 animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex gap-2 items-start">
                      <div className="p-1 rounded bg-blue-500/20 text-blue-400 mt-0.5">
                        <Info size={12} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-1">Lưu trữ Key</p>
                        <p className="text-[10px] text-gray-400 leading-relaxed italic">
                          Nhấn để lưu mã này vào bộ sưu tập cá nhân. Bạn có thể sử dụng lại bất cứ lúc nào mà không cần nhập lại.
                        </p>
                      </div>
                    </div>
                    <div className="absolute top-full right-5 border-8 border-transparent border-t-[#1a1a1a]"></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleGenerate()}
              disabled={productKey.length < 20}
              className={`py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                productKey.length >= 20 
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40' 
                : 'bg-gray-800 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Terminal size={20} /> Tạo lệnh copy
            </button>
            <button
              onClick={handleDownloadScript}
              disabled={productKey.length < 20}
              className={`py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                productKey.length >= 20 
                ? 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-900/40' 
                : 'bg-gray-800 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Download size={20} /> Kích hoạt 1-Click (.bat)
            </button>
          </div>
          <p className="text-[10px] text-gray-500 text-center italic">
            Lưu ý: Nút "1-Click" sẽ tải về một file .bat. Chạy file này với quyền Admin để tự động kích hoạt.
          </p>
        </div>
      </div>

      {/* AI Troubleshooting Section */}
      <div className="glass-effect p-6 rounded-2xl border-purple-500/20 bg-purple-500/5">
        <h3 className="text-lg font-bold flex items-center gap-2 text-purple-400 mb-4">
          <Wrench size={20} />
          Gặp lỗi khi kích hoạt?
        </h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Mã lỗi (VD: 0x80070005)"
            value={errorCode}
            onChange={(e) => setErrorCode(e.target.value)}
            className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all"
          />
          <button
            onClick={handleTroubleshoot}
            disabled={!errorCode.trim() || isAiLoading}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg flex items-center gap-2 transition-all disabled:opacity-50"
          >
            {isAiLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            Hỏi AI
          </button>
        </div>

        {aiSuggestion && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="p-4 bg-purple-900/20 border border-purple-500/30 rounded-xl text-sm text-purple-100 whitespace-pre-wrap leading-relaxed">
              <div className="flex items-center gap-2 mb-2 text-purple-300 font-bold uppercase tracking-tighter text-xs">
                <Sparkles size={14} />
                Gợi ý khắc phục từ AI:
              </div>
              {aiSuggestion}
            </div>
          </div>
        )}
      </div>

      {/* Generated Commands Section */}
      {isGenerated && (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-6">
          <div className="bg-amber-900/20 border border-amber-500/30 p-5 rounded-2xl flex gap-4 text-amber-200 shadow-xl">
            <ShieldAlert className="flex-shrink-0 mt-1" size={24} />
            <div className="space-y-1">
              <p className="font-bold">Quyền Quản trị viên (Administrator)</p>
              <p className="text-sm opacity-80">
                Bạn <strong>bắt buộc</strong> phải mở Command Prompt (CMD) hoặc PowerShell bằng quyền <strong>Run as Administrator</strong>.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {steps.map((step, idx) => (
              <div key={idx} className="glass-effect p-6 rounded-2xl border-l-4 border-blue-500 group transition-all hover:bg-white/[0.05]">
                <div className="flex justify-between items-start mb-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Bước {idx + 1}</span>
                    <h3 className="font-bold text-lg text-white">{step.title}</h3>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(step.cmd, idx)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      copied === idx ? 'bg-green-500 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    {copied === idx ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                    {copied === idx ? 'ĐÃ CHÉP' : 'SAO CHÉP'}
                  </button>
                </div>
                <div className="bg-black/80 font-mono text-sm p-4 rounded-xl border border-white/5 text-blue-100 mb-3 overflow-x-auto selection:bg-blue-500/40">
                  {step.cmd}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="glass-effect p-6 rounded-2xl border-l-4 border-green-500 bg-green-500/5">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-green-400">Kiểm tra kết quả</h3>
                  <p className="text-xs text-gray-500">Xác nhận Windows đã được kích hoạt vĩnh viễn.</p>
                </div>
              </div>
              <button 
                onClick={() => copyToClipboard('slmgr.vbs /xpr', 99)} 
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  copied === 99 ? 'bg-green-500 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {copied === 99 ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                {copied === 99 ? 'ĐÃ CHÉP' : 'SAO CHÉP'}
              </button>
            </div>
            <div className="bg-black/60 font-mono text-sm p-4 rounded-xl border border-white/5 text-gray-300 flex justify-between items-center group">
              <span className="text-green-100/70">slmgr.vbs /xpr</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
