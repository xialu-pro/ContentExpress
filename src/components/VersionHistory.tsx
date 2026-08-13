import { AnimatePresence, motion } from 'framer-motion';
import { X, GitBranch, RotateCcw, Clock } from 'lucide-react';
import { useContentStore } from '../store';
import { useI18n } from '../i18n';

export function VersionHistory() {
  const { showHistory, toggleHistory, versions, currentVersion, rollback } = useContentStore();
  const { t, lang } = useI18n();

  return (
    <AnimatePresence>
      {showHistory && (
        <>
          {/* 遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink-900/50 backdrop-blur-sm"
            onClick={() => toggleHistory(false)}
          />
          {/* 抽屉 */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className="fixed right-0 top-0 z-50 flex h-full w-[420px] flex-col bg-white shadow-2xl"
          >
            {/* 头部 */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-2">
                <GitBranch size={18} className="text-brand-500" />
                <h2 className="text-base font-bold text-ink-800">{t('common.versionHistory')}</h2>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-600">
                  {versions.length} {lang === 'zh' ? '个版本' : 'versions'}
                </span>
              </div>
              <button
                onClick={() => toggleHistory(false)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-ink-800"
              >
                <X size={18} />
              </button>
            </div>

            {/* 提示 */}
            <div className="border-b border-slate-100 bg-slate-50 px-6 py-2.5">
              <p className="text-[11px] text-slate-500">
                {lang === 'zh'
                  ? '每次发布自动生成版本快照，可一键回滚至任意历史版本。'
                  : 'A snapshot is generated on every publish. Rollback to any version at any time.'}
              </p>
            </div>

            {/* 版本时间线 */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="relative">
                {/* 时间线竖线 */}
                <div className="absolute left-[15px] top-2 bottom-2 w-px bg-slate-200" />

                <div className="space-y-5">
                  {[...versions].reverse().map((v) => {
                    const isCurrent = v.version === currentVersion;
                    return (
                      <div key={v.version} className="relative flex gap-4">
                        {/* 节点 */}
                        <div
                          className={`relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                            isCurrent
                              ? 'border-brand-500 bg-brand-500 text-white'
                              : 'border-slate-300 bg-white text-slate-400'
                          }`}
                        >
                          <span className="text-[10px] font-bold">{v.version}</span>
                        </div>

                        {/* 内容 */}
                        <div className={`flex-1 rounded-lg border p-3 transition ${
                          isCurrent ? 'border-brand-200 bg-brand-50/50' : 'border-slate-200 bg-white'
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-ink-800">v{v.version}</span>
                              {isCurrent && (
                                <span className="rounded bg-green-100 px-1.5 py-0.5 text-[9px] font-bold text-green-600">
                                  {t('common.current')}
                                </span>
                              )}
                            </div>
                            {!isCurrent && (
                              <button
                                onClick={() => rollback(v.version)}
                                className="flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold text-ember transition hover:bg-ember/10"
                              >
                                <RotateCcw size={11} />
                                {t('common.rollback')}
                              </button>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs text-slate-600">{v.summary}</p>
                          <div className="mt-2 flex items-center gap-3 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1">
                              <Clock size={10} />
                              {v.timestamp}
                            </span>
                            <span>· {v.author}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
