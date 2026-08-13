import { useState } from 'react';
import { Eye, EyeOff, Globe, Github } from 'lucide-react';
import { useI18n } from '../i18n';
import { useContentStore } from '../store';

function OpenEulerLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2L4 11v18l16 9 16-9V11L20 2z" fill="#002FA7" />
        <path d="M20 8c-4 0-7.5 2-9.5 5 2 3 5.5 5 9.5 5s7.5-2 9.5-5c-2-3-5.5-5-9.5-5z" fill="white" opacity="0.9" />
        <circle cx="14" cy="15" r="1.5" fill="#002FA7" />
        <circle cx="20" cy="13" r="1.5" fill="#002FA7" />
        <circle cx="26" cy="15" r="1.5" fill="#002FA7" />
        <path d="M12 22c2.5 2 5.5 3 8 3s5.5-1 8-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="text-lg font-bold text-ink-800">openEuler</span>
    </div>
  );
}

export function LoginPage() {
  const { t, toggleLang, lang } = useI18n();
  const login = useContentStore((s) => s.login);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'account' | 'code'>('account');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError(t('auth.loginError') as string);
      return;
    }
    setError('');
    login(username.trim());
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-sky-50 via-white to-blue-100">
      {/* 顶部 Header */}
      <header className="flex items-center justify-between px-6 py-4 sm:px-10">
        <OpenEulerLogo />
        <button
          onClick={toggleLang}
          className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <Globe size={14} />
          <span>{lang === 'zh' ? 'English' : '中文'}</span>
        </button>
      </header>

      {/* 主体内容 */}
      <main className="relative flex flex-1 items-center justify-center px-4 py-8">
        {/* 背景装饰 */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="absolute -left-20 bottom-20 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
          <svg className="absolute right-10 top-1/4 h-48 w-48 text-blue-200/60" viewBox="0 0 100 100" fill="currentColor">
            <polygon points="50,0 100,25 100,75 50,100 0,75 0,25" fillOpacity="0.3" />
          </svg>
          <svg className="absolute bottom-16 left-10 h-40 w-40 text-sky-200/60" viewBox="0 0 100 100" fill="currentColor">
            <polygon points="50,0 90,30 90,80 50,100 10,80 10,30" fillOpacity="0.3" />
          </svg>
        </div>

        {/* 登录卡片 */}
        <div className="relative z-10 w-full max-w-[420px] rounded-2xl bg-white/80 p-8 shadow-xl backdrop-blur-sm sm:p-10">
          <div className="mb-6 flex flex-col items-center">
            <OpenEulerLogo className="mb-4" />
            <h2 className="text-xl font-bold text-ink-800">{t('auth.welcome')}</h2>
          </div>

          {/* Tab 切换 */}
          <div className="mb-6 flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('account')}
              className={`relative flex-1 pb-2.5 text-sm font-medium transition ${
                activeTab === 'account' ? 'text-brand-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t('auth.accountLogin')}
              {activeTab === 'account' && <span className="absolute bottom-0 left-0 h-0.5 w-full bg-brand-600" />}
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`relative flex-1 pb-2.5 text-sm font-medium transition ${
                activeTab === 'code' ? 'text-brand-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t('auth.codeLogin')}
              {activeTab === 'code' && <span className="absolute bottom-0 left-0 h-0.5 w-full bg-brand-600" />}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs text-slate-500">{t('auth.usernamePlaceholder')}</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t('auth.usernamePlaceholder') as string}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-ink-800 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-slate-500">{t('auth.passwordPlaceholder')}</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('auth.passwordPlaceholder') as string}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 pr-10 text-sm text-ink-800 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <p className="text-xs text-ember">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-brand-500 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-600"
            >
              {t('auth.login')}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs">
            <a href="#" className="text-brand-600 hover:underline">{t('auth.forgetPassword')}</a>
            <span className="text-slate-500">
              {t('auth.noAccount')}
              <a href="#" className="ml-1 text-brand-600 hover:underline">{t('auth.register')}</a>
            </span>
          </div>

          <div className="mt-6">
            <div className="relative flex items-center py-2">
              <div className="flex-1 border-t border-slate-200" />
              <span className="px-3 text-xs text-slate-400">{t('auth.thirdPartyLogin')}</span>
              <div className="flex-1 border-t border-slate-200" />
            </div>
            <div className="mt-3 flex items-center justify-center gap-4">
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:shadow-md">
                <span className="text-sm font-bold text-red-600">G</span>
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:shadow-md">
                <Github size={18} className="text-ink-800" />
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:shadow-md">
                <span className="text-sm font-bold text-red-500">W</span>
              </button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:shadow-md">
                <span className="text-sm font-bold text-blue-600">G</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* 底部 Footer */}
      <footer className="flex flex-col items-center justify-between gap-2 px-6 py-4 text-[10px] text-slate-500 sm:flex-row sm:px-10">
        <div className="flex items-center gap-2">
          <OpenEulerLogo className="scale-75" />
          <span>MulanPSL2</span>
          <span>© 2026 openEuler. All rights reserved.</span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-700">{lang === 'zh' ? '品牌' : 'Brand'}</a>
          <a href="#" className="hover:text-slate-700">{lang === 'zh' ? '隐私声明' : 'Privacy'}</a>
          <a href="#" className="hover:text-slate-700">{lang === 'zh' ? '法律声明' : 'Legal'}</a>
          <a href="#" className="hover:text-slate-700">{lang === 'zh' ? '关于 cookies' : 'Cookies'}</a>
        </div>
      </footer>
    </div>
  );
}
