import { Home, MessageCircle, Plus, Flame, User } from 'lucide-react';
import { COLORS } from '../data/demo';

interface BottomNavProps {
  page: string;
  navigate: (page: string) => void;
  t: any;
  isRTL: boolean;
}

export default function BottomNav({ page, navigate, t, isRTL }: BottomNavProps) {
  const items = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'chat', icon: MessageCircle, label: t.chat },
    { id: 'create', icon: Plus, label: '', isCenter: true },
    { id: 'spark', icon: Flame, label: t.spark },
    { id: 'profile', icon: User, label: t.profile }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around px-2 z-50" style={{ backgroundColor: COLORS.white, borderTop: `1px solid ${COLORS.border}` }}>
      {items.map(item => (
        <button 
          key={item.id} 
          onClick={() => item.id === 'create' ? navigate('createPost') : navigate(item.id)} 
          className={`flex flex-col items-center gap-0.5 py-1 ${item.isCenter ? '-mt-6' : 'px-3'}`}
        >
          {item.isCenter ? (
            <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: COLORS.primary }}>
              <Plus className="w-7 h-7 text-white" />
            </div>
          ) : (
            <>
              <item.icon className="w-6 h-6" style={{ color: page === item.id ? COLORS.primary : COLORS.gray }} />
              <span className="text-[10px] font-medium" style={{ color: page === item.id ? COLORS.primary : COLORS.gray }}>{item.label}</span>
            </>
          )}
        </button>
      ))}
    </div>
  );
}
