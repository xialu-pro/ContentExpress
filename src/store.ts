import { create } from 'zustand';
import { initialBlocks, genItemId, type EditableBlock, type EditableField, type VersionSnapshot } from './types';

export type PublishStatus = 'idle' | 'draft' | 'reviewing' | 'building' | 'deploying' | 'published';

interface ContentState {
  // 内容数据
  blocks: EditableBlock[];
  // 当前选中的区块ID
  selectedBlockId: string | null;
  // 当前选中的列表项ID（区块内）
  selectedItemId: string | null;
  // 发布状态
  publishStatus: PublishStatus;
  // 当前版本号
  currentVersion: number;
  // 版本历史
  versions: VersionSnapshot[];
  // 是否有未保存的改动
  isDirty: boolean;
  // 是否显示版本历史
  showHistory: boolean;
  // 认证状态
  isLoggedIn: boolean;
  currentUser: string | null;

  // 操作 - 区块级
  selectBlock: (id: string | null) => void;
  updateField: (blockId: string, fieldKey: string, value: string) => void;
  resetToPublished: () => void;
  startPublish: () => void;
  setPublishStatus: (status: PublishStatus) => void;
  finishPublish: () => void;
  toggleHistory: (show?: boolean) => void;
  rollback: (version: number) => void;

  // 操作 - 列表项级（增删改查 + 排序）
  selectItem: (itemId: string | null) => void;
  addItem: (blockId: string) => void;
  deleteItem: (blockId: string, itemId: string) => void;
  updateItemField: (blockId: string, itemId: string, fieldKey: string, value: string) => void;
  moveItem: (blockId: string, itemId: string, direction: 'up' | 'down') => void;

  // 操作 - 认证
  login: (username: string) => void;
  logout: () => void;
}

function markDirty(state: ContentState): Partial<ContentState> {
  return {
    isDirty: true,
    publishStatus: state.publishStatus === 'idle' ? 'draft' : state.publishStatus,
  };
}

export const useContentStore = create<ContentState>((set, get) => ({
  blocks: JSON.parse(JSON.stringify(initialBlocks)),
  selectedBlockId: null,
  selectedItemId: null,
  publishStatus: 'idle',
  currentVersion: 1,
  versions: [
    {
      version: 1,
      timestamp: '2025-10-01 10:00',
      summary: '初始版本 · openEuler 官网内容基线',
      author: '系统',
      data: JSON.parse(JSON.stringify(initialBlocks)),
    },
  ],
  isDirty: false,
  showHistory: false,
  isLoggedIn: false,
  currentUser: null,

  selectBlock: (id) => set({ selectedBlockId: id, selectedItemId: null }),

  selectItem: (itemId) => set({ selectedItemId: itemId }),

  updateField: (blockId, fieldKey, value) =>
    set((state) => ({
      blocks: state.blocks.map((b) =>
        b.id === blockId
          ? { ...b, fields: b.fields.map((f) => (f.key === fieldKey ? { ...f, value } : f)) }
          : b
      ),
      ...markDirty(state),
    })),

  addItem: (blockId) =>
    set((state) => {
      const block = state.blocks.find((b) => b.id === blockId);
      if (!block || !block.itemTemplate) return {};
      const newItem = {
        id: genItemId(),
        fields: block.itemTemplate.map((f) => ({ ...f })),
      };
      return {
        blocks: state.blocks.map((b) =>
          b.id === blockId
            ? { ...b, items: [...(b.items ?? []), newItem] }
            : b
        ),
        selectedItemId: newItem.id,
        ...markDirty(state),
      };
    }),

  deleteItem: (blockId, itemId) =>
    set((state) => {
      const block = state.blocks.find((b) => b.id === blockId);
      const remaining = block?.items?.filter((it) => it.id !== itemId) ?? [];
      // 删除后选中第一条（如有）
      const nextSelected = state.selectedItemId === itemId
        ? (remaining[0]?.id ?? null)
        : state.selectedItemId;
      return {
        blocks: state.blocks.map((b) =>
          b.id === blockId
            ? { ...b, items: remaining }
            : b
        ),
        selectedItemId: nextSelected,
        ...markDirty(state),
      };
    }),

  updateItemField: (blockId, itemId, fieldKey, value) =>
    set((state) => ({
      blocks: state.blocks.map((b) =>
        b.id === blockId
          ? {
              ...b,
              items: b.items?.map((it) =>
                it.id === itemId
                  ? { ...it, fields: it.fields.map((f) => (f.key === fieldKey ? { ...f, value } : f)) }
                  : it
              ),
            }
          : b
      ),
      ...markDirty(state),
    })),

  moveItem: (blockId, itemId, direction) =>
    set((state) => {
      const block = state.blocks.find((b) => b.id === blockId);
      if (!block || !block.items) return {};
      const items = [...block.items];
      const idx = items.findIndex((it) => it.id === itemId);
      if (idx < 0) return {};
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= items.length) return {};
      [items[idx], items[targetIdx]] = [items[targetIdx], items[idx]];
      return {
        blocks: state.blocks.map((b) => (b.id === blockId ? { ...b, items } : b)),
        ...markDirty(state),
      };
    }),

  resetToPublished: () => {
    const lastVersion = get().versions[get().versions.length - 1];
    if (lastVersion) {
      set({
        blocks: JSON.parse(JSON.stringify(lastVersion.data)),
        isDirty: false,
        publishStatus: 'idle',
        selectedBlockId: null,
        selectedItemId: null,
      });
    }
  },

  startPublish: () => set({ publishStatus: 'reviewing' }),

  setPublishStatus: (status) => set({ publishStatus: status }),

  finishPublish: () => {
    const state = get();
    const newVersion: VersionSnapshot = {
      version: state.currentVersion + 1,
      timestamp: new Date().toLocaleString('zh-CN', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit',
      }),
      summary: generateSummary(state.blocks),
      author: '运营 · 王小明',
      data: JSON.parse(JSON.stringify(state.blocks)),
    };
    set({
      currentVersion: newVersion.version,
      versions: [...state.versions, newVersion],
      publishStatus: 'published',
      isDirty: false,
    });
  },

  toggleHistory: (show) =>
    set((state) => ({ showHistory: show !== undefined ? show : !state.showHistory })),

  login: (username) => set({ isLoggedIn: true, currentUser: username }),

  logout: () => set({ isLoggedIn: false, currentUser: null, selectedBlockId: null, selectedItemId: null }),

  rollback: (version) => {
    const snapshot = get().versions.find((v) => v.version === version);
    if (snapshot) {
      set({
        blocks: JSON.parse(JSON.stringify(snapshot.data)),
        isDirty: false,
        publishStatus: 'idle',
        selectedBlockId: null,
        selectedItemId: null,
        showHistory: false,
      });
    }
  },
}));

// 生成版本摘要
function generateSummary(blocks: EditableBlock[]): string {
  const parts = blocks.map((b) => {
    const count = b.items?.length ?? 0;
    return count > 0 ? `${b.title}(${count}条)` : b.title;
  });
  return `更新内容：${parts.join('、')}`;
}

// 辅助：从字段数组取值（供外部组件使用）
export function fieldValue(fields: EditableField[], key: string): string {
  return fields.find((f) => f.key === key)?.value ?? '';
}
