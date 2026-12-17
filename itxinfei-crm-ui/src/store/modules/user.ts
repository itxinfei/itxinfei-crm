/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：登录态 Pinia store（Vuex user 模块迁移，分页组件 queryTable 等行为不变）
 */
import { defineStore } from 'pinia'
import { login, logout, getInfo } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { allSystemNoticeListByStatus } from '@/api/system/noticeCenter'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken(),
    name: '',
    userId: '',
    avatar: '',
    roles: [] as string[],
    permissions: [] as string[],
    // 此value用于更新未读通知中心数量
    value: 0
  }),
  actions: {
    // 登录
    async Login(userInfo: any) {
      const username = userInfo.username.trim()
      const password = userInfo.password
      const code = userInfo.code
      const uuid = userInfo.uuid
      try {
        const res = await login(username, password, code, uuid)
        setToken(res.token)
        this.token = res.token
      } catch (error) {
        throw error
      }
    },

    // 获取用户信息
    async GetInfo() {
      const res = await getInfo()
      const user = res.user
      const avatar = user.avatar == '' || user.avatar == null
        ? new URL('@/assets/images/profile.jpg', import.meta.url).href
        : import.meta.env.VITE_APP_BASE_API + user.avatar
      if (res.roles && res.roles.length > 0) { // 验证返回的roles是否是一个非空数组
        this.roles = res.roles
        this.permissions = res.permissions
      } else {
        this.roles = ['ROLE_DEFAULT']
      }
      this.name = user.userName
      this.userId = user.userId
      this.avatar = avatar
      return res
    },

    // 退出系统
    async LogOut() {
      try {
        await logout(this.token)
      } catch (error) {
        throw error
      }
      this.token = ''
      this.roles = []
      this.permissions = []
      removeToken()
    },

    // 前端 登出
    FedLogOut() {
      this.token = ''
      removeToken()
    },

    // 更新通知中心未读消息数量
    async updateValueNum() {
      const params = { status: 0 }
      const res = await allSystemNoticeListByStatus(params)
      if (res && res.data) {
        this.value = res.data.length
      }
    }
  }
})
