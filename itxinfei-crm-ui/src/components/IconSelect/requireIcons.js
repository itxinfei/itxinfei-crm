// require.context → Vite 的 import.meta.glob（只取文件名清单，不加载模块体）
const modules = import.meta.glob('../../../assets/icons/svg/*.svg', { eager: true })
const re = /\.\/(.*)\.svg$/

const svgIcons = Object.keys(modules).map((i) => {
  return i.match(re)[1]
})

export default svgIcons
