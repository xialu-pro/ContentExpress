import { Rocket, GitCommit, Globe, LogOut, User } from 'lucide-react';
import { useContentStore } from '../store';
import { useI18n } from '../i18n';

export function TopBar() {
  const { currentVersion, isDirty, publishStatus, isLoggedIn, currentUser, logout } = useContentStore();
  const { t, toggleLang, lang } = useI18n();

  const statusText = (() => {
    switch (publishStatus) {
      case 'draft': return t('status.draft');
      case 'reviewing': return t('status.reviewing');
      case 'building': return t('status.building');
      case 'deploying': return t('status.deploying');
      case 'published': return t('status.published');
      default: return isDirty ? t('status.dirty') : t('status.idle');
    }
  })();

  const statusColor = (() => {
    if (publishStatus === 'published') return 'bg-green-400';
    if (isDirty || publishStatus === 'draft') return 'bg-ember animate-pulse';
    if (publishStatus === 'reviewing' || publishStatus === 'building' || publishStatus === 'deploying') return 'bg-electric animate-pulse';
    return 'bg-green-400';
  })();

  return (
    <header className="flex items-center justify-between border-b border-ink-700 bg-ink-800 px-6 py-3">
      {/* 左侧：标题 + 分支信息 */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-sm font-bold text-white">{t('app.title')}</h1>
          <p className="text-[10px] text-slate-500">{t('app.subtitle')}</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-ink-700 px-3 py-1 text-[10px] text-slate-400">
          <GitCommit size={11} />
          <span>main</span>
          <span className="text-slate-600">·</span>
          <span className="text-electric">v{currentVersion}</span>
        </div>
      </div>

      {/* 右侧：语言切换 + 状态指示 + 用户操作 */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleLang}
          className="flex items-center gap-1 rounded-lg border border-ink-700 px-2.5 py-1.5 text-[10px] font-medium text-slate-400 transition hover:bg-ink-700 hover:text-white"
        >
          <Globe size={12} />
          <span>{lang === 'zh' ? 'English' : '中文'}</span>
        </button>

        <div className="flex items-center gap-2 rounded-full bg-ink-700 px-3 py-1.5">
          <span className={`h-2 w-2 rounded-full ${statusColor}`} />
          <span className="text-[11px] font-medium text-slate-300">{statusText}</span>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-ink-700 px-3 py-1.5 text-[10px] text-slate-500">
          <Rocket size={12} className="text-electric" />
          <span>{t('app.demoMode')}</span>
        </div>

        {isLoggedIn && (
          <div className="flex items-center gap-2 pl-2">
            <div className="flex items-center gap-1.5 rounded-full bg-ink-700 px-2.5 py-1 text-[10px] text-slate-300">
              <User size={11} className="text-electric" />
              <span>{currentUser}</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] text-slate-400 transition hover:bg-ink-700 hover:text-white"
              title={t('auth.logout') as string}
            >
              <LogOut size={12} />
              <span>{t('auth.logout')}</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
