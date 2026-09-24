import { type ReactNode } from 'react';
import { Pencil, Plus } from 'lucide-react';
import { useContentStore } from '../store';
import { useI18n } from '../i18n';

interface EditableWrapperProps {
  blockId: string;
  children: ReactNode;
  className?: string;
  /** 若为列表型区块，传入新增项的名称（如"议程"/"嘉宾"），会在顶部显示快捷新增按钮 */
  addItemLabel?: string;
}

/**
 * 可编辑区块包装器：悬停高亮 + 点击选中 + 列表型区块快捷新增
 */
export function EditableWrapper({ blockId, children, className = '', addItemLabel }: EditableWrapperProps) {
  const { t } = useI18n();
  const selectedBlockId = useContentStore((s) => s.selectedBlockId);
  const selectBlock = useContentStore((s) => s.selectBlock);
  const addItem = useContentStore((s) => s.addItem);
  const isSelected = selectedBlockId === blockId;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectBlock(blockId);
    addItem(blockId);
  };

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        selectBlock(blockId);
      }}
      className={`group relative cursor-pointer rounded-lg transition-all duration-200 ${className} ${
        isSelected
          ? 'ring-2 ring-electric shadow-glow bg-electric/5'
          : 'hover:ring-2 hover:ring-electric/60 hover:shadow-glow-soft hover:bg-electric/[0.03]'
      }`}
    >
      {children}
      {/* 悬停编辑标识 */}
      <div
        className={`absolute -top-3 right-3 flex items-center gap-2 rounded-full bg-ink-800 px-2.5 py-1 text-[10px] font-medium shadow-lg transition-all duration-200 hover:opacity-100 before:absolute before:inset-x-0 before:top-full before:h-3 before:content-[''] ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        onClick={(e) => {
          e.stopPropagation();
          selectBlock(blockId);
        }}
      >
        <span className="flex items-center gap-1 text-electric">
          <Pencil size={10} />
          <span>{t('common.clickToEdit')}</span>
        </span>
        {addItemLabel && (
          <button
            onClick={handleAdd}
            className="flex items-center gap-1 rounded-full bg-brand-500/20 px-2 py-0.5 text-electric transition hover:bg-brand-500/40"
          >
            <Plus size={10} />
            <span>{t('common.add')}{addItemLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
