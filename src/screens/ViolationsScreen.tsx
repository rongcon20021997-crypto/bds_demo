import { useState } from 'react';
import { Plus, AlertTriangle, Search, Filter } from 'lucide-react';
import { Screen, Violation } from '../types';
import { mockViolations } from '../data/mockData';

interface Props {
  onNavigate: (screen: Screen) => void;
}

const filters = ['Tất cả', 'Chờ xử lý', 'Đang xem xét', 'Đã xử lý'];

export default function ViolationsScreen({ onNavigate }: Props) {
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [search, setSearch] = useState('');

  const filtered = mockViolations.filter((v) => {
    const matchFilter = activeFilter === 'Tất cả' || v.status === activeFilter;
    const matchSearch = v.employee.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between px-4 h-14">
          <h1 className="text-lg font-semibold text-gray-900">Phiếu vi phạm</h1>
          <button
            onClick={() => onNavigate('violation-create')}
            className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center active:scale-90 transition-transform"
          >
            <Plus size={20} className="text-white" />
          </button>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3.5 py-2.5">
          <Search size={16} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm theo tên nhân viên..."
            className="bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none flex-1"
          />
          <Filter size={16} className="text-gray-400" />
        </div>
      </div>

      {/* Filter tabs */}
      <div className="px-4 pt-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeFilter === f ? 'bg-red-600 text-white' : 'bg-white text-gray-500 border border-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 pt-4">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-white rounded-xl p-3 shadow-sm shadow-gray-200/50 text-center">
            <p className="text-lg font-bold text-gray-900">{mockViolations.length}</p>
            <p className="text-[10px] text-gray-500">Tổng</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm shadow-gray-200/50 text-center">
            <p className="text-lg font-bold text-amber-600">
              {mockViolations.filter((v) => v.status === 'Chờ xử lý').length}
            </p>
            <p className="text-[10px] text-gray-500">Chờ xử lý</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm shadow-gray-200/50 text-center">
            <p className="text-lg font-bold text-emerald-600">
              {mockViolations.filter((v) => v.status === 'Đã xử lý').length}
            </p>
            <p className="text-[10px] text-gray-500">Đã xử lý</p>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="px-4 pt-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <AlertTriangle size={40} className="text-gray-300 mb-3" />
            <p className="text-sm text-gray-400">Không có phiếu vi phạm nào</p>
          </div>
        ) : (
          filtered.map((v) => <ViolationCard key={v.id} violation={v} onClick={() => onNavigate('violation-detail')} />)
        )}
      </div>
    </div>
  );
}

function ViolationCard({ violation, onClick }: { violation: Violation; onClick: () => void }) {
  const statusStyles: Record<string, string> = {
    'Chờ xử lý': 'bg-amber-50 text-amber-700',
    'Đang xem xét': 'bg-blue-50 text-blue-700',
    'Đã xử lý': 'bg-emerald-50 text-emerald-700',
  };

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50 active:scale-[0.98] transition-transform text-left"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
            <AlertTriangle size={18} className="text-red-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">{violation.employee}</h3>
            <p className="text-[11px] text-gray-500">{violation.department}</p>
          </div>
        </div>
        <span className={`text-[10px] px-2 py-1 rounded-full font-medium whitespace-nowrap ${statusStyles[violation.status]}`}>
          {violation.status}
        </span>
      </div>
      <div className="flex items-center gap-2 mt-2 mb-2">
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
          {violation.violationType}
        </span>
        <span className="text-[11px] text-gray-400">{violation.date}</span>
      </div>
      <p className="text-xs text-gray-500 line-clamp-2">{violation.description}</p>
    </button>
  );
}
