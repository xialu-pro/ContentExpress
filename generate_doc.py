# -*- coding: utf-8 -*-
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_ALIGN_VERTICAL
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

doc = Document()

# 设置默认字体
style = doc.styles['Normal']
style.font.name = 'Microsoft YaHei'
style.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
style.font.size = Pt(10.5)

# ============ 标题 ============
title = doc.add_heading('', level=0)
run = title.add_run('设计部门 SKILL / AGENT 规划方案')
run.font.name = 'Microsoft YaHei'
run.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
run.font.size = Pt(22)
run.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# 副标题
sub = doc.add_paragraph()
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub_run = sub.add_run('面向计算业务、生态体验（鲲鹏/昇腾/欧拉/openGauss）及运维管理软件设计')
sub_run.font.size = Pt(11)
sub_run.font.color.rgb = RGBColor(0x70, 0x70, 0x70)
sub_run.italic = True

doc.add_paragraph()

# ============ 一、整体能力地图 ============
h1 = doc.add_heading('', level=1)
r = h1.add_run('一、整体能力地图')
r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
r.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)

doc.add_paragraph('按工作流划分为四个阶段，每个阶段沉淀相应的 SKILL（可复用能力包）与 AGENT（自动化智能体）。')

# 表格
table = doc.add_table(rows=1, cols=3)
table.style = 'Light Grid Accent 1'
hdr = table.rows[0].cells
hdr[0].text = '阶段'
hdr[1].text = 'SKILL（人工调用，半自动）'
hdr[2].text = 'AGENT（自动触发，全自动）'

rows = [
    ('调研洞察', '竞品分析、用户访谈整理、生态体验评测', '调研情报聚合 Agent'),
    ('设计生产', '设计规范生成、组件文档、设计 Token、无障碍审查', '设计资产管家 Agent'),
    ('交付协作', '交付物生成、切图标注、设计走查', '设计走查 Agent'),
    ('上线验收', '验收清单、上线 CheckList、体验回归', '上线巡检 Agent'),
]
for row in rows:
    cells = table.add_row().cells
    cells[0].text = row[0]
    cells[1].text = row[1]
    cells[2].text = row[2]

for row in table.rows:
    for cell in row.cells:
        for p in cell.paragraphs:
            for run in p.runs:
                run.font.size = Pt(10)
                run.font.name = 'Microsoft YaHei'
                run.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')

doc.add_paragraph()

# ============ 二、SKILL 详细规划 ============
h2 = doc.add_heading('', level=1)
r = h2.add_run('二、SKILL 详细规划（8 个核心 Skill）')
r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
r.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)

skills = [
    ('1. 竞品调研分析 Skill', [
        ('用途', '输入竞品清单/链接，自动产出竞品矩阵 + 体验优劣势 + 设计机会点'),
        ('输入', '竞品名称、维度（信息架构/交互/视觉/生态体验）'),
        ('输出', '结构化竞品报告（Markdown + 表格）'),
        ('适用场景', '计算业务新模块立项、运维平台改版'),
    ]),
    ('2. 用户访谈纪要 Skill', [
        ('用途', '访谈录音/文字稿 → 自动提炼痛点、需求、Quotes、画像'),
        ('输出', '访谈洞察卡 + 需求池（含优先级建议）'),
        ('适用场景', '开发者/运维工程师生态体验调研'),
    ]),
    ('3. 生态体验评测 Skill（部门特色）', [
        ('用途', '针对鲲鹏/昇腾/欧拉/openGauss 的开发者旅程做体验评分'),
        ('内置评测维度', '上手成本、文档质量、工具链顺滑度、社区体验、性能感知'),
        ('输出', '体验评分卡 + 短板定位 + 改进建议'),
        ('价值', '把"生态体验"这种模糊感知变成可量化指标'),
    ]),
    ('4. 设计规范生成 Skill', [
        ('用途', '输入设计稿/截图 → 输出规范文档（Color/Typography/Spacing/Component）'),
        ('输出', '可直接交付前端的 Design Token JSON + 规范 MD 文档'),
        ('与现有组件库打通', '输出格式对齐部门组件库 schema'),
    ]),
    ('5. 组件文档 Skill', [
        ('用途', '输入组件设计稿 → 输出 API 文档、用法示例、Props 表、Do/Don\'t'),
        ('价值', '解决"设计稿与文档不同步"的老问题'),
    ]),
    ('6. 设计 Token 管理 Skill', [
        ('用途', '统一管理多端（Web/桌面端运维软件）Token，支持版本化、差异对比、产物导出（CSS Variables / SCSS / Tailwind Config）'),
        ('适用场景', '鲲鹏/昇腾多产品线一致性问题'),
    ]),
    ('7. 无障碍审查 Skill', [
        ('用途', '输入设计稿/页面 → 输出 WCAG 2.2 合规检查报告（对比度、焦点、文字大小等）'),
        ('价值', '开源生态面向全球开发者，无障碍是硬要求'),
    ]),
    ('8. 设计稿走查 Skill', [
        ('用途', '设计稿 vs 实现页面自动对比走查'),
        ('输出', '差异清单 + 截图标注 + 严重等级'),
    ]),
]

