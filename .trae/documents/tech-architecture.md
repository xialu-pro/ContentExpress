## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端应用 (React + Vite)"]
        UI["主工作台 UI"]
        Preview["官网预览引擎"]
        Editor["动态表单编辑器"]
        Pipeline["发布流水线动画"]
        History["版本历史管理"]
    end

    subgraph State["状态层 (Zustand)"]
        Store["内容状态 Store"]
        Schema["内容 Schema 定义"]
    end

    subgraph Data["数据层 (内存 Mock)"]
        ContentDB["内容数据 (JSON)"]
        Versions["版本快照数组"]
    end

    UI --> Preview
    UI --> Editor
    UI --> Pipeline
    UI --> History
    Preview --> Store
    Editor --> Store
    Pipeline --> Store
    History --> Store
    Store --> Schema
    Store --> ContentDB
    Store --> Versions
```

## 2. 技术说明
- 前端：React@18 + TailwindCSS@3 + Vite
- 初始化工具：vite-init (react-ts 模板)
- 状态管理：Zustand（轻量，适合 Demo）
- 动画：Framer Motion（编辑面板滑入、发布流水线动效）
- 图标：Lucide React
- 后端：无（纯前端 Demo，数据存内存，发布流程用定时器模拟）
- 数据库：无（Mock JSON 数据）

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 主工作台（官网预览 + 编辑面板 + 发布流水线） |

单页应用，无额外路由。

## 4. 数据模型

### 4.1 内容数据结构
```typescript
// 可编辑区块类型
type BlockType = 'banner' | 'activity' | 'agenda' | 'release' | 'organization';

// 单个可编辑字段
interface EditableField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'image' | 'date' | 'select' | 'list';
  value: any;
  options?: string[]; // for select
}

// 一个可编辑区块
interface EditableBlock {
  id: string;
  type: BlockType;
  title: string;
  fields: EditableField[];
}

// 版本快照
interface VersionSnapshot {
  version: number;
  timestamp: string;
  summary: string;
  data: EditableBlock[];
}
```

### 4.2 初始 Mock 数据
预置 openEuler 官网 5 类可编辑区块的初始内容（Banner 标题/图片、活动信息、峰会议程、发行版版本、组织结构），存于内存。

## 5. 无后端架构
纯前端 Demo，发布流程通过 `setTimeout` 模拟审核/构建/部署的阶段性延迟，营造真实上线体验。
