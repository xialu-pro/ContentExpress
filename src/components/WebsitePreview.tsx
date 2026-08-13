import * as React from 'react';
import {
  ListTree, Users, ArrowUp, ArrowDown,
  Clock, MapPinned, PlayCircle, Sparkles, Building2, Image as ImageIcon,
} from 'lucide-react';
import { useContentStore, fieldValue } from '../store';
import { EditableWrapper } from './EditableWrapper';
import { useI18n } from '../i18n';
import type { EditableBlock, EditableItem } from '../types';

/** 从区块级字段取值 */
function bf(block: EditableBlock, key: string): string {
  return fieldValue(block.fields, key);
}

/** 从列表项字段取值 */
function ifv(item: EditableItem, key: string): string {
  return fieldValue(item.fields, key);
}

/** 检测图片是否为图床生成中的占位图（浅灰背景 + 低对比度） */
function isPlaceholderImage(img: HTMLImageElement): boolean {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    const w = Math.min(img.naturalWidth, 64);
    const h = Math.min(img.naturalHeight, 64);
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    let lightCount = 0;
    let total = 0;
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (r > 230 && g > 230 && b > 230) lightCount += 1;
      total += 1;
    }
    return total > 0 && lightCount / total > 0.75;
  } catch {
    return false;
  }
}

