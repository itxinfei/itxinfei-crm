/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：应用入口（Vue3：createApp + pinia + element-plus 全量注册，Options API 组件继续使用）
 */
import { createApp } from 'vue'
import Cookies from 'js-cookie'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './assets/styles/theme-bridge.css' // 原 element-variables.scss 编译期主题改为 CSS 变量桥
import '@/assets/styles/index.scss' // global css
import '@/assets/styles/common.scss' // common css
import '@/assets/iconfont/iconfont.css'
import 'virtual:svg-icons-register' // svg sprite（替代 require.context + svg-sprite-loader）
import App from './App.vue'
import router from './router'
import { store, pinia } from './store'
import permission from './directive/permission'

import { getDicts } from '@/api/system/dict/data'
import { getConfigKey } from '@/api/system/config'
import { parseTime, resetForm, addDateRange, selectDictLabel, selectDictLabels, download, handleTree } from '@/utils/common'
import Pagination from '@/components/Pagination/index.vue'
import Empty from '@/components/Empty/index.vue'
// 自定义表格工具扩展
import RightToolbar from '@/components/RightToolbar/index.vue'
import SvgIcon from '@/components/SvgIcon/index.vue'
// 日期工具
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
dayjs.locale('zh-cn')

const app = createApp(App)

app.use(pinia)
app.use(store)
app.use(router)
app.use(ElementPlus, {
  size: (Cookies.get('size') as any) || 'default' // 原 medium 在 Element Plus 即默认档
})

// 全局方法挂载（原 Vue.prototype，Options API 组件 this.xxx 不受影响）
app.config.globalProperties.getDicts = getDicts
app.config.globalProperties.getConfigKey = getConfigKey
app.config.globalProperties.parseTime = parseTime
app.config.globalProperties.resetForm = resetForm
app.config.globalProperties.addDateRange = addDateRange
app.config.globalProperties.selectDictLabel = selectDictLabel
app.config.globalProperties.selectDictLabels = selectDictLabels
app.config.globalProperties.download = download
app.config.globalProperties.handleTree = handleTree
app.config.globalProperties.msgSuccess = function (this: any, msg: string) {
  this.$message({ showClose: true, message: msg, type: 'success' })
}
app.config.globalProperties.msgError = function (this: any, msg: string) {
  this.$message({ showClose: true, message: msg, type: 'error' })
}
app.config.globalProperties.msgInfo = function (this: any, msg: string) {
  this.$message.info(msg)
}

// 全局组件挂载
app.component('Pagination', Pagination)
app.component('Empty', Empty)
app.component('RightToolbar', RightToolbar)
app.component('svg-icon', SvgIcon)

app.use(permission)

app.mount('#app')
