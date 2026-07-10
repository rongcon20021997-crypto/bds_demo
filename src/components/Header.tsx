import { ArrowLeft } from 'lucide-react';

interface Props {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
}

export default function Header({ title, onBack, right }: Props) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-3 flex-1">
          {onBack && (
            <button onClick={onBack} className="-ml-2 p-2 -my-2 active:scale-90 transition-transform">
              <ArrowLeft size={22} className="text-gray-700" />
            </button>
          )}
          <h1 className="text-lg font-semibold text-gray-900 truncate">{title}</h1>
        </div>
        {right && <div className="flex items-center gap-2">{right}</div>}
      </div>
    </header>
  );
}
