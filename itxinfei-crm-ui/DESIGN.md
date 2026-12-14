# 心飞客管 · 设计规范（DESIGN.md）

本文件是 `itxinfei-crm-ui` 的唯一视觉真源。页面只用下面的 token 与组件约定，禁止裸色值、裸间距、裸字号。

## 技术前提

Vue 2.6.12 + vue-cli + Element-UI 2.15，SCSS 编译期主题。Element-UI 2 **没有 CSS 变量**，颜色只能在 `src/assets/styles/element-variables.scss` 里改 SCSS 变量后重新编译，页面样式不得绕过它写色值。

## 令牌真源

`src/assets/styles/element-variables.scss`（主色系）+ `src/assets/styles/variables.scss`（布局与菜单色）+ `src/assets/styles/common.scss`（通用类）。

| 语义 | SCSS 变量 | 值 | 用途 |
|---|---|---|---|
| 品牌主色 | `$--color-primary` | `#05CC95` | 主按钮、选中态、链接 |
| 成功 | `$--color-success` | `#00BE76` | 完成、已成交 |
| 警告 | `$--color-warning` | `#FF9928` | 待跟进、即将超时 |
| 危险 | `$--color-danger` | `#FD7065` | 删除、流失 |
| 信息 | `$--color-info` | `#1E1E1E`（默认） | 中性说明 |
| 菜单文字 | `$menuText` | `#aeb5c4` | 侧栏未选中 |
| 菜单选中 | `$menuActiveText` | `#05CC95` | 侧栏当前项 |
| 基础色组 | `$blue` / `$red` / `$green` / `$yellow` | `#324157` / `#C03639` / `#30B08F` / `#FEC171` | 只用于图表与标签，不用于正文 |

## 间距 / 圆角 / 字号

- 间距只用 4 / 8 / 12 / 16 / 24 / 32；搜索条上下 16，表格与分页之间 16，卡片内边距 24。
- 圆角：按钮与输入框 4（Element 默认），弹窗 4，标签 2。
- 字号：12 辅助 / 13 紧凑 / 14 正文 / 16 区块标题 / 20 关键数值。更大字号必须先在 `variables.scss` 建变量。

## 控件尺寸

- `size="small"` 仅用于表格内操作按钮；表单与搜索条用默认尺寸（32px）。
- 表格默认行高 46，`common.scss` 已统一，不在单页覆盖。

## 组件约定

- **表格**：统一 `el-table` + `el-pagination`；操作列按钮用 `type="text"`，最多三个动作，超出的收进"更多"。
- **弹窗**：统一 `el-dialog`，宽度 640（表单）/ 900（详情）。
- **状态**：客户状态、跟进状态用 `el-tag` 的 success / warning / danger / info 四档，不新造色。
- **五态齐全**：空态（`el-empty`）、加载态（`v-loading`）、错误态、超长文本（`show-overflow-tooltip`）、超多数据（分页）。

## 布局

- 页面骨架：`src/layout`（侧栏 + 顶栏 + `AppMain`）。侧栏宽度默认 200，折叠 64。
- 一级模块：客户线索 `clues`、工作台 `dashboard`、首页看板 `indexHome`、监控 `monitor`、系统管理 `system`、工具 `tool`。
- 断点：`>=1280` 侧栏常显；`<1280` 允许折叠；不做整站重排。

## 禁则

- 不写裸色值（`#xxx` / `rgb()`）；颜色一律走 SCSS 变量或 Element 组件 `type`。
- 不用 `!important`；不新增 `:deep()` 穿透（Vue2 下为 `/deep/` 与 `>>>`，同样禁止新增）。
- 卡片不同时用 `box-shadow` 与 `1px` 描边。
- 不用渐变文字、紫蓝渐变、毛玻璃、emoji 图标、左侧彩色竖条。

## 已知缺口

1. 没有 28 / 32 字号变量，看板大数字只能靠内联样式，改看板前先补；
2. 无独立圆角与阴影变量，全站沿用 Element 默认；
3. `useAnalysisAndIndex.scss` 为单页专用样式，新页面不要往里加，避免越滚越大。