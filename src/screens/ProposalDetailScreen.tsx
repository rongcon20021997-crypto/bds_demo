import { ArrowLeft, Paperclip, MessageCircle, Check, X, Clock, User } from 'lucide-react';
import { Proposal } from '../types';
import { mockProposals } from '../data/mockData';

interface Props {
  onBack: () => void;
}

export default function ProposalDetailScreen({ onBack }: Props) {
  const proposal: Proposal = mockProposals[0];

  const statusStyles: Record<string, { bg: string; text: string; dot: string }> = {
    'Chờ duyệt': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    'Đã duyệt': { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    'Từ chối': { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  };
  const s = statusStyles[proposal.status];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <button onClick={onBack} className="-ml-2 p-2 -my-2 active:scale-90 transition-transform">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 ml-2">Chi tiết đề xuất</h1>
        </div>
      </header>

      {/* Status banner */}
      <div className={`px-5 py-3 ${s.bg} flex items-center gap-2`}>
        <div className={`w-2 h-2 rounded-full ${s.dot} animate-pulse`} />
        <span className={`text-sm font-medium ${s.text}`}>{proposal.status}</span>
        <span className="text-xs text-gray-400 ml-auto">#{proposal.id.padStart(4, '0')}</span>
      </div>

      {/* Title block */}
      <div className="px-5 pt-4">
        <h2 className="text-base font-bold text-gray-900 leading-snug">{proposal.title}</h2>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
            {proposal.type}
          </span>
          <span className="text-[11px] text-gray-400">{proposal.date}</span>
        </div>
      </div>

      {/* Info grid */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50 space-y-3">
          <InfoRow icon={<User size={16} className="text-gray-400" />} label="Người đề xuất" value={proposal.submitter} />
          <div className="h-px bg-gray-50" />
          <InfoRow icon={<User size={16} className="text-gray-400" />} label="Người duyệt" value={proposal.approver} />
          <div className="h-px bg-gray-50" />
          <InfoRow icon={<Clock size={16} className="text-gray-400" />} label="Chi nhánh" value={proposal.branch} />
          {proposal.amount && (
            <>
              <div className="h-px bg-gray-50" />
              <InfoRow icon={<Check size={16} className="text-gray-400" />} label="Số tiền" value={proposal.amount} highlight />
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Nội dung</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{proposal.content}</p>
        </div>
      </div>

      {/* Attachments */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900">Tài liệu đính kèm</h3>
            <span className="text-xs text-gray-400">{proposal.attachments} file</span>
          </div>
          <div className="space-y-2">
            {[1, 2].slice(0, proposal.attachments).map((i) => (
              <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                  <Paperclip size={16} className="text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-700">Tài liệu_{i}.pdf</p>
                  <p className="text-[10px] text-gray-400">1.2 MB</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comments */}
      <div className="px-5 pt-4">
        <div className="flex items-center gap-2 mb-3">
          <MessageCircle size={16} className="text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">Trao đổi ({proposal.comments.length})</h3>
        </div>
        <div className="space-y-3">
          {proposal.comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <div className={`w-8 h-8 rounded-full ${c.color} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                {c.initials}
              </div>
              <div className="flex-1 bg-white rounded-2xl p-3 shadow-sm shadow-gray-200/50">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-gray-900">{c.author}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">{c.role}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{c.content}</p>
                <span className="text-[10px] text-gray-400 mt-1 block">{c.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      {proposal.status === 'Chờ duyệt' && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 px-4 py-3 flex gap-3 z-50">
          <button className="flex-1 py-3 rounded-xl border border-red-200 text-red-600 text-sm font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <X size={18} />
            Từ chối
          </button>
          <button className="flex-1 py-3 rounded-xl bg-red-600 text-white text-sm font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <Check size={18} />
            Duyệt
          </button>
        </div>
      )}
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-xs text-gray-500 flex-1">{label}</span>
      <span className={`text-xs font-medium ${highlight ? 'text-red-600' : 'text-gray-900'}`}>{value}</span>
    </div>
  );
}
