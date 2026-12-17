/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：Vite 构建配置（Vue3 定版基线：vite 8.4.1 + plugin-vue 6.x）
 */
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { createSvgIconsPlugin, svgIconColors } from 'vite-plugin-svg-icons-ng'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig(({ mode }: any): any => {
  const env = loadEnv(mode, __dirname)
  return {
    // 与 vue.config.js 的 publicPath 对齐：/、/stage-api、/prod-api 三档
    base: '/',
    // 旧代码大量 process.env.VUE_APP_*：Vite 下垫成常量，.js 文件零改动
    define: {
      'process.env.VUE_APP_BASE_API': JSON.stringify(env.VITE_APP_BASE_API || '/dev-api'),
      'process.env.VUE_APP_BASE_API_URL': JSON.stringify(env.VITE_APP_BASE_API_URL || ''),
      'process.env.NODE_ENV': JSON.stringify(env.VITE_APP_ENV || mode)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      },
      // vue-cli（webpack）自动补全的扩展名：rolldown 不补，.vue/.js 兄弟文件导入要显式声明
      extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json', '.vue', '.scss']
    },
    plugins: [
      vue(),
      // 工具生成器（tool/build）页的 JSX 渲染依赖 vue-jsx
      vueJsx(),
      // svg-sprite-loader 的 Vite 替代品：symbolId 与原 webpack 配置一致（icon-[name]）
      createSvgIconsPlugin({
        iconDirs: [path.resolve(__dirname, 'src/assets/icons/svg')],
        symbolId: 'icon-[name]'
      })
    ],
    css: {
      preprocessorOptions: {
        scss: {
          // 旧 scss 语法（除法 / 等）保持兼容，@import 绝对路径写法继续可用
          api: 'modern-compiler'
        }
      }
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_PORT) || 80,
      open: false,
      proxy: {
        // 与 vue.config.js 的 devServer.proxy 对齐：按环境变量切后端
        [env.VITE_APP_BASE_API || '/dev-api']: {
          target: env.VITE_API_TARGET || 'http://localhost:8080',
          changeOrigin: true,
          rewrite: (p: string) => p.replace(new RegExp('^' + (env.VITE_APP_BASE_API || '/dev-api')), '')
        }
      }
    },
    build: {
      outDir: 'dist',
      assetsDir: 'static',
      sourcemap: false,
      chunkSizeWarningLimit: 3000
    }
  }
})