/** 带占位背景的安全图片：加载失败或图床生成中占位时显示渐变背景 + 文字 */
function SafeImage({
  src,
  alt,
  className,
  placeholder,
}: {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
}) {
  const [showFallback, setShowFallback] = React.useState(false);
  const hasSrc = !!src;

  if (showFallback || !hasSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400 ${className}`}
      >
        <ImageIcon size={32} className="mb-2 opacity-40" />
        {placeholder && <span className="px-4 text-center text-xs">{placeholder}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setShowFallback(true)}
      onLoad={(e) => {
        if (isPlaceholderImage(e.currentTarget)) {
          setShowFallback(true);
        }
      }}
    />
  );
}

function HeroPreview({ block }: { block: EditableBlock }) {
  const { t, lang } = useI18n();
  return (
    <div className="relative overflow-hidden rounded-xl">
      <SafeImage
        src={bf(block, 'imageUrl')}
        alt="hero"
        className="h-96 w-full object-cover sm:h-[28rem]"
        placeholder={lang === 'zh' ? '大会 Hero 背景图占位' : 'Hero background placeholder'}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/50 to-transparent" />
      <div className="absolute inset-0 flex flex-col overflow-y-auto px-5 pt-10 pb-12 sm:px-10 sm:pt-12 sm:pb-14">
        <div className="max-w-2xl">
          <span className="mb-3 inline-block w-fit rounded-full bg-ember/90 px-3 py-0.5 text-xs font-semibold text-white">
            {t('status.upcoming')}
          </span>
          <h1 className="text-xl font-extrabold text-white drop-shadow-lg sm:text-3xl">{bf(block, 'title')}</h1>
          <p className="mt-2 text-sm text-white/90 sm:text-base">{bf(block, 'subtitle')}</p>
          <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm sm:max-w-xl">{bf(block, 'description')}</p>
          <p className="mt-2 text-xs italic text-white/60 sm:text-sm sm:max-w-xl">{bf(block, 'invitation')}</p>
          <button className="mb-2 mt-6 w-fit rounded-lg bg-brand-500 px-5 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-brand-600 sm:px-6 sm:py-2.5 sm:text-sm">
            {bf(block, 'ctaText') || (t('blocks.registerNow') as string)}
          </button>
        </div>
      </div>
    </div>
  );
}

function EventInfoPreview({ block }: { block: EditableBlock }) {
  const { t, lang } = useI18n();
  const status = bf(block, 'status');
  const statusColor =
    status === (lang === 'zh' ? '进行中' : 'In progress') ? 'bg-green-500/20 text-green-400' :
    status === (lang === 'zh' ? '即将开始' : 'Upcoming') ? 'bg-amber-500/20 text-amber-400' :
    'bg-slate-500/20 text-slate-400';
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="grid md:grid-cols-2">
        <SafeImage
          src={bf(block, 'coverUrl')}
          alt="event"
          className="h-56 w-full object-cover md:h-full"
          placeholder={lang === 'zh' ? '活动封面图占位' : 'Event cover placeholder'}
        />
        <div className="flex flex-col justify-center p-6 md:p-8">
          <span className={`mb-3 w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusColor}`}>
            {status}
          </span>
          <h2 className="text-xl font-extrabold text-ink-800">{bf(block, 'title')}</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-brand-500" />
              <span>{bf(block, 'date')}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPinned size={14} className="text-brand-500" />
              <span>{bf(block, 'location')}</span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-500">{bf(block, 'description')}</p>
        </div>
      </div>
    </div>
  );
}

function AgendaSession({ item, index }: { item: EditableItem; index: number }) {
  const { t, lang } = useI18n();
  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-3 flex h-5 w-5 items-center justify-center rounded-full border-2 border-brand-500 bg-white text-[9px] font-bold text-brand-600">
        {index + 1}
      </div>
      <div className="rounded-lg border-l-4 border-brand-500 bg-slate-50 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-brand-600">{ifv(item, 'sessionTime') || (lang === 'zh' ? '待定' : 'TBA')}</span>
          <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] text-slate-600">{ifv(item, 'location') || (lang === 'zh' ? '待定' : 'TBA')}</span>
        </div>
        <h4 className="mt-1.5 text-sm font-bold text-ink-800">{ifv(item, 'sessionTitle') || (lang === 'zh' ? '未命名议题' : 'Untitled session')}</h4>
        <div className="mt-1.5 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-[10px] font-bold text-white">
            {(ifv(item, 'speaker') || '?').charAt(0)}
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-700">{ifv(item, 'speaker') || (lang === 'zh' ? '待定' : 'TBA')}</p>
            <p className="text-[10px] text-slate-400">{ifv(item, 'speakerTitle')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgendaPreview({ block, blockId }: { block: EditableBlock; blockId: string }) {
  const { t, lang } = useI18n();
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListTree size={16} className="text-brand-500" />
          <h3 className="text-base font-bold text-ink-800">{bf(block, 'event')}</h3>
        </div>
        <span className="rounded bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-600">{bf(block, 'date')}</span>
      </div>
      {block.items && block.items.length > 0 ? (
        <div className="relative">
          <div className="absolute left-[9px] top-3 bottom-3 w-px bg-brand-200" />
          <div className="space-y-3">
            {block.items.map((item, i) => (
              <ItemEditableWrapper
                key={item.id}
                blockId={blockId}
                itemId={item.id}
                index={i}
                total={block.items!.length}
              >
                <AgendaSession item={item} index={i} />
              </ItemEditableWrapper>
            ))}
          </div>
        </div>
      ) : (
        <div className="py-6 text-center text-sm text-slate-400">{lang === 'zh' ? '暂无议程' : 'No agenda yet'}</div>
      )}
    </div>
  );
}

function SpeakerCard({ item }: { item: EditableItem }) {
  const { t, lang } = useI18n();
  return (
    <div className="flex flex-col items-center rounded-xl bg-white p-4 text-center shadow-sm transition hover:shadow-md">
      <SafeImage
        src={ifv(item, 'avatarUrl')}
        alt={ifv(item, 'name')}
        className="h-20 w-20 rounded-full object-cover ring-4 ring-brand-50"
        placeholder={lang === 'zh' ? '头像占位' : 'Avatar placeholder'}
      />
      <h4 className="mt-3 text-sm font-bold text-ink-800">{ifv(item, 'name') || (lang === 'zh' ? '未命名嘉宾' : 'Unnamed speaker')}</h4>
      <p className="text-xs text-slate-500">{ifv(item, 'company')}</p>
      <p className="mt-0.5 text-[10px] text-brand-600">{ifv(item, 'role')}</p>
    </div>
  );
}

function SpeakersPreview({ block, blockId }: { block: EditableBlock; blockId: string }) {
  const { t, lang } = useI18n();
  return (
    <div className="rounded-xl bg-slate-50/50 p-5">
      <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-ink-800">
        <Users size={16} className="text-brand-500" />
        {bf(block, 'sectionTitle')}
      </h3>
      {block.items && block.items.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {block.items.map((item, i) => (
            <ItemEditableWrapper
              key={item.id}
              blockId={blockId}
              itemId={item.id}
              index={i}
              total={block.items!.length}
            >
              <SpeakerCard item={item} />
            </ItemEditableWrapper>
          ))}
        </div>
      ) : (
        <div className="py-6 text-center text-sm text-slate-400">{lang === 'zh' ? '暂无嘉宾' : 'No speakers yet'}</div>
      )}
    </div>
  );
}

function PartnerItem({ item }: { item: EditableItem }) {
  const { t, lang } = useI18n();
  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
      <SafeImage
        src={ifv(item, 'logoUrl')}
        alt={ifv(item, 'name')}
        className="h-6 w-6 rounded object-contain"
        placeholder={lang === 'zh' ? 'Logo 占位' : 'Logo placeholder'}
      />
      <span className="text-xs font-medium text-ink-700">{ifv(item, 'name')}</span>
    </div>
  );
}

function PartnersPreview({ block, blockId }: { block: EditableBlock; blockId: string }) {
  const { t, lang } = useI18n();
  const categories = lang === 'zh'
    ? ['主办方', '联合主办方', '协办方', '支持方']
    : ['Organizer', 'Co-organizer', 'Cooperator', 'Supporter'];
  const grouped = categories.map((cat) => ({
    cat,
    items: block.items?.filter((it) => ifv(it, 'category') === cat) ?? [],
  })).filter((g) => g.items.length > 0);

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-ink-800">
        <Building2 size={16} className="text-brand-500" />
        {bf(block, 'sectionTitle')}
      </h3>
      {grouped.length > 0 ? (
        <div className="space-y-4">
          {grouped.map(({ cat, items }) => (
            <div key={cat}>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">{cat}</p>
              <div className="flex flex-wrap gap-3">
                {items.map((item, i) => (
                  <ItemEditableWrapper
                    key={item.id}
                    blockId={blockId}
                    itemId={item.id}
                    index={i}
                    total={items.length}
                  >
                    <PartnerItem item={item} />
                  </ItemEditableWrapper>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-6 text-center text-sm text-slate-400">{lang === 'zh' ? '暂无合作单位' : 'No partners yet'}</div>
      )}
    </div>
  );
}

function ReviewPreview({ block }: { block: EditableBlock }) {
  const { t, lang } = useI18n();
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <SafeImage
        src={bf(block, 'coverUrl')}
        alt="review"
        className="h-48 w-full object-cover"
        placeholder={lang === 'zh' ? '精彩回顾封面占位' : 'Review cover placeholder'}
      />
      <div className="p-5">
        <h3 className="flex items-center gap-2 text-base font-bold text-ink-800">
          <PlayCircle size={16} className="text-brand-500" />
          {bf(block, 'sectionTitle')}
        </h3>
        <p className="mt-2 text-sm text-slate-500">{bf(block, 'description')}</p>
        <a
          href={bf(block, 'linkUrl') || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
        >
          {bf(block, 'linkText') || (lang === 'zh' ? '查看往届回顾' : 'View past review')}
        </a>
      </div>
    </div>
  );
}

/** 列表项的可编辑包装器（用于区块内部的单条记录，含排序按钮） */
function ItemEditableWrapper({ blockId, itemId, index, total, children }: {
  blockId: string;
  itemId: string;
  index: number;
  total: number;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const selectedBlockId = useContentStore((s) => s.selectedBlockId);
  const selectedItemId = useContentStore((s) => s.selectedItemId);
  const selectBlock = useContentStore((s) => s.selectBlock);
  const selectItem = useContentStore((s) => s.selectItem);
  const moveItem = useContentStore((s) => s.moveItem);
  const isSelected = selectedBlockId === blockId && selectedItemId === itemId;
  const canMoveUp = index > 0;
  const canMoveDown = index < total - 1;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        selectBlock(blockId);
        selectItem(itemId);
      }}
      className={`group relative cursor-pointer rounded-lg transition-all duration-200 ${
        isSelected
          ? 'ring-2 ring-electric shadow-glow bg-electric/5'
          : 'hover:ring-2 hover:ring-electric/60 hover:shadow-glow-soft hover:bg-electric/[0.03]'
      }`}
    >
      {children}
      <div
        className={`absolute -top-2.5 right-3 flex items-center gap-0.5 rounded-full bg-ink-800 px-1 py-0.5 shadow-lg transition-all duration-200 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="px-1.5 text-[9px] font-bold text-slate-400">{index + 1}</span>
        <button
          onClick={() => canMoveUp && moveItem(blockId, itemId, 'up')}
          disabled={!canMoveUp}
          className={`flex h-5 w-5 items-center justify-center rounded-full transition ${
            canMoveUp ? 'text-electric hover:bg-brand-500/30' : 'text-slate-600 cursor-not-allowed'
          }`}
          title={t('common.moveUp') as string}
        >
          <ArrowUp size={11} />
        </button>
        <button
          onClick={() => canMoveDown && moveItem(blockId, itemId, 'down')}
          disabled={!canMoveDown}
          className={`flex h-5 w-5 items-center justify-center rounded-full transition ${
            canMoveDown ? 'text-electric hover:bg-brand-500/30' : 'text-slate-600 cursor-not-allowed'
          }`}
          title={t('common.moveDown') as string}
        >
          <ArrowDown size={11} />
        </button>
      </div>
    </div>
  );
}

