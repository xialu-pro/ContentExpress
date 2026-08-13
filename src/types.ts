// 内容数据类型定义

export type BlockType =
  | 'hero'
  | 'eventInfo'
  | 'agenda'
  | 'speakers'
  | 'partners'
  | 'review';

export type FieldType = 'text' | 'textarea' | 'image' | 'date' | 'select' | 'number';

export interface EditableField {
  key: string;
  label: string;
  type: FieldType;
  value: string;
  options?: string[];
  placeholder?: string;
}

/** 列表型区块中的单条记录 */
export interface EditableItem {
  id: string;
  fields: EditableField[];
}

export interface EditableBlock {
  id: string;
  type: BlockType;
  title: string;
  icon: string; // lucide icon name
  /** 区块级字段（如峰会名称、日期） */
  fields: EditableField[];
  /** 列表项（活动/议程/嘉宾/合作单位支持多条记录增删改查） */
  items?: EditableItem[];
  /** 新建列表项时的字段模板 */
  itemTemplate?: EditableField[];
  /** 列表项的单条记录名称（用于UI展示，如"议程"/"嘉宾"） */
  itemLabel?: string;
}

export interface VersionSnapshot {
  version: number;
  timestamp: string;
  summary: string;
  author: string;
  data: EditableBlock[];
}

let _itemSeq = 100;
export function genItemId(): string {
  _itemSeq += 1;
  return `item-${_itemSeq}-${Date.now().toString(36)}`;
}

/** 从区块或列表项中按 key 取字段值 */
export function fieldValue(fields: EditableField[], key: string): string {
  return fields.find((f) => f.key === key)?.value ?? '';
}

