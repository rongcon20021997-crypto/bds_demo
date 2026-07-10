import { useState } from 'react';
import { ArrowLeft, Check, User } from 'lucide-react';
import { Screen } from '../types';

interface Props {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const violationTypes = ['Đi trễ', 'Vắng mặt không phép', 'Sử dụng điện thoại', 'Vi phạm trang phục', 'Vi phạm bảo mật', 'Khác'];
const departments = ['Phòng Kinh Doanh', 'Phòng Hành Chính', 'Phòng Kế Toán', 'Phòng Marketing'];

export default function ViolationCreateScreen({ onBack, onNavigate }: Props) {
  const [employee, setEmployee] = useState('');
  const [department, setDepartment] = useState(departments[0]);
  const [violationType, setViolationType] = useState(violationTypes[0]);
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => onNavigate('violations'), 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8">
        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4 animate-bounce">
          <Check size={40} className="text-emerald-600" strokeWidth={2.5} />
        </div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Tạo phiếu thành công!</h2>
        <p className="text-sm text-gray-500 text-center">Phiếu vi phạm đã được gửi đến HR</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="-ml-2 p-2 -my-2 active:scale-90 transition-transform">
              <ArrowLeft size={22} className="text-gray-700" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Tạo phiếu vi phạm</h1>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!employee || !description}
            className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-sm font-medium disabled:opacity-40 active:scale-95 transition-transform"
          >
            Gửi
          </button>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Employee name */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Tên nhân viên *</label>
          <div className="flex items-center gap-2">
            <User size={16} className="text-gray-400" />
            <input
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
              placeholder="Nhập tên nhân viên..."
              className="w-full text-sm text-gray-900 placeholder:text-gray-300 outline-none"
            />
          </div>
        </div>

        {/* Department */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-2 block">Phòng ban</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full text-sm text-gray-900 outline-none bg-transparent"
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Violation type */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-2 block">Loại vi phạm</label>
          <div className="flex flex-wrap gap-2">
            {violationTypes.map((t) => (
              <button
                key={t}
                onClick={() => setViolationType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  violationType === t
                    ? 'bg-red-50 text-red-600 border border-red-200'
                    : 'bg-gray-50 text-gray-500 border border-transparent'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Mô tả chi tiết *</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Mô tả chi tiết vi phạm..."
            rows={5}
            className="w-full text-sm text-gray-900 placeholder:text-gray-300 outline-none resize-none"
          />
        </div>
      </div>
    </div>
  );
}