export function WebsitePreview() {
  const { t, lang } = useI18n();
  const blocks = useContentStore((s) => s.blocks);
  const selectBlock = useContentStore((s) => s.selectBlock);

  return (
    <div className="min-h-full" onClick={() => selectBlock(null)}>
      {/* 模拟官网顶部导航 */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/90 px-8 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-500 text-xs font-extrabold text-white">OE</div>
          <span className="text-sm font-bold text-ink-800">openEuler</span>
          <nav className="ml-6 flex gap-4 text-xs text-slate-500">
            <span className="font-medium text-ink-700">{t('nav.home')}</span>
            <span className="hover:text-ink-700">{t('nav.community')}</span>
            <span className="hover:text-ink-700">{t('nav.download')}</span>
            <span className="hover:text-ink-700">{t('nav.docs')}</span>
            <span className="hover:text-ink-700">{t('nav.summit')}</span>
          </nav>
        </div>
        <span className="text-[10px] text-slate-300">{lang === 'zh' ? '官网预览 · 非真实页面' : 'Official preview · mock page'}</span>
      </header>

      {/* 预览内容区：动态渲染所有可编辑楼层 */}
      <div className="grid-bg min-h-[calc(100vh-120px)] space-y-6 p-6">
        {blocks.map((block) => (
          <section key={block.id} id={block.id}>
            <EditableWrapper blockId={block.id} addItemLabel={block.itemLabel}>
              {block.type === 'hero' && <HeroPreview block={block} />}
              {block.type === 'eventInfo' && <EventInfoPreview block={block} />}
              {block.type === 'agenda' && <AgendaPreview block={block} blockId={block.id} />}
              {block.type === 'speakers' && <SpeakersPreview block={block} blockId={block.id} />}
              {block.type === 'partners' && <PartnersPreview block={block} blockId={block.id} />}
              {block.type === 'review' && <ReviewPreview block={block} />}
            </EditableWrapper>
          </section>
        ))}

        {/* 底部留白 */}
        <div className="h-8" />
      </div>
    </div>
  );
}
