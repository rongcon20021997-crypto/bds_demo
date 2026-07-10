import { useState } from 'react';
import { Clock, Shirt, Monitor, Shield, FileText, ChevronRight, Search, BookOpen } from 'lucide-react';
import { Rule } from '../types';
import { mockRules } from '../data/mockData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Clock,
  Shirt,
  Monitor,
  Shield,
  FileText,
};

const iconColors: Record<string, { bg: string; text: string }> = {
  Clock: { bg: 'bg-blue-50', text: 'text-blue-600' },
  Shirt: { bg: 'bg-purple-50', text: 'text-purple-600' },
  Monitor: { bg: 'bg-teal-50', text: 'text-teal-600' },
  Shield: { bg: 'bg-red-50', text: 'text-red-600' },
  FileText: { bg: 'bg-amber-50', text: 'text-amber-600' },
};

const categories = ['Tất cả', 'Kỷ luật', 'Ngoại hình', 'Tài sản', 'Bảo mật', 'Quy trình'];

export default function RulesScreen() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(mockRules[0].id);

  const filtered = mockRules.filter((r) => {
    const matchCat = activeCategory === 'Tất cả' || r.category === activeCategory;
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <h1 className="text-lg font-semibold text-gray-900">Nội quy & Quy định</h1>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3.5 py-2.5">
          <Search size={16} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm nội quy..."
            className="bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none flex-1"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pt-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === c ? 'bg-red-600 text-white' : 'bg-white text-gray-500 border border-gray-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Rules list */}
      <div className="px-4 pt-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <BookOpen size={40} className="text-gray-300 mb-3" />
            <p className="text-sm text-gray-400">Không có nội quy nào</p>
          </div>
        ) : (
          filtered.map((rule) => {
            const Icon = iconMap[rule.icon] || FileText;
            const colors = iconColors[rule.icon] || { bg: 'bg-gray-50', text: 'text-gray-600' };
            const isExpanded = expandedId === rule.id;
            return (
              <div key={rule.id} className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 overflow-hidden">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : rule.id)}
                  className="w-full flex items-center gap-3 p-4 text-left active:bg-gray-50 transition-colors"
                >
                  <div className={`w-11 h-11 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={22} className={colors.text} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900">{rule.title}</h3>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {rule.category} · Cập nhật {rule.updatedAt}
                    </p>
                  </div>
                  <ChevronRight
                    size={18}
                    className={`text-gray-300 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                  />
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4 pt-0">
                    <div className="border-t border-gray-50 pt-3">
                      <pre className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap font-sans">
                        {rule.content}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
