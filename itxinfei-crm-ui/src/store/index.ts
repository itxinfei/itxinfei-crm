/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：Pinia 容器 + Vuex 兼容层（Vuex → Pinia 迁移：组件内 this.$store.* 调用零改动）
 */
import { createPinia } from 'pinia'
import { useAppStore } from './modules/app'
import { useUserStore } from './modules/user'
import { useTagsViewStore } from './modules/tagsView'
import { usePermissionStore } from './modules/permission'
import { useSettingsStore } from './modules/settings'

export const pinia = createPinia()

const stores = {
  app: useAppStore(),
  user: useUserStore(),
  tagsView: useTagsViewStore(),
  permission: usePermissionStore(),
  settings: useSettingsStore()
}

// getter 名 → Pinia store 取值（与旧 getters.js 一一对应）
function getterValue(name: string) {
  switch (name) {
    case 'sidebar': return stores.app.sidebar
    case 'size': return stores.app.size
    case 'device': return stores.app.device
    case 'visitedViews': return stores.tagsView.visitedViews
    case 'cachedViews': return stores.tagsView.cachedViews
    case 'token': return stores.user.token
    case 'avatar': return stores.user.avatar
    case 'name': return stores.user.name
    case 'userId': return stores.user.userId
    case 'introduction': return stores.user.userId
    case 'roles': return stores.user.roles
    case 'permissions': return stores.user.permissions
    case 'permission_routes': return stores.permission.routes
    case 'sidebarRouters': return stores.permission.sidebarRouters
    default: return undefined
  }
}

// 组件内 $store.state.app.sidebar 这类链式访问：state 代理到各 Pinia store 实例
const stateProxy = new Proxy({} as any, {
  get(_t, mod: string) {
    return stores[mod]
  }
})

// $store.dispatch('app/toggleSideBar', payload)：命名空间拆分后分发到 Pinia action
function dispatch(name: string, payload?: any) {
  const parts = name.split('/')
  if (parts.length === 2) {
    const action = parts[1].replace(/-([a-z])/g, (m, c) => c.toUpperCase())
    const store = stores[parts[0]]
    const fn = (store as any)[action]
    if (typeof fn === 'function') return fn.call(store, payload)
    console.warn('[store] action not found:', name)
    return Promise.resolve()
  }
  // 无命名空间的旧 action 名映射
  const flatMap: Record<string, any> = {
    Login: () => stores.user.Login(payload),
    GetInfo: () => stores.user.GetInfo(),
    LogOut: () => stores.user.LogOut(),
    FedLogOut: () => stores.user.FedLogOut(),
    GenerateRoutes: () => stores.permission.GenerateRoutes()
  }
  if (flatMap[name]) return flatMap[name]()
  console.warn('[store] dispatch not mapped:', name)
  return Promise.resolve()
}

export const store = {
  get state() {
    return stateProxy
  },
  get getters() {
    return new Proxy({} as any, {
      get(_t, name: string) {
        return getterValue(name)
      }
    })
  },
  dispatch
}

// —— Options API 组件里的 mapGetters/mapState 兼容助手 ——
export function vuexGetters(names: string[]) {
  const obj: Record<string, () => any> = {}
  names.forEach((n) => {
    obj[n] = () => getterValue(n)
  })
  return obj
}

export function vuexMapState(map: Record<string, (state: any) => any> | string[]) {
  const obj: Record<string, () => any> = {}
  if (Array.isArray(map)) {
    // 数组形式（mapState(['settings'])）：state.settings → 整个 module state
    map.forEach((key) => {
      obj[key] = () => stateProxy[key]
    })
    return obj
  }
  Object.keys(map).forEach((key) => {
    obj[key] = () => map[key](stateProxy)
  })
  return obj
}

export default store
