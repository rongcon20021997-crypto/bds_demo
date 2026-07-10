import { Bell, ChevronRight, FileText, AlertTriangle, PlayCircle, BookOpen, Clock, CheckCircle2, Users, FileBarChart, Search } from 'lucide-react';
import { Screen, Proposal } from '../types';
import { currentUser, mockProposals } from '../data/mockData';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function HomeScreen({ onNavigate }: Props) {
  const recentProposals = mockProposals.slice(0, 3);
  const pendingCount = mockProposals.filter((p) => p.status === 'Chờ duyệt').length;
  const approvedCount = mockProposals.filter((p) => p.status === 'Đã duyệt').length;

  const quickActions = [
    { id: 'proposals', label: 'Đề xuất\n& Công việc', Icon: FileText, color: 'bg-blue-50', iconColor: 'text-blue-600', screen: 'proposals' as Screen },
    { id: 'violations', label: 'Phiếu\nvi phạm', Icon: AlertTriangle, color: 'bg-amber-50', iconColor: 'text-amber-600', screen: 'violations' as Screen },
    { id: 'training', label: 'Đào tạo', Icon: PlayCircle, color: 'bg-emerald-50', iconColor: 'text-emerald-600', screen: 'training' as Screen },
    { id: 'rules', label: 'Nội quy\n& Quy định', Icon: BookOpen, color: 'bg-purple-50', iconColor: 'text-purple-600', screen: 'rules' as Screen },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Hero header */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 px-5 pt-3 pb-6 rounded-b-[28px] shadow-lg shadow-red-200/50">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-sm border border-white/30">
              {currentUser.avatar}
            </div>
            <div>
              <p className="text-white/80 text-xs">Xin chào,</p>
              <p className="text-white font-semibold text-sm">{currentUser.name}</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('notifications')}
            className="relative w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform border border-white/20"
          >
            <Bell size={20} className="text-white" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-amber-400 rounded-full border border-red-600" />
          </button>
        </div>

        {/* Search bar */}
        <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-xl px-3.5 py-2.5 border border-white/20">
          <Search size={16} className="text-white/70" />
          <input
            placeholder="Tìm kiếm đề xuất, nội quy, tài liệu..."
            className="bg-transparent text-white placeholder:text-white/60 text-sm outline-none flex-1"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-5 -mt-3">
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 p-4">
          <div className="grid grid-cols-4 gap-2">
            {quickActions.map(({ id, label, Icon, color, iconColor, screen }) => (
              <button
                key={id}
                onClick={() => onNavigate(screen)}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
              >
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
                  <Icon size={22} className={iconColor} />
                </div>
                <span className="text-[10px] text-gray-600 text-center font-medium leading-tight whitespace-pre-line">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 mt-4">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-white rounded-2xl p-3.5 shadow-sm shadow-gray-200/50">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center mb-2">
              <FileText size={18} className="text-blue-600" />
            </div>
            <p className="text-xl font-bold text-gray-900">{mockProposals.length}</p>
            <p className="text-[10px] text-gray-500">Tổng đề xuất</p>
          </div>
          <div className="bg-white rounded-2xl p-3.5 shadow-sm shadow-gray-200/50">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center mb-2">
              <Clock size={18} className="text-amber-600" />
            </div>
            <p className="text-xl font-bold text-gray-900">{pendingCount}</p>
            <p className="text-[10px] text-gray-500">Chờ duyệt</p>
          </div>
          <div className="bg-white rounded-2xl p-3.5 shadow-sm shadow-gray-200/50">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center mb-2">
              <CheckCircle2 size={18} className="text-emerald-600" />
            </div>
            <p className="text-xl font-bold text-gray-900">{approvedCount}</p>
            <p className="text-[10px] text-gray-500">Đã duyệt</p>
          </div>
        </div>
      </div>

      {/* Recent proposals */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-900">Đề xuất gần đây</h2>
          <button
            onClick={() => onNavigate('proposals')}
            className="flex items-center gap-0.5 text-xs text-red-600 font-medium"
          >
            Xem tất cả <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-2.5">
          {recentProposals.map((p) => (
            <ProposalCard key={p.id} proposal={p} onClick={() => onNavigate('proposal-detail')} />
          ))}
        </div>
      </div>

      {/* Activity summary */}
      <div className="px-5 mt-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-3">Hoạt động tuần này</h2>
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
              <FileBarChart size={20} className="text-red-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">Báo cáo tuần</p>
              <p className="text-xs text-gray-500">Cập nhật lúc 17:30 hôm nay</p>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                <CheckCircle2 size={16} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">12</p>
                <p className="text-[10px] text-gray-500">Đã hoàn thành</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <Users size={16} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">8</p>
                <p className="text-[10px] text-gray-500">Đang xử lý</p>
              </div>
            </div>
          </div>
        </div>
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
      className="w-full bg-white rounded-2xl p-3.5 shadow-sm shadow-gray-200/50 active:scale-[0.98] transition-transform text-left"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${priorityStyles[proposal.priority]}`}>
              {proposal.priority}
            </span>
            <span className="text-[10px] text-gray-400">{proposal.date}</span>
          </div>
          <h3 className="text-sm font-semibold text-gray-900 truncate">{proposal.title}</h3>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{proposal.type}</p>
        </div>
        <span className={`text-[10px] px-2 py-1 rounded-full font-medium whitespace-nowrap ${statusStyles[proposal.status]}`}>
          {proposal.status}
        </span>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
        <span className="text-[11px] text-gray-400">Chi nhánh: {proposal.branch}</span>
        {proposal.amount && <span className="text-[11px] font-semibold text-gray-700">{proposal.amount}</span>}
      </div>
    </button>
  );
}
