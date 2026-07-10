import { ChevronRight, Settings, Bell, HelpCircle, LogOut, Award, FileText, AlertTriangle, PlayCircle, Clock, Shield, Moon, Globe } from 'lucide-react';
import { Screen } from '../types';
import { currentUser, mockProposals, mockCourses, mockViolations } from '../data/mockData';

interface Props {
  onNavigate: (screen: Screen) => void;
}

export default function ProfileScreen({ onNavigate }: Props) {
  const myProposals = mockProposals.filter((p) => p.submitter === currentUser.name).length;
  const completedCourses = mockCourses.filter((c) => c.completedVideos === c.totalVideos).length;
  const myViolations = mockViolations.filter((v) => v.employee === currentUser.name).length;

  const stats = [
    { label: 'Đề xuất', value: myProposals, Icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Khóa học', value: completedCourses, Icon: PlayCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Vi phạm', value: myViolations, Icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const menuItems = [
    { icon: Bell, label: 'Thông báo', color: 'text-red-600', bg: 'bg-red-50', action: () => onNavigate('notifications') },
    { icon: Award, label: 'Thành tựu & huy hiệu', color: 'text-amber-600', bg: 'bg-amber-50' },
    { icon: Clock, label: 'Lịch sử hoạt động', color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Shield, label: 'Bảo mật & quyền riêng tư', color: 'text-teal-600', bg: 'bg-teal-50' },
    { icon: Moon, label: 'Giao diện tối', color: 'text-purple-600', bg: 'bg-purple-50', toggle: true },
    { icon: Globe, label: 'Ngôn ngữ', color: 'text-gray-600', bg: 'bg-gray-100', value: 'Tiếng Việt' },
    { icon: HelpCircle, label: 'Trợ giúp & hỗ trợ', color: 'text-gray-600', bg: 'bg-gray-100' },
    { icon: Settings, label: 'Cài đặt', color: 'text-gray-600', bg: 'bg-gray-100' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <h1 className="text-lg font-semibold text-gray-900">Cá nhân</h1>
        </div>
      </header>

      {/* Profile header */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 px-5 pt-4 pb-8 rounded-b-[28px] shadow-lg shadow-red-200/50">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xl border-2 border-white/30">
            {currentUser.avatar}
          </div>
          <div className="flex-1">
            <h2 className="text-white font-bold text-lg">{currentUser.name}</h2>
            <p className="text-white/80 text-xs mt-0.5">{currentUser.role}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-white border border-white/20">
                {currentUser.department}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-white border border-white/20">
                {currentUser.branch}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 -mt-5">
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 p-4">
          <div className="grid grid-cols-3 divide-x divide-gray-50">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-1.5`}>
                  <s.Icon size={18} className={s.color} />
                </div>
                <p className="text-lg font-bold text-gray-900">{s.value}</p>
                <p className="text-[10px] text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 overflow-hidden">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={item.action}
              className="w-full flex items-center gap-3 p-3.5 border-b border-gray-50 last:border-0 active:bg-gray-50 transition-colors text-left"
            >
              <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                <item.icon size={18} className={item.color} />
              </div>
              <span className="text-sm text-gray-900 flex-1">{item.label}</span>
              {item.toggle ? (
                <div className="w-10 h-6 rounded-full bg-gray-200 p-0.5 flex items-center">
                  <div className="w-5 h-5 rounded-full bg-white shadow-sm" />
                </div>
              ) : (
                <>
                  {item.value && <span className="text-xs text-gray-400">{item.value}</span>}
                  <ChevronRight size={18} className="text-gray-300" />
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-5 pt-4">
        <button className="w-full bg-white rounded-2xl shadow-sm shadow-gray-200/50 p-4 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
          <LogOut size={18} className="text-red-600" />
          <span className="text-sm font-medium text-red-600">Đăng xuất</span>
        </button>
      </div>

      <p className="text-center text-[10px] text-gray-400 mt-4">Phiên bản 2.0.0 · Nội bộ BĐS</p>
    </div>
  );
}
