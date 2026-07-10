import { useState } from 'react';
import { Plus, FileText, Search, Filter } from 'lucide-react';
import { Screen, Proposal } from '../types';
import { mockProposals } from '../data/mockData';

interface Props {
  onNavigate: (screen: Screen) => void;
}

const filters = ['Tất cả', 'Chờ duyệt', 'Đã duyệt', 'Từ chối'];

export default function ProposalsScreen({ onNavigate }: Props) {
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [search, setSearch] = useState('');

  const filtered = mockProposals.filter((p) => {
    const matchFilter = activeFilter === 'Tất cả' || p.status === activeFilter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between px-4 h-14">
          <h1 className="text-lg font-semibold text-gray-900">Đề xuất & Phiếu công việc</h1>
          <button
            onClick={() => onNavigate('proposal-create')}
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
            placeholder="Tìm kiếm đề xuất..."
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
                activeFilter === f
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-500 border border-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="px-4 pt-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FileText size={40} className="text-gray-300 mb-3" />
            <p className="text-sm text-gray-400">Không có đề xuất nào</p>
          </div>
        ) : (
          filtered.map((p) => <ProposalCard key={p.id} proposal={p} onClick={() => onNavigate('proposal-detail')} />)
        )}
      </div>
    </div>
  );
}

function ProposalCard({ proposal, onClick }: { proposal: Proposal; onClick: () => void }) {
  const statusStyles: Record<string, string> = {
    'Chờ duyệt': 'bg-amber-50 text-amber-700',
    'Đã duyệt': 'bg-emerald-50 text-emerald-700',
    'Từ chối': 'bg-red-50 text-red-700',
  };
  const priorityStyles: Record<string, string> = {
    'Gấp': 'bg-red-50 text-red-600',
    'Trung bình': 'bg-gray-100 text-gray-600',
    'Thấp': 'bg-blue-50 text-blue-600',
  };

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50 active:scale-[0.98] transition-transform text-left"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${priorityStyles[proposal.priority]}`}>
              {proposal.priority}
            </span>
            <span className="text-[10px] text-gray-400">{proposal.date}</span>
          </div>
          <h3 className="text-sm font-semibold text-gray-900 leading-snug">{proposal.title}</h3>
        </div>
        <span className={`text-[10px] px-2 py-1 rounded-full font-medium whitespace-nowrap ${statusStyles[proposal.status]}`}>
          {proposal.status}
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-2 line-clamp-2">{proposal.content}</p>
      <div className="flex items-center justify-between pt-2.5 border-t border-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500">
            {proposal.submitter.charAt(0)}
          </div>
          <span className="text-[11px] text-gray-500">{proposal.submitter}</span>
        </div>
        {proposal.amount && <span className="text-xs font-semibold text-gray-700">{proposal.amount}</span>}
      </div>
    </button>
  );
}
