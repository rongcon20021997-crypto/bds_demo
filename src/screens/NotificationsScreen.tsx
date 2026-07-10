import { ArrowLeft, Bell, FileText, AlertTriangle, PlayCircle, Award } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const notifications = [
  {
    id: 'n1',
    type: 'proposal',
    title: 'Đề xuất đã được duyệt',
    message: 'Đề xuất "Sửa chữa điều hoà văn phòng" đã được phê duyệt',
    time: '5 phút trước',
    unread: true,
    Icon: FileText,
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'n2',
    type: 'violation',
    title: 'Phiếu vi phạm mới',
    message: 'Bạn có một phiếu vi phạm mới cần giải trình',
    time: '1 giờ trước',
    unread: true,
    Icon: AlertTriangle,
    color: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    id: 'n3',
    type: 'training',
    title: 'Bài học mới được mở khóa',
    message: 'Bài 4. Xử lý phản đối từ khách hàng đã sẵn sàng',
    time: '3 giờ trước',
    unread: true,
    Icon: PlayCircle,
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    id: 'n4',
    type: 'award',
    title: 'Chúc mừng! Bạn đã nhận được huy hiệu mới',
    message: 'Huy hiệu "Hoàn thành khóa hội nhập" đã được trao',
    time: '1 ngày trước',
    unread: false,
    Icon: Award,
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    id: 'n5',
    type: 'proposal',
    title: 'Nhắc nhở: Đề xuất chờ duyệt',
    message: 'Đề xuất "Mua sắm thêm giấy in" vẫn đang chờ phê duyệt',
    time: '2 ngày trước',
    unread: false,
    Icon: FileText,
    color: 'bg-gray-50',
    iconColor: 'text-gray-500',
  },
];

export default function NotificationsScreen({ onBack }: Props) {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="flex items-center px-4 h-14">
          <button onClick={onBack} className="-ml-2 p-2 -my-2 active:scale-90 transition-transform">
            <ArrowLeft size={22} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 ml-2">Thông báo</h1>
        </div>
      </header>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Bell size={40} className="text-gray-300 mb-3" />
          <p className="text-sm text-gray-400">Chưa có thông báo</p>
        </div>
      ) : (
        <div className="px-4 pt-4 space-y-2.5">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`bg-white rounded-2xl p-4 shadow-sm shadow-gray-200/50 flex gap-3 ${
                n.unread ? 'ring-1 ring-red-100' : ''
              }`}
            >
              <div className={`w-10 h-10 rounded-xl ${n.color} flex items-center justify-center flex-shrink-0`}>
                <n.Icon size={20} className={n.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-gray-900">{n.title}</h3>
                  {n.unread && <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />}
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{n.message}</p>
                <p className="text-[10px] text-gray-400 mt-1.5">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
