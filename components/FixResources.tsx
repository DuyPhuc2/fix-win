
import React, { useState, useEffect } from 'react';
import { Plus, ExternalLink, Trash2, Bookmark, Link as LinkIcon } from 'lucide-react';
import { FixResource } from '../types';

export const FixResources: React.FC = () => {
  const [resources, setResources] = useState<FixResource[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newFix, setNewFix] = useState({ title: '', url: '', note: '' });

  useEffect(() => {
    const saved = localStorage.getItem('win_fix_resources');
    if (saved) setResources(JSON.parse(saved));
    else {
      // Dữ liệu mẫu ban đầu
      const initial = [
        { id: '1', title: 'Khắc phục lỗi Update Windows', url: 'https://support.microsoft.com', note: 'Trang chủ Microsoft Support' },
        { id: '2', title: 'Diễn đàn kỹ thuật VN-Zoom', url: 'https://vn-z.vn', note: 'Nơi sưu tầm nhiều tip hay' }
      ];
      setResources(initial);
      localStorage.setItem('win_fix_resources', JSON.stringify(initial));
    }
  }, []);

  const saveResources = (updated: FixResource[]) => {
    setResources(updated);
    localStorage.setItem('win_fix_resources', JSON.stringify(updated));
  };

  const handleAdd = () => {
    if (!newFix.title || !newFix.url) return;
    const item: FixResource = {
      id: Date.now().toString(),
      ...newFix
    };
    saveResources([item, ...resources]);
    setNewFix({ title: '', url: '', note: '' });
    setShowAdd(false);
  };

  const handleDelete = (id: string) => {
    saveResources(resources.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Bookmark className="text-blue-500" />
          Địa chỉ Sửa Lỗi Sưu Tầm
        </h2>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all text-sm font-bold"
        >
          <Plus size={18} /> Thêm địa chỉ mới
        </button>
      </div>

      {showAdd && (
        <div className="glass-effect p-6 rounded-2xl border-blue-500/30 animate-in slide-in-from-top-4 duration-300">
          <div className="grid gap-4">
            <input 
              placeholder="Tiêu đề (Ví dụ: Sửa lỗi màn hình xanh)"
              value={newFix.title}
              onChange={e => setNewFix({...newFix, title: e.target.value})}
              className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input 
              placeholder="Đường dẫn URL (https://...)"
              value={newFix.url}
              onChange={e => setNewFix({...newFix, url: e.target.value})}
              className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <textarea 
              placeholder="Ghi chú nhanh..."
              value={newFix.note}
              onChange={e => setNewFix({...newFix, note: e.target.value})}
              className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none h-20"
            />
            <div className="flex gap-2">
              <button onClick={handleAdd} className="flex-1 bg-blue-600 py-2 rounded-lg font-bold">Lưu lại</button>
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 bg-white/5 rounded-lg">Hủy</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {resources.map(res => (
          <div key={res.id} className="glass-effect p-5 rounded-2xl group border-white/5 hover:border-blue-500/30 transition-all flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-blue-100">{res.title}</h3>
                <button onClick={() => handleDelete(res.id)} className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                  <Trash2 size={16} />
                </button>
              </div>
              <p className="text-sm text-gray-400 mb-4 line-clamp-2 italic">{res.note || 'Không có ghi chú.'}</p>
            </div>
            <a 
              href={res.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium w-fit bg-blue-500/10 px-3 py-1.5 rounded-lg border border-blue-500/20"
            >
              <LinkIcon size={14} /> Truy cập ngay <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
