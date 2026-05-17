import { useState } from 'react';
import { Factory, Globe, Mail, Phone, User, ChevronRight, Lock } from 'lucide-react';
import { COLORS, TRANSLATIONS, DEMO_USERS, DEMO_POSTS } from '../data/demo';

interface LandingProps {
  lang: 'ar' | 'en' | 'fr' | 'zh';
  setLang: (lang: any) => void;
  onLogin: (type: string) => void;
}

export default function Landing({ lang, setLang, onLogin }: LandingProps) {
  const t = TRANSLATIONS[lang];
  const isRTL = lang === 'ar';
  const [showLogin, setShowLogin] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (type: string, e?: React.FormEvent) => {
    e?.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(type);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden" style={{ backgroundColor: COLORS.dark, direction: isRTL ? 'rtl' : 'ltr' }}>
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1920&q=80')`,
          backgroundSize: 'cover', backgroundPosition: 'center', filter: 'blur(4px)'
        }} />
        <div className="absolute inset-0" style={{
          background: `linear-gradient(180deg, ${COLORS.dark}f5 0%, ${COLORS.dark}e0 40%, ${COLORS.dark}f8 100%)`
        }} />
      </div>

      <div className="relative z-10 flex justify-between items-center px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: COLORS.primary }}>
            <Factory className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">SnaaX</span>
        </div>
        <div className="relative group">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-white/70 hover:text-white transition-all" style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: `1px solid ${COLORS.border}30` }}>
            <Globe className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">{lang.toUpperCase()}</span>
          </button>
          <div className="absolute right-0 mt-2 w-36 rounded-xl overflow-hidden shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto" style={{ backgroundColor: '#1a1a2e', border: `1px solid ${COLORS.border}30` }}>
            {(['ar', 'en', 'fr', 'zh'] as const).map(l => (
              <button key={l} onClick={() => setLang(l)} className="w-full px-4 py-2.5 text-sm text-left hover:bg-white/10 transition-colors text-white/90 flex items-center gap-2">
                <span style={{ color: lang === l ? COLORS.primary : COLORS.gray }}>●</span>
                {l === 'ar' ? 'العربية' : l === 'en' ? 'English' : l === 'fr' ? 'Français' : '中文'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 px-5 pt-6 pb-24">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-28 h-28 rounded-3xl mb-6 shadow-2xl" style={{ backgroundColor: COLORS.primary, boxShadow: '0 25px 80px rgba(255,107,53,0.35)' }}>
            <Factory className="w-14 h-14 text-white" />
          </div>
          <h1 className="text-5xl font-black text-white mb-3 tracking-tight">{t.title}</h1>
          <p className="text-xl font-bold mb-3" style={{ color: COLORS.primary }}>{t.subtitle}</p>
          <p className="text-sm px-4 leading-relaxed" style={{ color: COLORS.lightGray }}>{t.description}</p>
        </div>

        <div className="space-y-3 max-w-sm mx-auto mb-10">
          <button onClick={() => handleSubmit('google')} disabled={isLoading} className="w-full flex items-center justify-center gap-3 px-4 py-4 rounded-2xl font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 shadow-lg" style={{ backgroundColor: '#4285F4' }}>
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="white" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="white" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="white" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="white" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            {isLoading ? '...' : `${t.continueWith} Google`}
          </button>

          <button onClick={() => { setShowLogin(!showLogin); setShowPhone(false); }} className="w-full flex items-center justify-center gap-3 px-4 py-4 rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: COLORS.primary, color: COLORS.white, boxShadow: '0 4px 20px rgba(255,107,53,0.3)' }}>
            <Mail className="w-5 h-5" />{t.email}<ChevronRight className={`w-4 h-4 transition-transform ${isRTL ? 'rotate-180' : ''} ${showLogin ? 'rotate-90' : ''}`} />
          </button>

          {showLogin && (
            <form onSubmit={(e) => handleSubmit('email', e)} className="space-y-3 p-4 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: `1px solid ${COLORS.border}30` }}>
              <input type="email" placeholder={t.email} value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3.5 rounded-xl text-white placeholder-white/30 outline-none text-sm" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: `1px solid ${COLORS.border}30` }} required />
              <input type="password" placeholder={t.password} value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3.5 rounded-xl text-white placeholder-white/30 outline-none text-sm" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: `1px solid ${COLORS.border}30` }} required />
              <button type="submit" disabled={isLoading} className="w-full py-3.5 rounded-xl font-bold text-white transition-all text-sm" style={{ backgroundColor: COLORS.green }}>{isLoading ? '...' : t.login}</button>
            </form>
          )}

          <button onClick={() => { setShowPhone(!showPhone); setShowLogin(false); }} className="w-full flex items-center justify-center gap-3 px-4 py-4 rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: COLORS.white, border: `1px solid ${COLORS.border}30` }}>
            <Phone className="w-5 h-5" />{t.phone}<ChevronRight className={`w-4 h-4 transition-transform ${isRTL ? 'rotate-180' : ''} ${showPhone ? 'rotate-90' : ''}`} />
          </button>

          {showPhone && (
            <form onSubmit={(e) => handleSubmit('phone', e)} className="space-y-3 p-4 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: `1px solid ${COLORS.border}30` }}>
              <input type="tel" placeholder="+213 555 123 456" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-4 py-3.5 rounded-xl text-white placeholder-white/30 outline-none text-sm" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: `1px solid ${COLORS.border}30` }} required />
              <button type="submit" disabled={isLoading} className="w-full py-3.5 rounded-xl font-bold text-white transition-all text-sm" style={{ backgroundColor: COLORS.green }}>{isLoading ? '...' : 'إرسال رمز التحقق'}</button>
            </form>
          )}

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ backgroundColor: `${COLORS.border}40` }} />
            <span className="text-xs font-bold" style={{ color: COLORS.gray }}>{t.or}</span>
            <div className="flex-1 h-px" style={{ backgroundColor: `${COLORS.border}40` }} />
          </div>

          <button onClick={() => handleSubmit('guest')} className="w-full flex items-center justify-center gap-3 px-4 py-4 rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: 'transparent', color: COLORS.lightGray, border: `1px dashed ${COLORS.border}60` }}>
            <User className="w-5 h-5" />{t.guest}
          </button>
          <p className="text-xs text-center -mt-1" style={{ color: COLORS.gray }}>{t.guestWarning}</p>
        </div>

        <div className="max-w-sm mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 rounded-full" style={{ backgroundColor: COLORS.primary }} />
            <p className="text-sm font-bold text-white">{t.trending}</p>
          </div>
          {DEMO_POSTS.slice(0, 3).map(post => {
            const user = DEMO_USERS.find(u => u.id === post.userId) || DEMO_USERS[0];
            return (
              <div key={post.id} className="rounded-2xl overflow-hidden mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: `1px solid ${COLORS.border}20` }}>
                <div className="flex items-center gap-3 p-3.5">
                  <img src={user.avatar} alt="" className="w-10 h-10 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">{user.name}</p>
                    <p className="text-xs" style={{ color: COLORS.gray }}>{post.time}</p>
                  </div>
                </div>
                <p className="px-3.5 pb-2.5 text-sm text-white/85 leading-relaxed line-clamp-2">{post.content}</p>
                <div className="relative">
                  <img src={post.image} alt="" className="w-full h-48 object-cover" style={{ filter: 'blur(8px) brightness(0.4)' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${COLORS.primary}30`, border: `2px solid ${COLORS.primary}` }}>
                        <Lock className="w-6 h-6" style={{ color: COLORS.primary }} />
                      </div>
                      <p className="text-sm font-bold" style={{ color: COLORS.primary }}>{isRTL ? 'انضم لرؤية المزيد' : 'Join to see more'}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 px-4 py-8 text-center" style={{ borderTop: `1px solid ${COLORS.border}20` }}>
        <div className="flex justify-center gap-6 mb-3">
          <span className="text-sm" style={{ color: COLORS.gray }}>{t.terms}</span>
          <span className="text-sm" style={{ color: COLORS.gray }}>{t.privacy}</span>
          <span className="text-sm" style={{ color: COLORS.gray }}>{t.about}</span>
        </div>
        <p className="text-xs font-medium" style={{ color: COLORS.lightGray }}>{t.copyright}</p>
      </div>
    </div>
  );
}
