
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Image as ImageIcon, X } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';

export const SupportChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Chào bạn! Tôi là trợ lý Windows. Bạn có thể đặt câu hỏi hoặc gửi ảnh chụp màn hình lỗi để tôi giúp bạn chẩn đoán nhé!' }
  ]);
  const [input, setInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isLoading) return;

    const userMessage = input.trim();
    const currentImage = selectedImage;
    
    setInput('');
    setSelectedImage(null);
    setMessages(prev => [...prev, { role: 'user', text: userMessage, image: currentImage || undefined }]);
    setIsLoading(true);

    const response = await getGeminiResponse(userMessage || "Hãy phân tích hình ảnh lỗi này giúp tôi.", messages, currentImage || undefined);
    
    setMessages(prev => [...prev, { role: 'model', text: response || 'Lỗi kết nối.' }]);
    setIsLoading(false);
  };

  return (
    <div className="glass-effect rounded-2xl flex flex-col h-[600px] border border-white/10 overflow-hidden shadow-2xl">
      <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
          <Bot size={18} className="text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-sm">Windows Support Assistant</h3>
          <span className="text-[10px] text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
            AI Multimodal Ready
          </span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-black/20">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] space-y-2 flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`p-3 rounded-2xl text-sm ${
                msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/5'
              }`}>
                {msg.text}
              </div>
              {msg.image && (
                <div className="relative group">
                  <img src={msg.image} alt="User attachment" className="max-w-[200px] rounded-lg border border-white/10 shadow-lg" />
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none border border-white/5">
              <Loader2 className="animate-spin text-blue-400" size={18} />
            </div>
          </div>
        )}
      </div>

      {/* Image Preview Area */}
      {selectedImage && (
        <div className="px-4 py-2 bg-blue-500/5 border-t border-white/5 flex items-center gap-3">
          <div className="relative">
            <img src={selectedImage} alt="Preview" className="w-16 h-16 object-cover rounded-lg border border-blue-500/30" />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-lg"
            >
              <X size={12} />
            </button>
          </div>
          <p className="text-[10px] text-blue-400 font-medium">Ảnh đã sẵn sàng để phân tích...</p>
        </div>
      )}

      <div className="p-4 bg-black/40 border-t border-white/10">
        <div className="flex gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all shrink-0"
            title="Thêm hình ảnh lỗi"
          >
            <ImageIcon size={20} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            accept="image/*" 
            className="hidden" 
          />
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={selectedImage ? "Mô tả thêm về ảnh này..." : "Nhập mã lỗi hoặc câu hỏi..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-4 pr-12 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              onClick={handleSend}
              disabled={(!input.trim() && !selectedImage) || isLoading}
              className="absolute right-1 top-1 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
