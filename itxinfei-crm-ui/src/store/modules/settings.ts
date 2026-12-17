/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：布局设置 Pinia store（Vuex settings 模块迁移，SCSS 变量改为 CSS 变量读取）
 */
import { defineStore } from 'pinia'
import defaultSettings from '@/settings'

const { sideTheme, showSettings, tagsView, fixedHeader, sidebarLogo } = defaultSettings

// element-ui 时代 SCSS :export 注入的 theme，迁移后改为运行时 CSS 变量读取
const theme = getComputedStyle(document.documentElement)
  .getPropertyValue('--el-color-primary')
  .trim() || '#05cc95'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    theme,
    sideTheme: sideTheme,
    showSettings: showSettings,
    tagsView: tagsView,
    fixedHeader: fixedHeader,
    sidebarLogo: sidebarLogo
  }),
  actions: {
    changeSetting({ key, value }: { key: string; value: any }) {
      if (key in this) {
        (this as any)[key] = value
      }
    }
  }
})
