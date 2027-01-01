 /**
 * 角色权限处理
 * Copyright (c) 2026 itxinfei（心飞为你飞）
 */
import store from '@/store'

export default {
  mounted(el: any, binding: any) {
    const { value } = binding
    const super_admin = 'admin'
    const roles = store.getters && store.getters.roles

    if (value && value instanceof Array && value.length > 0) {
      const roleFlag = value

      const hasRoles = roles.some((role: string) => {
        return super_admin === role || roleFlag.includes(role)
      })

      if (!hasRoles) {
        el.parentNode && el.parentNode.removeChild(el)
      }
    } else {
      throw new Error('请设置角色权限标签值"')
    }
  }
}
