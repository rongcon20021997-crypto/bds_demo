import { useState } from 'react';
import { ArrowLeft, Paperclip, Check } from 'lucide-react';
import { Screen } from '../types';

interface Props {
  onBack: () => void;
  onNavigate: (screen: Screen) => void;
}

const proposalTypes = [
  'Mua sắm / Vật tư',
  'Sửa chữa / Bảo trì',
  'Sự kiện / Hoạt động',
  'Nhân sự / Tuyển dụng',
  'Khác',
];

const branches = ['Long Thành', 'Biên Hòa', 'TP.HCM', 'Toàn công ty'];
const priorities = ['Thấp', 'Trung bình', 'Gấp'];

export default function ProposalCreateScreen({ onBack, onNavigate }: Props) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState(proposalTypes[0]);
  const [branch, setBranch] = useState(branches[0]);
  const [priority, setPriority] = useState('Trung bình');
  const [amount, setAmount] = useState('');
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      onNavigate('proposals');
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8">
        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4 animate-bounce">
          <Check size={40} className="text-emerald-600" strokeWidth={2.5} />
        </div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Gửi đề xuất thành công!</h2>
        <p className="text-sm text-gray-500 text-center">Đề xuất của bạn đang chờ phê duyệt</p>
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
            <h1 className="text-lg font-semibold text-gray-900">Tạo đề xuất</h1>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!title || !content}
            className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-sm font-medium disabled:opacity-40 active:scale-95 transition-transform"
          >
            Gửi
          </button>
        </div>
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Title */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Tiêu đề đề xuất *</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Nhập tiêu đề..."
            className="w-full text-sm text-gray-900 placeholder:text-gray-300 outline-none"
          />
        </div>

        {/* Type */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-2 block">Loại đề xuất</label>
          <div className="flex flex-wrap gap-2">
            {proposalTypes.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  type === t ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-gray-50 text-gray-500 border border-transparent'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Branch & Priority */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
            <label className="text-xs font-medium text-gray-500 mb-2 block">Chi nhánh</label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full text-sm text-gray-900 outline-none bg-transparent"
            >
              {branches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
            <label className="text-xs font-medium text-gray-500 mb-2 block">Mức độ ưu tiên</label>
            <div className="flex gap-1.5">
              {priorities.map((p) => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                    priority === p
                      ? p === 'Gấp'
                        ? 'bg-red-50 text-red-600'
                        : p === 'Trung bình'
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-blue-50 text-blue-600'
                      : 'bg-gray-50 text-gray-400'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Amount */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Số tiền dự kiến (VNĐ)</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            type="text"
            inputMode="numeric"
            className="w-full text-sm text-gray-900 placeholder:text-gray-300 outline-none"
          />
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Nội dung đề xuất *</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Mô tả chi tiết đề xuất..."
            rows={5}
            className="w-full text-sm text-gray-900 placeholder:text-gray-300 outline-none resize-none"
          />
        </div>

        {/* Attachments */}
        <div className="bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50">
          <label className="text-xs font-medium text-gray-500 mb-2 block">Tài liệu đính kèm</label>
          <button className="w-full border-2 border-dashed border-gray-200 rounded-xl py-6 flex flex-col items-center gap-2 active:bg-gray-50 transition-colors">
            <Paperclip size={20} className="text-gray-300" />
            <span className="text-xs text-gray-400">Chạm để tải lên tài liệu</span>
          </button>
        </div>
      </div>
    </div>
  );
}
