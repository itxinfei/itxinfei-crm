/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：路由守卫（element-ui MessageBox → element-plus，addRoutes → addRoute）
 */
import router from './router'
import store from './store'
import { ElMessageBox, ElMessage } from 'element-plus'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { getToken } from '@/utils/auth'

NProgress.configure({ showSpinner: false })

const whiteList = ['/login', '/auth-redirect', '/bind', '/register']

router.beforeEach((to: any, from: any, next: any) => {
  NProgress.start()
  if (getToken()) {
    /* has token*/
    if (to.path === '/login') {
      next({ path: '/' })
      NProgress.done()
    } else {
      if (store.getters.roles.length === 0) {
        // 判断当前用户是否已拉取完user_info信息
        store.dispatch('GetInfo').then(() => {
          store.dispatch('GenerateRoutes').then((accessRoutes: any) => {
            if (accessRoutes && accessRoutes.length > 1) {
              // 根据roles权限生成可访问的路由表
              accessRoutes.forEach((route: any) => router.addRoute(route)) // Vue Router 5：addRoute 逐条注册（替代 addRoutes）
              // 获取第一个动态路由为默认跳转
              next({ ...to, path: accessRoutes[0].children[0].path, replace: true }) // hack方法 确保addRoutes已完成
            } else {
              store.dispatch('LogOut').then(() => {
                ElMessageBox.alert('您的用户暂无权限，请联系平台管理员！', '提示', {
                  confirmButtonText: '确定',
                  callback: (action: any) => {
                    window.location.href = '/login'
                  }
                })
              })
            }
          })
        }).catch((err: any) => {
            store.dispatch('LogOut').then(() => {
              ElMessage.error(err)
              next({ path: '/' })
            })
          })
      } else {
        next()
      }
    }
  } else {
    // 没有token
    if (whiteList.indexOf(to.path) !== -1) {
      // 在免登录白名单，直接进入
      next()
    } else {
      next(`/login?redirect=${to.fullPath}`) // 否则全部重定向到登录页
      NProgress.done()
    }
  }
})

router.afterEach(() => {
  NProgress.done()
})