// 图片生成辅助：统一使用平台图床服务
function img(prompt: string, size: 'landscape_16_9' | 'landscape_4_3' | 'square' = 'landscape_16_9'): string {
  return `https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;
}

// 初始数据：基于 openEuler Summit 2025 与 SIG Yuanrong Meetup 杭州站
export const initialBlocks: EditableBlock[] = [
  {
    id: 'block-hero',
    type: 'hero',
    title: '大会 Hero',
    icon: 'Sparkles',
    fields: [
      { key: 'title', label: '大会标题', type: 'text', value: '操作系统大会 & openEuler Summit 2025', placeholder: '输入大会标题' },
      { key: 'subtitle', label: '时间地点', type: 'text', value: '2025年11月14日-15日 · 北京中关村国际创新中心', placeholder: '输入时间地点' },
      { key: 'description', label: '大会介绍', type: 'textarea', value: 'openEuler 开源六载，已全面支持多样性算力，覆盖互联网、金融、运营商等多领域核心应用场景。面向下一个五年，openEuler 将全面聚焦 AI，践行 AI For OS、OS For AI 的理念，开启操作系统变革的全新篇章。', placeholder: '输入大会介绍' },
      { key: 'invitation', label: '邀请语', type: 'textarea', value: '我们诚挚地邀请您莅临大会现场，见证全新一代操作系统的诞生与发布，参与 30+ 场主题演讲与论坛圆桌，参观 1000㎡ 交流区，体验最新技术创新。', placeholder: '输入邀请语' },
      { key: 'ctaText', label: '按钮文案', type: 'text', value: '立即报名', placeholder: '按钮文字' },
      { key: 'imageUrl', label: '背景图URL', type: 'image', value: img('openEuler Summit 2025 tech conference hero banner blue gradient abstract network nodes wide modern Beijing'), placeholder: '背景图地址' },
    ],
  },
  {
    id: 'block-event-info',
    type: 'eventInfo',
    title: '活动详情',
    icon: 'CalendarDays',
    fields: [
      { key: 'title', label: '活动主题', type: 'text', value: 'openEuler SIG Yuanrong Meetup 杭州站：Serverless X 分布式计算，共筑 Agentic AI Infra', placeholder: '输入活动主题' },
      { key: 'status', label: '活动状态', type: 'select', value: '进行中', options: ['即将开始', '进行中', '已结束'], placeholder: '选择活动状态' },
      { key: 'date', label: '活动时间', type: 'text', value: '2026-07-25 14:00-17:30', placeholder: '输入活动时间' },
      { key: 'location', label: '活动地点', type: 'text', value: '杭州市余杭区未来星宸6幢万斯酒店三楼多功能宴会厅', placeholder: '输入活动地点' },
      { key: 'description', label: '活动介绍', type: 'textarea', value: '本期 openEuler SIG Yuanrong Meetup 与大家相约杭州，以“Serverless X 分布式计算，共筑 Agentic AI Infra”为主题，内容涵盖 openYuanrong 项目介绍及 openYuanrong 在多级缓存推理加速、AI Agent 多租安全等方向上的优秀实践。我们期待与您面对面，共同探讨如何通过 openYuanrong 构建下一代 AI 原生基础设施。', placeholder: '输入活动介绍' },
      { key: 'coverUrl', label: '封面图URL', type: 'image', value: img('tech conference audience stage wide banner blue modern openEuler community'), placeholder: '封面图地址' },
    ],
  },
  {
    id: 'block-agenda',
    type: 'agenda',
    title: '活动日程',
    icon: 'ListTree',
    fields: [
      { key: 'event', label: '日程标题', type: 'text', value: '操作系统大会 主论坛日程', placeholder: '日程标题' },
      { key: 'date', label: '日程日期', type: 'date', value: '2025-11-14', placeholder: '日程日期' },
    ],
    itemLabel: '议程',
    items: [
      {
        id: 'ag-1',
        fields: [
          { key: 'sessionTime', label: '议程时间', type: 'text', value: '09:30 - 09:55', placeholder: '如 09:00-09:30' },
          { key: 'sessionTitle', label: '议题标题', type: 'text', value: '大会致辞', placeholder: '议题标题' },
          { key: 'speaker', label: '演讲嘉宾', type: 'text', value: '倪光南、程晓明、杨超斌、邵广禄', placeholder: '嘉宾姓名' },
          { key: 'speakerTitle', label: '嘉宾头衔', type: 'text', value: '中国工程院院士、开放原子开源基金会理事长、华为公司董事、中国电信集团科技委主任', placeholder: '嘉宾头衔' },
          { key: 'location', label: '会场', type: 'text', value: '主会场', placeholder: '会场' },
        ],
      },
      {
        id: 'ag-2',
        fields: [
          { key: 'sessionTime', label: '议程时间', type: 'text', value: '09:55 - 11:05', placeholder: '如 09:00-09:30' },
          { key: 'sessionTitle', label: '议题标题', type: 'text', value: '智跃无界，openEuler 引领 AI 时代操作系统', placeholder: '议题标题' },
          { key: 'speaker', label: '演讲嘉宾', type: 'text', value: '熊伟', placeholder: '嘉宾姓名' },
          { key: 'speakerTitle', label: '嘉宾头衔', type: 'text', value: '开放原子开源基金会 openEuler 委员会主席', placeholder: '嘉宾头衔' },
          { key: 'location', label: '会场', type: 'text', value: '主会场', placeholder: '会场' },
        ],
      },
      {
        id: 'ag-3',
        fields: [
          { key: 'sessionTime', label: '议程时间', type: 'text', value: '11:05 - 11:15', placeholder: '如 09:00-09:30' },
          { key: 'sessionTitle', label: '议题标题', type: 'text', value: '仪式：操作系统实践单位致谢暨 2025 年度 openEuler 领先商业实践', placeholder: '议题标题' },
          { key: 'speaker', label: '演讲嘉宾', type: 'text', value: '领先商业实践用户代表', placeholder: '嘉宾姓名' },
          { key: 'speakerTitle', label: '嘉宾头衔', type: 'text', value: '', placeholder: '嘉宾头衔' },
          { key: 'location', label: '会场', type: 'text', value: '主会场', placeholder: '会场' },
        ],
      },
      {
        id: 'ag-4',
        fields: [
          { key: 'sessionTime', label: '议程时间', type: 'text', value: '14:00 - 17:30', placeholder: '如 09:00-09:30' },
          { key: 'sessionTitle', label: '议题标题', type: 'text', value: '分论坛：科教创新', placeholder: '议题标题' },
          { key: 'speaker', label: '演讲嘉宾', type: 'text', value: '杜冬冬、卢俊', placeholder: '嘉宾姓名' },
          { key: 'speakerTitle', label: '嘉宾头衔', type: 'text', value: '上海交通大学助理教授、中国科学院广州生物医药与健康研究院正高级工程师', placeholder: '嘉宾头衔' },
          { key: 'location', label: '会场', type: 'text', value: '分论坛 A', placeholder: '会场' },
        ],
      },
    ],
    itemTemplate: [
      { key: 'sessionTime', label: '议程时间', type: 'text', value: '', placeholder: '如 09:00-09:30' },
      { key: 'sessionTitle', label: '议题标题', type: 'text', value: '', placeholder: '议题标题' },
      { key: 'speaker', label: '演讲嘉宾', type: 'text', value: '', placeholder: '嘉宾姓名' },
      { key: 'speakerTitle', label: '嘉宾头衔', type: 'text', value: '', placeholder: '嘉宾头衔' },
      { key: 'location', label: '会场', type: 'text', value: '', placeholder: '会场' },
    ],
  },
  {
    id: 'block-speakers',
    type: 'speakers',
    title: '活动嘉宾',
    icon: 'Users',
    fields: [
      { key: 'sectionTitle', label: '区块标题', type: 'text', value: '操作系统大会主论坛嘉宾', placeholder: '区块标题' },
    ],
    itemLabel: '嘉宾',
    items: [
      {
        id: 'sp-1',
        fields: [
          { key: 'name', label: '姓名', type: 'text', value: '倪光南', placeholder: '姓名' },
          { key: 'company', label: '单位', type: 'text', value: '中国工程院', placeholder: '单位' },
          { key: 'role', label: '头衔', type: 'text', value: '院士', placeholder: '头衔' },
          { key: 'avatarUrl', label: '头像URL', type: 'image', value: img('professional Chinese senior male tech expert portrait headshot minimal background', 'square'), placeholder: '头像地址' },
        ],
      },
      {
        id: 'sp-2',
        fields: [
          { key: 'name', label: '姓名', type: 'text', value: '程晓明', placeholder: '姓名' },
          { key: 'company', label: '单位', type: 'text', value: '开放原子开源基金会', placeholder: '单位' },
          { key: 'role', label: '头衔', type: 'text', value: '理事长', placeholder: '头衔' },
          { key: 'avatarUrl', label: '头像URL', type: 'image', value: img('professional Chinese male executive portrait headshot minimal background', 'square'), placeholder: '头像地址' },
        ],
      },
      {
        id: 'sp-3',
        fields: [
          { key: 'name', label: '姓名', type: 'text', value: '杨超斌', placeholder: '姓名' },
          { key: 'company', label: '单位', type: 'text', value: '华为公司', placeholder: '单位' },
          { key: 'role', label: '头衔', type: 'text', value: '董事、ICT BG CEO', placeholder: '头衔' },
          { key: 'avatarUrl', label: '头像URL', type: 'image', value: img('professional Chinese male tech executive portrait headshot minimal background', 'square'), placeholder: '头像地址' },
        ],
      },
      {
        id: 'sp-4',
        fields: [
          { key: 'name', label: '姓名', type: 'text', value: '熊伟', placeholder: '姓名' },
          { key: 'company', label: '单位', type: 'text', value: '开放原子开源基金会', placeholder: '单位' },
          { key: 'role', label: '头衔', type: 'text', value: 'openEuler 委员会主席', placeholder: '头衔' },
          { key: 'avatarUrl', label: '头像URL', type: 'image', value: img('professional Chinese male open source community leader portrait headshot minimal background', 'square'), placeholder: '头像地址' },
        ],
      },
      {
        id: 'sp-5',
        fields: [
          { key: 'name', label: '姓名', type: 'text', value: 'Andrew Wafaa', placeholder: '姓名' },
          { key: 'company', label: '单位', type: 'text', value: 'Arm', placeholder: '单位' },
          { key: 'role', label: '头衔', type: 'text', value: 'Senior Director Software Communities & Fellow', placeholder: '头衔' },
          { key: 'avatarUrl', label: '头像URL', type: 'image', value: img('professional Western male tech director portrait headshot minimal background', 'square'), placeholder: '头像地址' },
        ],
      },
      {
        id: 'sp-6',
        fields: [
          { key: 'name', label: '姓名', type: 'text', value: '胡欣蔚', placeholder: '姓名' },
          { key: 'company', label: '单位', type: 'text', value: 'openEuler 技术委员会', placeholder: '单位' },
          { key: 'role', label: '头衔', type: 'text', value: '主席', placeholder: '头衔' },
          { key: 'avatarUrl', label: '头像URL', type: 'image', value: img('professional Chinese male tech architect portrait headshot minimal background', 'square'), placeholder: '头像地址' },
        ],
      },
    ],
    itemTemplate: [
      { key: 'name', label: '姓名', type: 'text', value: '', placeholder: '姓名' },
      { key: 'company', label: '单位', type: 'text', value: '', placeholder: '单位' },
      { key: 'role', label: '头衔', type: 'text', value: '', placeholder: '头衔' },
      { key: 'avatarUrl', label: '头像URL', type: 'image', value: img('professional tech expert portrait headshot minimal background', 'square'), placeholder: '头像地址' },
    ],
  },
  {
    id: 'block-partners',
    type: 'partners',
    title: '共建单位',
    icon: 'Building2',
    fields: [
      { key: 'sectionTitle', label: '区块标题', type: 'text', value: '共建单位', placeholder: '区块标题' },
    ],
    itemLabel: '合作单位',
    items: [
      {
        id: 'pt-1',
        fields: [
          { key: 'name', label: '单位名称', type: 'text', value: 'openEuler 社区', placeholder: '单位名称' },
          { key: 'category', label: '合作类型', type: 'select', value: '主办方', options: ['主办方', '联合主办方', '协办方', '支持方'], placeholder: '合作类型' },
          { key: 'logoUrl', label: 'Logo URL', type: 'image', value: img('openEuler open source community logo blue minimal text', 'square'), placeholder: 'Logo 地址' },
        ],
      },
      {
        id: 'pt-2',
        fields: [
          { key: 'name', label: '单位名称', type: 'text', value: '华为', placeholder: '单位名称' },
          { key: 'category', label: '合作类型', type: 'select', value: '联合主办方', options: ['主办方', '联合主办方', '协办方', '支持方'], placeholder: '合作类型' },
          { key: 'logoUrl', label: 'Logo URL', type: 'image', value: img('Huawei technology company logo red minimal', 'square'), placeholder: 'Logo 地址' },
        ],
      },
      {
        id: 'pt-3',
        fields: [
          { key: 'name', label: '单位名称', type: 'text', value: '麒麟软件', placeholder: '单位名称' },
          { key: 'category', label: '合作类型', type: 'select', value: '联合主办方', options: ['主办方', '联合主办方', '协办方', '支持方'], placeholder: '合作类型' },
          { key: 'logoUrl', label: 'Logo URL', type: 'image', value: img('Kylinsoft Chinese software company logo blue minimal', 'square'), placeholder: 'Logo 地址' },
        ],
      },
      {
        id: 'pt-4',
        fields: [
          { key: 'name', label: '单位名称', type: 'text', value: '麒麟信安', placeholder: '单位名称' },
          { key: 'category', label: '合作类型', type: 'select', value: '协办方', options: ['主办方', '联合主办方', '协办方', '支持方'], placeholder: '合作类型' },
          { key: 'logoUrl', label: 'Logo URL', type: 'image', value: img('Chinese cybersecurity company logo green minimal', 'square'), placeholder: 'Logo 地址' },
        ],
      },
      {
        id: 'pt-5',
        fields: [
          { key: 'name', label: '单位名称', type: 'text', value: '宝兰德', placeholder: '单位名称' },
          { key: 'category', label: '合作类型', type: 'select', value: '支持方', options: ['主办方', '联合主办方', '协办方', '支持方'], placeholder: '合作类型' },
          { key: 'logoUrl', label: 'Logo URL', type: 'image', value: img('Chinese middleware software company logo blue minimal', 'square'), placeholder: 'Logo 地址' },
        ],
      },
    ],
    itemTemplate: [
      { key: 'name', label: '单位名称', type: 'text', value: '', placeholder: '单位名称' },
      { key: 'category', label: '合作类型', type: 'select', value: '支持方', options: ['主办方', '联合主办方', '协办方', '支持方'], placeholder: '合作类型' },
      { key: 'logoUrl', label: 'Logo URL', type: 'image', value: img('company logo placeholder minimal blue', 'square'), placeholder: 'Logo 地址' },
    ],
  },
  {
    id: 'block-review',
    type: 'review',
    title: '精彩回顾',
    icon: 'PlayCircle',
    fields: [
      { key: 'sectionTitle', label: '区块标题', type: 'text', value: '精彩回顾', placeholder: '区块标题' },
      { key: 'description', label: '区块描述', type: 'textarea', value: '回顾往届 openEuler Summit 的精彩瞬间，感受开源社区的创新活力与全球影响力。', placeholder: '区块描述' },
      { key: 'coverUrl', label: '回顾封面URL', type: 'image', value: img('openEuler Summit conference crowd audience stage wide panoramic technology event', 'landscape_16_9'), placeholder: '回顾封面地址' },
      { key: 'linkText', label: '链接文案', type: 'text', value: '查看往届回顾', placeholder: '链接文案' },
      { key: 'linkUrl', label: '链接地址', type: 'text', value: 'https://www.openeuler.org/zh/interaction/summit-list/', placeholder: '链接地址' },
    ],
  },
];
