/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：权限指令注册（Vue3：app.directive 替代 Vue.directive，钩子 inserted→mounted）
 */
import hasRole from './hasRole'
import hasPermi from './hasPermi'

export default {
  install(app: any) {
    app.directive('hasRole', hasRole)
    app.directive('hasPermi', hasPermi)
  }
}
