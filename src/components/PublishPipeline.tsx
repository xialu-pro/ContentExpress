import { useEffect, useRef } from 'react';
import { useContentStore, type PublishStatus } from '../store';
import { useI18n } from '../i18n';

export function PublishPipeline() {
  const { publishStatus, isDirty, startPublish, setPublishStatus, finishPublish } = useContentStore();
  const { t, lang } = useI18n();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const STAGES: { key: PublishStatus; label: string }[] = [
    { key: 'draft', label: t('common.publishPipeline').toString().split(' · ')[0] || (lang === 'zh' ? '保存草稿' : 'Save draft') },
    { key: 'reviewing', label: t('common.publishPipeline').toString().split(' · ')[1] || (lang === 'zh' ? '提交审核' : 'Review') },
    { key: 'building', label: t('common.publishPipeline').toString().split(' · ')[2] || (lang === 'zh' ? '自动构建' : 'Build') },
    { key: 'deploying', label: t('common.publishPipeline').toString().split(' · ')[3] || (lang === 'zh' ? '部署上线' : 'Deploy') },
    { key: 'published', label: t('common.publishPipeline').toString().split(' · ')[4] || (lang === 'zh' ? '发布成功' : 'Published') },
  ];

  /** 获取当前进度索引 */
  function getStageIndex(status: PublishStatus): number {
    const idx = STAGES.findIndex((s) => s.key === status);
    if (status === 'published') return STAGES.length - 1;
    return idx >= 0 ? idx : -1;
  }

  // 发布流程自动推进
  useEffect(() => {
    if (publishStatus === 'reviewing' || publishStatus === 'building' || publishStatus === 'deploying') {
      timerRef.current = setTimeout(() => {
        if (publishStatus === 'reviewing') setPublishStatus('building');
        else if (publishStatus === 'building') setPublishStatus('deploying');
        else if (publishStatus === 'deploying') finishPublish();
      }, 1400);
    }
    // 发布完成后3秒回到idle
    if (publishStatus === 'published') {
      timerRef.current = setTimeout(() => setPublishStatus('idle'), 3000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [publishStatus, setPublishStatus, finishPublish]);

  const currentIndex = getStageIndex(publishStatus);
  const isPublishing = publishStatus === 'reviewing' || publishStatus === 'building' || publishStatus === 'deploying';
  const isPublished = publishStatus === 'published';

  return (
    <div className="flex items-center justify-between border-b border-ink-700 bg-ink-900 px-6 py-3">
      {/* 左侧：流水线阶段 */}
      <div className="flex items-center gap-2">
        {STAGES.map((stage, i) => {
          const done = currentIndex > i || isPublished;
          const active = currentIndex === i && isPublishing;
          return (
            <div key={stage.key} className="flex items-center">
              {/* 阶段点 */}
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[10px] font-semibold transition-all duration-300 ${
                    done
                      ? 'bg-green-500/20 text-green-400'
                      : active
                      ? 'bg-brand-500/30 text-electric'
                      : 'bg-ink-700 text-slate-500'
                  }`}
                >
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse" />}
                  {done && <span className="text-green-400">✓</span>}
                  <span>{stage.label}</span>
                </div>
              </div>
              {/* 连接线 */}
              {i < STAGES.length - 1 && (
                <div className={`mx-1 h-px w-6 ${done ? 'bg-green-500/40' : 'bg-ink-700'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* 右侧：发布按钮 / 状态文字 */}
      <div className="flex items-center gap-3">
        {isPublishing ? (
          <div className="flex items-center gap-2 text-xs text-electric">
            <div className="h-4 w-24 overflow-hidden rounded-full bg-ink-700">
              <div
                className="flow-stripes h-full bg-brand-500 transition-all duration-700"
                style={{ width: `${((currentIndex + 1) / STAGES.length) * 100}%` }}
              />
            </div>
            <span>{lang === 'zh' ? '正在发布...' : 'Publishing...'}</span>
          </div>
        ) : isPublished ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
            {lang === 'zh' ? '发布成功 · 已上线' : 'Published · Live'}
          </span>
        ) : (
          <button
            onClick={startPublish}
            disabled={!isDirty}
            className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${
              isDirty
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50'
                : 'cursor-not-allowed bg-ink-700 text-slate-500'
            }`}
          >
            {t('common.publish')}
          </button>
        )}
      </div>
    </div>
  );
}
