/// <reference types="vite/client" />

// 旧代码大量使用 process.env.*，Vite 构建下统一由 vite.config define 注入，
// 这里兜底声明避免 vue-tsc 存量报错雪崩（存量错记录在案，不硬修）。
declare const process: {
  env: {
    NODE_ENV: string
    VUE_APP_BASE_API: string
    VUE_APP_BASE_API_URL: string
  }
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
