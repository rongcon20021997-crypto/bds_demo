import { Home, FileText, PlayCircle, BookOpen, User } from 'lucide-react';
import { Screen } from '../types';

interface Props {
  active: Screen;
  onNavigate: (screen: Screen) => void;
}

const tabs = [
  { id: 'home' as Screen, label: 'Trang chủ', Icon: Home },
  { id: 'proposals' as Screen, label: 'Đề xuất', Icon: FileText },
  { id: 'training' as Screen, label: 'Training', Icon: PlayCircle },
  { id: 'rules' as Screen, label: 'Nội quy', Icon: BookOpen },
  { id: 'profile' as Screen, label: 'Cá nhân', Icon: User },
];

export default function BottomNav({ active, onNavigate }: Props) {
  const activeTab = ['home', 'proposals', 'training', 'rules', 'profile'].includes(active)
    ? active
    : active.startsWith('proposal')
    ? 'proposals'
    : active.startsWith('training')
    ? 'training'
    : active === 'violations' || active === 'violation-create' || active === 'violation-detail'
    ? 'home'
    : active;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 z-50 safe-area-bottom">
      <div className="flex">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="flex-1 flex flex-col items-center gap-1 py-2.5 transition-colors"
            >
              <Icon
                size={22}
                className={isActive ? 'text-red-600' : 'text-gray-400'}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
              <span
                className={`text-[10px] font-medium leading-none ${
                  isActive ? 'text-red-600' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
      <div className="h-safe-area-inset-bottom bg-white" />
    </nav>
  );
}
