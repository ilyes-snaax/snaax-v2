import { Home, Flame, MessageCircle, User, ShoppingBag, Briefcase, GraduationCap, Users, Settings, Globe, HelpCircle, LogOut, X } from 'lucide-react';
import { COLORS } from '../data/demo';

interface SideMenuProps {
  show: boolean;
  onClose: () => void;
  navigate: (page: string) => void;
  currentUser: any;
  t: any;
  lang: string;
  setLang: (lang: any) => void;
  isRTL: boolean;
}

export default function SideMenu({ show, onClose, navigate, currentUser, t, lang, setLang, isRTL }: SideMenuProps) {
  if (!show) return null;

  const mainItems = [
    { id: 'home', icon: Home, label: t.home },
    { id: 'spark', icon: Flame, label: t.spark },
    { id: 'chat', icon: MessageCircle, label: t.chat },
    { id: 'profile', icon: User, label: t.profile },
  ];

  const featureItems = [
    { id: 'market', icon: ShoppingBag, label: t.market },
    { id: 'jobs', icon: Briefcase, label: t.jobs },
    { id: 'academy', icon: GraduationCap, label: t.academy },
    { id: 'users', icon: Users, label: t.users },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex">
      <div className="w-3/4 max-w-sm h-full overflow-y-auto" style={{ backgroundColor: COLORS.white }}>
        <div className="p-4 border-b" style={{ borderColor: COLORS.border }}>
          <div className="flex items-center justify-between mb-4">
            <button onClick={onClose} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
              <X className="w-5 h-5" style={{ color: COLORS.dark }} />
            </button>
            <span className="font-black text-xl" style={{ color: COLORS.dark }}>SnaaX</span>
          </div>
          <div className="flex items-center gap-3">
            <img src={currentUser?.avatar} alt="" className="w-14 h-14 rounded-full" />
            <div>
              <p className="font-bold" style={{ color: COLORS.dark }}>{currentUser?.name}</p>
              <p className="text-sm" style={{ color: COLORS.gray }}>@{currentUser?.username}</p>
            </div>
          </div>
        </div>

        <div className="py-2">
          {mainItems.map(item => (
            <button key={item.id} onClick={() => { navigate(item.id); onClose(); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <item.icon className="w-5 h-5" style={{ color: COLORS.gray }} />
              <span className="text-sm font-medium" style={{ color: COLORS.dark }}>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t py-2" style={{ borderColor: COLORS.border }}>
          {featureItems.map(item => (
            <button key={item.id} onClick={() => { navigate(item.id); onClose(); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
              <item.icon className="w-5 h-5" style={{ color: COLORS.gray }} />
              <span className="text-sm font-medium" style={{ color: COLORS.dark }}>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t py-2" style={{ borderColor: COLORS.border }}>
          <button onClick={() => { navigate('settings'); onClose(); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
            <Settings className="w-5 h-5" style={{ color: COLORS.gray }} />
            <span className="text-sm font-medium" style={{ color: COLORS.dark }}>{t.settings}</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
            <Globe className="w-5 h-5" style={{ color: COLORS.gray }} />
            <span className="text-sm font-medium" style={{ color: COLORS.dark }}>{t.language}</span>
            <span className="text-sm mr-auto" style={{ color: COLORS.gray }}>
              {lang === 'ar' ? 'العربية' : lang === 'en' ? 'English' : lang === 'fr' ? 'Français' : '中文'}
            </span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
            <HelpCircle className="w-5 h-5" style={{ color: COLORS.gray }} />
            <span className="text-sm font-medium" style={{ color: COLORS.dark }}>{t.help}</span>
          </button>
        </div>

        <div className="border-t py-2" style={{ borderColor: COLORS.border }}>
          <button onClick={() => { navigate('landing'); onClose(); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
            <LogOut className="w-5 h-5" style={{ color: COLORS.red }} />
            <span className="text-sm font-medium" style={{ color: COLORS.red }}>{t.logout}</span>
          </button>
        </div>

        <div className="px-4 py-4 text-center">
          <p className="text-xs" style={{ color: COLORS.gray }}>{t.copyright}</p>
        </div>
      </div>
      <div className="flex-1 bg-black/50" onClick={onClose} />
    </div>
  );
}
