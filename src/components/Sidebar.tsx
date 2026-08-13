import {
  Image, CalendarDays, ListTree, Users, Building2, PlayCircle, Sparkles,
  History, Github, LucideIcon,
} from 'lucide-react';
import { useContentStore } from '../store';
import { useI18n } from '../i18n';
import type { BlockType } from '../types';

const ICON_MAP: Record<BlockType, LucideIcon> = {
  hero: Sparkles,
  eventInfo: CalendarDays,
  agenda: ListTree,
  speakers: Users,
  partners: Building2,
  review: PlayCircle,
};

export function Sidebar() {
  const { blocks, selectedBlockId, selectBlock, toggleHistory, currentVersion } = useContentStore();
  const { t, lang } = useI18n();

  const handleNavClick = (id: string) => {
    selectBlock(id);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  };

  return (
    <aside className="flex w-56 flex-col border-r border-ink-700 bg-ink-900">
      {/* Logo 区 */}
      <div className="flex items-center gap-2.5 border-b border-ink-700 px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 text-xs font-extrabold text-white shadow-lg shadow-brand-500/30">
          OE
        </div>
        <div>
          <p className="text-sm font-bold text-white">ContentExpress</p>
          <p className="text-[9px] text-slate-500">{lang === 'zh' ? '内容速编工具' : 'Content Editor'}</p>
        </div>
      </div>

      {/* 区块导航：根据当前 blocks 动态渲染 */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {t('blocks.hero') === 'Hero' ? 'Content blocks' : '内容区块'}
        </p>
        <div className="space-y-1">
          {blocks.map((block) => {
            const Icon = ICON_MAP[block.type] ?? Image;
            const isSelected = selectedBlockId === block.id;
            return (
              <button
                key={block.id}
                onClick={() => handleNavClick(block.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-all ${
                  isSelected
                    ? 'bg-brand-500/15 text-electric shadow-glow-soft'
                    : 'text-slate-400 hover:bg-ink-800 hover:text-white'
                }`}
              >
                <Icon size={15} className={isSelected ? 'text-electric' : ''} />
                <span className="font-medium">{block.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 底部操作 */}
      <div className="border-t border-ink-700 px-3 py-3 space-y-1">
        <button
          onClick={() => toggleHistory(true)}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs text-slate-400 transition hover:bg-ink-800 hover:text-white"
        >
          <History size={15} />
          <span className="font-medium">{t('common.versionHistory')}</span>
          <span className="ml-auto rounded-full bg-ink-700 px-1.5 py-0.5 text-[9px] text-slate-400">
            v{currentVersion}
          </span>
        </button>
        <a
          href="https://gitee.com/openeuler"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs text-slate-400 transition hover:bg-ink-800 hover:text-white"
        >
          <Github size={15} />
          <span className="font-medium">{t('nav.repo')}</span>
        </a>
      </div>

      {/* 装饰条 */}
      <div className="flex items-center gap-1.5 border-t border-ink-700 bg-ink-800 px-5 py-2.5">
        <Sparkles size={11} className="text-electric" />
        <span className="text-[9px] text-slate-500">{t('nav.tagline')}</span>
      </div>
    </aside>
  );
}