for name, items in skills:
    h = doc.add_heading('', level=2)
    r = h.add_run(name)
    r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    r.font.color.rgb = RGBColor(0x2E, 0x5C, 0x8A)
    for label, content in items:
        p = doc.add_paragraph()
        run_label = p.add_run(f'【{label}】')
        run_label.bold = True
        run_label.font.size = Pt(10.5)
        run_label.font.name = 'Microsoft YaHei'
        run_label.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
        run_content = p.add_run(' ' + content)
        run_content.font.size = Pt(10.5)
        run_content.font.name = 'Microsoft YaHei'
        run_content.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')

# ============ 三、AGENT 详细规划 ============
h3 = doc.add_heading('', level=1)
r = h3.add_run('三、AGENT 详细规划（4 个核心 Agent）')
r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
r.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)

agents = [
    ('1. 调研情报聚合 Agent（自动）', [
        ('触发', '每周/每双周定时'),
        ('职责', '聚合鲲鹏/昇腾/欧拉/openGauss 社区动态、用户反馈、Issue、论坛讨论 → 自动生成《生态体验周报》'),
        ('价值', '把分散的生态信号收敛为设计决策输入'),
    ]),
    ('2. 设计资产管家 Agent', [
        ('触发', '设计稿/组件库更新'),
        ('职责', '自动校验资产命名规范、Token 一致性、组件覆盖率、冗余组件识别'),
        ('输出', '资产健康度看板 + 待清理清单'),
    ]),
    ('3. 设计走查 Agent（人机协同）', [
        ('触发', '开发提测时'),
        ('职责', '拉取设计稿 + 实现 URL → 自动像素级对比 → 输出走查报告 → 推送至缺陷系统'),
        ('价值', '替代人工走查第一轮，设计师只处理疑难差异'),
    ]),
    ('4. 上线巡检 Agent', [
        ('触发', '上线前/上线后'),
        ('职责', '按上线 CheckList 自动核验（埋点、空状态、异常态、无障碍、多分辨率） → 生成体验回归报告'),
        ('价值', '杜绝"设计上线后体验滑坡"'),
    ]),
]

for name, items in agents:
    h = doc.add_heading('', level=2)
    r = h.add_run(name)
    r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    r.font.color.rgb = RGBColor(0x2E, 0x5C, 0x8A)
    for label, content in items:
        p = doc.add_paragraph()
        run_label = p.add_run(f'【{label}】')
        run_label.bold = True
        run_label.font.size = Pt(10.5)
        run_label.font.name = 'Microsoft YaHei'
        run_label.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
        run_content = p.add_run(' ' + content)
        run_content.font.size = Pt(10.5)
        run_content.font.name = 'Microsoft YaHei'
        run_content.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')

