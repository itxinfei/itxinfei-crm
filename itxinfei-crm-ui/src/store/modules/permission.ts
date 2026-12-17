/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：动态路由 Pinia store（Vuex permission 模块迁移，动态路由生成逻辑零改动）
 */
import { defineStore } from 'pinia'
import { constantRoutes } from '@/router'
import { getRouters } from '@/api/menu'
import Layout from '@/layout/index.vue'
import ParentView from '@/components/ParentView/index.vue'

// 遍历后台传来的路由字符串，转换为组件对象
function filterAsyncRouter(asyncRouterMap: any[], lastRouter: any = false, type: boolean = false) {
  return asyncRouterMap.filter((route: any) => {
    if (type && route.children) {
      route.children = filterChildren(route.children)
    }
    if (route.component) {
      // Layout ParentView 组件特殊处理
      if (route.component === 'Layout') {
        route.component = Layout
      } else if (route.component === 'ParentView') {
        route.component = ParentView
      } else {
        route.component = loadView(route.component)
      }
    }
    if (route.children != null && route.children && route.children.length) {
      route.children = filterAsyncRouter(route.children, route, type)
    } else {
      delete route['children']
      delete route['redirect']
    }
    return true
  })
}

function filterChildren(childrenMap: any[], lastRouter: any = false) {
  var children = []
  childrenMap.forEach((el, index) => {
    if (el.children && el.children.length) {
      if (el.component === 'ParentView') {
        el.children.forEach((c: any) => {
          c.path = el.path + '/' + c.path
          if (c.children && c.children.length) {
            children = children.concat(filterChildren(c.children, c))
            return
          }
          children.push(c)
        })
        return
      }
    }
    if (lastRouter) {
      el.path = lastRouter.path + '/' + el.path
    }
    children = children.concat(el)
  })
  return children
}

// Vite 预收集全部视图模块，loadView 按后端返回的组件字符串取对应懒加载函数
// （Vue CLI 的 require([`@/views/${view}`], resolve) 迁移；避免 Rollup 无法静态分析的模板字符串导入）
const viewModules = import.meta.glob('../views/**/*.vue')

export const loadView = (view: string) => {
  return viewModules[`../views/${view}.vue`] || viewModules[`../views/${view}/index.vue`] || (() => Promise.reject(new Error(`视图未找到: ${view}`)))
}

export const usePermissionStore = defineStore('permission', {
  state: () => ({
    routes: [] as any[],
    addRoutes: [] as any[],
    sidebarRouters: [] as any[]
  }),
  actions: {
    // 生成路由
    GenerateRoutes() {
      return new Promise((resolve) => {
        // 向后端请求路由数据
        getRouters().then((res: any) => {
          if (res.data && res.data.length > 0) {
            res.data.forEach((item: any) => {
              if (item.children) {
                if (item.children[0].name === 'Clue') {
                  item.children.push({
                    hidden: true,
                    path: 'clues/details',
                    component: 'clues/clue/details/clues',
                    name: 'CluesDetails',
                    meta: { title: '线索跟进', activeMenu: '/clue' }
                  })
                } else if (item.children[0].name === 'Business') {
                  item.children.push({
                    hidden: true,
                    path: 'business/follow',
                    component: 'clues/business/details/business-follow',
                    name: 'BusinessFollow',
                    meta: { title: '商机跟进', activeMenu: '/business' }
                  })
                  item.children.push({
                    hidden: true,
                    path: 'business/details',
                    component: 'clues/business/details/business',
                    name: 'BusinessDetails',
                    meta: { title: '商机详情', activeMenu: '/business' }
                  })
                } else if (item.children[0].name === 'Contract') {
                  item.children.push({
                    hidden: true,
                    path: 'contract/details',
                    component: 'clues/contract/contract-details',
                    name: 'ContractDetails',
                    meta: { title: '合同详情', activeMenu: '/contract' }
                  })
                }
              }
            })
          }
          const sdata = JSON.parse(JSON.stringify(res.data))
          const rdata = JSON.parse(JSON.stringify(res.data))
          const sidebarRoutes = filterAsyncRouter(sdata)
          const rewriteRoutes = filterAsyncRouter(rdata, false, true)
          rewriteRoutes.push({ path: '*', redirect: '/404', hidden: true })
          this.routes = constantRoutes.concat(rewriteRoutes)
          this.addRoutes = rewriteRoutes
          this.sidebarRouters = constantRoutes.concat(sidebarRoutes)
          resolve(rewriteRoutes)
        })
      })
    }
  }
})
