import { AnimatePresence, motion } from 'framer-motion';
import {
  X, Type, AlignLeft, Image, Calendar, ChevronDown, Hash,
  RotateCcw, Eye, EyeOff, Plus, Trash2, ArrowUp, ArrowDown, ListTree,
  Upload, Link2,
} from 'lucide-react';
import { useState, useRef } from 'react';
import { useContentStore } from '../store';
import { useI18n } from '../i18n';
import type { EditableField, EditableItem } from '../types';

/** 根据 field type 渲染对应图标 */
function FieldIcon({ type }: { type: EditableField['type'] }) {
  const cls = 'text-slate-400';
  switch (type) {
    case 'text': return <Type size={14} className={cls} />;
    case 'textarea': return <AlignLeft size={14} className={cls} />;
    case 'image': return <Image size={14} className={cls} />;
    case 'date': return <Calendar size={14} className={cls} />;
    case 'select': return <ChevronDown size={14} className={cls} />;
    case 'number': return <Hash size={14} className={cls} />;
    default: return <Type size={14} className={cls} />;
  }
}

/** 图片字段：支持本地上传 + URL 输入双模式 */
function ImageField({ value, onChange, placeholder }: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const { t, lang } = useI18n();
  const [mode, setMode] = useState<'upload' | 'url'>(value.startsWith('http') ? 'url' : 'upload');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const baseInput = 'w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-ink-800 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100';

  /** 处理文件：转为 Base64（Demo 模拟上传） */
  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert(lang === 'zh' ? '请选择图片文件（PNG / JPG / WebP）' : 'Please select an image file (PNG / JPG / WebP)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert(lang === 'zh' ? '图片不能超过 5MB' : 'Image must be less than 5MB');
      return;
    }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result as string);
      setUploading(false);
    };
    reader.onerror = () => {
      alert(lang === 'zh' ? '图片读取失败，请重试' : 'Image read failed, please retry');
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      {/* 模式切换 Tab */}
      <div className="flex gap-1 rounded-lg bg-slate-100 p-0.5">
        <button
          onClick={() => setMode('upload')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-[11px] font-medium transition ${
            mode === 'upload' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Upload size={12} />
          {t('common.uploading')}
        </button>
        <button
          onClick={() => setMode('url')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-[11px] font-medium transition ${
            mode === 'url' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Link2 size={12} />
          {t('common.urlLink')}
        </button>
      </div>

      {/* 上传模式 */}
      {mode === 'upload' && (
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files[0];
            if (file) handleFile(file);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed py-6 transition ${
            dragOver
              ? 'border-brand-400 bg-brand-50'
              : 'border-slate-300 bg-slate-50 hover:border-brand-300 hover:bg-brand-50/50'
          }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand-200 border-t-brand-500" />
              <span className="text-[11px] text-slate-400">{lang === 'zh' ? '上传中...' : 'Uploading...'}</span>
            </div>
          ) : value && !value.startsWith('http') ? (
            <div className="flex flex-col items-center gap-2">
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <img src={value} alt="uploaded" className="h-20 w-full object-cover" />
              </div>
              <span className="text-[11px] text-green-500">{lang === 'zh' ? '已上传 · 点击替换' : 'Uploaded · click to replace'}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                <Upload size={18} />
              </div>
              <span className="text-[11px] font-medium text-slate-500">{lang === 'zh' ? '点击或拖拽图片到此处' : 'Click or drag image here'}</span>
              <span className="text-[10px] text-slate-400">{lang === 'zh' ? '支持 PNG / JPG / WebP，最大 5MB' : 'PNG / JPG / WebP, max 5MB'}</span>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </div>
      )}

      {/* URL 模式 */}
      {mode === 'url' && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={baseInput}
        />
      )}

      {/* 统一预览（URL 模式或已有 http 图片） */}
      {value && value.startsWith('http') && (
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <img
            src={value}
            alt="preview"
            className="h-20 w-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        </div>
      )}
    </div>
  );
}

/** 单个字段渲染 */
function FieldInput({ field, value, onChange }: {
  field: EditableField;
  value: string;
  onChange: (v: string) => void;
}) {
  const baseInput = 'w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-ink-800 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100';

  switch (field.type) {
    case 'textarea':
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={3}
          className={`${baseInput} resize-none`}
        />
      );
    case 'select':
      return (
        <div className="relative">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInput} appearance-none pr-8`}
          >
            {field.options?.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
      );
    case 'image':
      return (
        <ImageField value={value} onChange={onChange} placeholder={field.placeholder} />
      );
    default:
      return (
        <input
          type={field.type === 'date' ? 'date' : field.type === 'number' ? 'number' : 'text'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className={baseInput}
        />
      );
  }
}

/** 字段组渲染（通用，区块级字段和列表项字段共用） */
function FieldGroup({ fields, onChange }: {
  fields: EditableField[];
  onChange: (key: string, value: string) => void;
}) {
  return (
    <div className="space-y-4">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <FieldIcon type={f.type} />
            <span>{f.label}</span>
          </label>
          <FieldInput field={f} value={f.value} onChange={(v) => onChange(f.key, v)} />
        </div>
      ))}
    </div>
  );
}

/** 列表项管理子面板 */
function ItemManager({ blockId, itemLabel }: { blockId: string; itemLabel: string }) {
  const { t, lang } = useI18n();
  const {
    blocks, selectedItemId, selectItem, addItem, deleteItem,
    updateItemField, moveItem, updateField,
  } = useContentStore();

  const block = blocks.find((b) => b.id === blockId);
  if (!block || !block.items) return null;

  const items = block.items;
  const selectedItem = items.find((it) => it.id === selectedItemId) ?? items[0];
  const selectedIndex = items.findIndex((it) => it.id === selectedItem?.id);
  const hasBlockFields = block.fields.length > 0;

  /** 列表项摘要标题 */
  function itemTitle(item: EditableItem): string {
    const titleField = item.fields.find((f) => f.key === 'title' || f.key === 'sessionTitle');
    return titleField?.value || `${itemLabel} ${items.indexOf(item) + 1}`;
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* 区块级字段（如议程的峰会名称/日期） */}
      {hasBlockFields && (
        <div className="border-b border-ink-700 px-5 py-4">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">{lang === 'zh' ? '区块信息' : 'Block info'}</p>
          <FieldGroup
            fields={block.fields}
            onChange={(key, value) => updateField(blockId, key, value)}
          />
        </div>
      )}

      {/* 列表项选择栏 */}
      <div className="border-b border-ink-700 px-3 py-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-electric/70">
            <ListTree size={12} />
            {itemLabel}{lang === 'zh' ? '列表' : ' list'} ({items.length})
          </span>
        </div>
        <div className="flex gap-1 overflow-x-auto pb-1">
          {items.map((item, i) => {
            const isSel = item.id === selectedItem?.id;
            return (
              <button
                key={item.id}
                onClick={() => selectItem(item.id)}
                className={`flex flex-shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition ${
                  isSel
                    ? 'bg-brand-500/20 text-electric ring-1 ring-brand-400/50'
                    : 'bg-ink-700 text-slate-400 hover:text-white'
                }`}
                title={itemTitle(item)}
              >
                <span className="h-4 w-4 rounded bg-ink-600 text-center text-[9px] leading-4">{i + 1}</span>
                <span className="max-w-[80px] truncate">{itemTitle(item)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 选中项的操作栏 */}
      {selectedItem && (
        <div className="flex items-center gap-1 border-b border-ink-700 px-3 py-2">
          <button
            onClick={() => moveItem(blockId, selectedItem.id, 'up')}
            disabled={selectedIndex === 0}
            className="flex items-center gap-1 rounded-md bg-ink-700 px-2 py-1 text-[10px] text-slate-300 transition hover:bg-ink-600 disabled:opacity-30 disabled:cursor-not-allowed"
            title={t('common.moveUp') as string}
          >
            <ArrowUp size={12} />
          </button>
          <button
            onClick={() => moveItem(blockId, selectedItem.id, 'down')}
            disabled={selectedIndex === items.length - 1}
            className="flex items-center gap-1 rounded-md bg-ink-700 px-2 py-1 text-[10px] text-slate-300 transition hover:bg-ink-600 disabled:opacity-30 disabled:cursor-not-allowed"
            title={t('common.moveDown') as string}
          >
            <ArrowDown size={12} />
          </button>
          <span className="ml-1 text-[10px] text-slate-500">{lang === 'zh' ? `第 ${selectedIndex + 1}/${items.length} 条` : `${selectedIndex + 1}/${items.length}`}</span>
          <div className="ml-auto">
            <button
              onClick={() => {
                if (confirm(lang === 'zh' ? `确认删除「${itemTitle(selectedItem)}」？` : `Delete "${itemTitle(selectedItem)}"?`)) {
                  deleteItem(blockId, selectedItem.id);
                }
              }}
              className="flex items-center gap-1 rounded-md bg-red-500/15 px-2 py-1 text-[10px] font-medium text-red-400 transition hover:bg-red-500/25"
              title={t('common.delete') as string}
            >
              <Trash2 size={12} />
              <span>{t('common.delete')}</span>
            </button>
          </div>
        </div>
      )}

      {/* 字段编辑区 */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {selectedItem ? (
          <FieldGroup
            fields={selectedItem.fields}
            onChange={(key, value) => updateItemField(blockId, selectedItem.id, key, value)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            {lang === 'zh' ? `暂无${itemLabel}，点击下方新增` : `No ${itemLabel} yet, click below to add`}
          </div>
        )}
      </div>

      {/* 底部新增按钮 */}
      <div className="border-t border-ink-700 p-3">
        <button
          onClick={() => addItem(blockId)}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-brand-400/50 py-2 text-xs font-semibold text-brand-400 transition hover:bg-brand-500/10 hover:border-brand-400"
        >
          <Plus size={14} />
          {t('common.add')}{itemLabel}
        </button>
      </div>
    </div>
  );
}

export function EditorPanel() {
  const { t, lang } = useI18n();
  const { blocks, selectedBlockId, selectBlock, updateField, resetToPublished, isDirty } = useContentStore();
  const [livePreview, setLivePreview] = useState(true);

  const selectedBlock = blocks.find((b) => b.id === selectedBlockId);
  const isListBlock = selectedBlock && selectedBlock.items && selectedBlock.itemLabel;

  return (
    <AnimatePresence>
      {selectedBlock && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="flex w-[380px] flex-col border-l border-ink-700 bg-ink-800 shadow-2xl"
        >
          {/* 面板头部 */}
          <div className="flex items-center justify-between border-b border-ink-700 px-5 py-4">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-electric/70">{lang === 'zh' ? '正在编辑' : 'Editing'}</p>
              <h2 className="text-base font-bold text-white">{selectedBlock.title}</h2>
            </div>
            <button
              onClick={() => selectBlock(null)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-ink-700 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* 工具栏 */}
          <div className="flex items-center justify-between border-b border-ink-700 px-5 py-2.5">
            <button
              onClick={() => setLivePreview(!livePreview)}
              className="flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-electric"
            >
              {livePreview ? <Eye size={13} /> : <EyeOff size={13} />}
              <span>{livePreview ? t('common.preview') : (lang === 'zh' ? '预览已关闭' : 'Preview off')}</span>
            </button>
            {isDirty && (
              <button
                onClick={resetToPublished}
                className="flex items-center gap-1.5 text-xs text-ember transition hover:text-ember/80"
              >
                <RotateCcw size={12} />
                <span>{t('common.discard')}</span>
              </button>
            )}
          </div>

          {/* 内容区：列表型 vs 普通型 */}
          {isListBlock ? (
            <ItemManager blockId={selectedBlock.id} itemLabel={selectedBlock.itemLabel!} />
          ) : (
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {/* 区块级字段 */}
              {selectedBlock.fields.length > 0 && (
                <FieldGroup
                  fields={selectedBlock.fields}
                  onChange={(key, value) => updateField(selectedBlock.id, key, value)}
                />
              )}
            </div>
          )}

          {/* 底部状态 */}
          <div className="border-t border-ink-700 px-5 py-3">
            <div className="flex items-center gap-2 text-[10px] text-slate-500">
              <span className={`h-1.5 w-1.5 rounded-full ${isDirty ? 'bg-ember animate-pulse' : 'bg-green-400'}`} />
              <span>{isDirty ? (lang === 'zh' ? '有未发布的改动' : 'Unpublished changes') : (lang === 'zh' ? '内容已是最新' : 'Up to date')}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