# ============ 四、建设路径 ============
h4 = doc.add_heading('', level=1)
r = h4.add_run('四、建设路径（分三阶段）')
r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
r.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)

phases = [
    ('阶段一：筑基（0-2 个月）', '目标：跑通 1 条主线 + 3 个高频 Skill', [
        '先落地：竞品调研 Skill、用户访谈纪要 Skill、设计规范生成 Skill',
        '选 1 个产品线（建议选运维管理软件，场景明确）做试点',
        '沉淀 Skill 模板标准（输入/输出/校验规范）',
    ]),
    ('阶段二：织网（2-4 个月）', '目标：补全 8 个 Skill + 上线 2 个 Agent', [
        '补齐生态体验评测、设计 Token、无障碍、走查 Skill',
        '上线调研情报聚合 Agent、设计走查 Agent',
        '建立设计资产知识库（喂给后续 Agent 的语料）',
    ]),
    ('阶段三：成势（4-6 个月）', '目标：4 个 Agent 全运转 + 规模化', [
        '上线设计资产管家、上线巡检 Agent',
        '覆盖鲲鹏/昇腾/欧拉/openGauss 全生态产品线',
        '形成部门"设计智能体平台"，对外可输出能力',
    ]),
]

for name, goal, items in phases:
    h = doc.add_heading('', level=2)
    r = h.add_run(name)
    r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    r.font.color.rgb = RGBColor(0x2E, 0x5C, 0x8A)
    p = doc.add_paragraph()
    run = p.add_run(goal)
    run.italic = True
    run.font.color.rgb = RGBColor(0x70, 0x70, 0x70)
    run.font.name = 'Microsoft YaHei'; run.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    for item in items:
        doc.add_paragraph(item, style='List Bullet')

# ============ 五、关键建设原则 ============
h5 = doc.add_heading('', level=1)
r = h5.add_run('五、关键建设原则')
r.font.name = 'Microsoft YaHei'; r.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
r.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)

principles = [
    ('Skill 先于 Agent', 'Skill 是"人 + AI"协同，落地快、可控；Agent 是"AI 自动"，依赖 Skill 成熟度，后置建设。'),
    ('生态特色优先', '把"生态体验评测"做成部门独有能力，这是通用 AI 工具给不了的差异化价值。'),
    ('语料即资产', '调研报告、设计规范、走查记录都要结构化沉淀，这是 Agent 越用越准的燃料。'),
    ('人机边界清晰', 'Agent 负责"重复、可枚举、有标准"的事；设计师专注"判断、创意、决策"的事。'),
]

for i, (title_p, content_p) in enumerate(principles, 1):
    p = doc.add_paragraph()
    run_num = p.add_run(f'{i}. ')
    run_num.bold = True
    run_num.font.size = Pt(11)
    run_num.font.name = 'Microsoft YaHei'; run_num.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    run_title = p.add_run(title_p + '：')
    run_title.bold = True
    run_title.font.size = Pt(11)
    run_title.font.name = 'Microsoft YaHei'; run_title.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    run_content = p.add_run(content_p)
    run_content.font.size = Pt(10.5)
    run_content.font.name = 'Microsoft YaHei'; run_content.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')

# ============ 结尾 ============
doc.add_paragraph()
end_p = doc.add_paragraph()
end_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
end_run = end_p.add_run('—— 待选定 SKILL 后，将输出含输入模板/输出 Schema/提示词框架/校验规则/集成方式/验收标准的可落地详细规格 ——')
end_run.italic = True
end_run.font.size = Pt(9)
end_run.font.color.rgb = RGBColor(0x90, 0x90, 0x90)
end_run.font.name = 'Microsoft YaHei'; end_run.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')

# 保存
output_path = '/Users/xialu/Desktop/trae project/others question/设计部门_SKILL_AGENT_规划方案.docx'
doc.save(output_path)
print(f'文档已生成：{output_path}')
