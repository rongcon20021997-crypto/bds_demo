import { ArrowLeft, AlertTriangle, User, Calendar, FileText, Shield } from 'lucide-react';
import { Violation } from '../types';
import { mockViolations } from '../data/mockData';

interface Props {
  onBack: () => void;
}

export default function ViolationDetailScreen({ onBack }: Props) {
  const violation: Violation = mockViolations[0];

  const statusStyles: Record<string, { bg: string; text: string; dot: string }> = {
    'Chờ xử lý': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    'Đang xem xét': { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
    'Đã xử lý': { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  };
  const s = statusStyles[violation.status];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <button onClick={onBack} className="-ml-2 p-2 -my-2 active:scale-90 transition-transform">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 ml-2">Chi tiết vi phạm</h1>
        </div>
      </header>

      {/* Status banner */}
      <div className={`px-5 py-3 ${s.bg} flex items-center gap-2`}>
        <div className={`w-2 h-2 rounded-full ${s.dot} animate-pulse`} />
        <span className={`text-sm font-medium ${s.text}`}>{violation.status}</span>
        <span className="text-xs text-gray-400 ml-auto">#{violation.id.padStart(4, '0')}</span>
      </div>

      {/* Employee info */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50 flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
            <AlertTriangle size={26} className="text-red-600" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900">{violation.employee}</h2>
            <p className="text-xs text-gray-500">{violation.department}</p>
          </div>
        </div>
      </div>

      {/* Info rows */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50 space-y-3">
          <InfoRow icon={<FileText size={16} className="text-gray-400" />} label="Loại vi phạm" value={violation.violationType} />
          <div className="h-px bg-gray-50" />
          <InfoRow icon={<Calendar size={16} className="text-gray-400" />} label="Ngày vi phạm" value={violation.date} />
          <div className="h-px bg-gray-50" />
          <InfoRow icon={<User size={16} className="text-gray-400" />} label="Người lập phiếu" value={violation.issuedBy} />
          {violation.penalty && (
            <>
              <div className="h-px bg-gray-50" />
              <InfoRow icon={<Shield size={16} className="text-gray-400" />} label="Hình thức xử lý" value={violation.penalty} highlight />
            </>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Mô tả chi tiết</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{violation.description}</p>
        </div>
      </div>

      {/* Action buttons */}
      {violation.status !== 'Đã xử lý' && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 px-4 py-3 flex gap-3 z-50">
          <button className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium active:scale-95 transition-transform">
            Yêu cầu giải trình
          </button>
          <button className="flex-1 py-3 rounded-xl bg-red-600 text-white text-sm font-medium active:scale-95 transition-transform">
            Xử lý vi phạm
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
