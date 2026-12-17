<template>
  <el-color-picker
    v-model="theme"
    :predefine="['#409EFF', '#1890ff', '#304156','#212121','#11a983', '#13c2c2', '#6959CD', '#f5222d', ]"
    class="theme-picker"
    popper-class="theme-picker-dropdown"
  />
</template>

<script>
// element-ui 时代的运行时换肤靠拉 unpkg 上的 chalk CSS 整段替换；Element Plus 主题即 CSS 变量，
// 迁移后改为直接写 :root 上的 --el-color-primary 系列，视觉行为等价
export default {
  data () {
    return {
      theme: ''
    }
  },
  computed: {
    defaultTheme () {
      return this.$store.state.settings.theme
    }
  },
  watch: {
    defaultTheme: {
      handler (val) {
        this.theme = val
      },
      immediate: true
    },
    async theme (val) {
      if (typeof val !== 'string' || !val) return
      const root = document.documentElement
      root.style.setProperty('--el-color-primary', val)
      for (let i = 1; i <= 9; i++) {
        const ratio = i / 10
        const color = this.tintColor(val.replace('#', ''), ratio)
        root.style.setProperty(`--el-color-primary-light-${i}`, color)
      }
      root.style.setProperty('--el-color-primary-dark-2', this.shadeColor(val.replace('#', ''), 0.2))
      this.$emit('change', val)
    }
  },
  methods: {
    tintColor (color, tint) {
      let red = parseInt(color.slice(0, 2), 16)
      let green = parseInt(color.slice(2, 4), 16)
      let blue = parseInt(color.slice(4, 6), 16)
      if (tint === 0) { // when primary color is in its rgb space
        return `rgb(${red}, ${green}, ${blue})`
      } else {
        red += Math.round(tint * (255 - red))
        green += Math.round(tint * (255 - green))
        blue += Math.round(tint * (255 - blue))
        return `#${this.toHex(red)}${this.toHex(green)}${this.toHex(blue)}`
      }
    },
    shadeColor (color, shade) {
      let red = parseInt(color.slice(0, 2), 16)
      let green = parseInt(color.slice(2, 4), 16)
      let blue = parseInt(color.slice(4, 6), 16)
      red = Math.round((1 - shade) * red)
      green = Math.round((1 - shade) * green)
      blue = Math.round((1 - shade) * blue)
      return `#${this.toHex(red)}${this.toHex(green)}${this.toHex(blue)}`
    },
    toHex (n) {
      const h = n.toString(16)
      return h.length === 1 ? '0' + h : h
    }
  }
}
</script>

<style>
.theme-message,
.theme-picker-dropdown {
  z-index: 99999 !important;
}

.theme-picker .el-color-picker__trigger {
  height: 26px !important;
  width: 26px !important;
  padding: 2px;
}

.theme-picker-dropdown .el-color-dropdown__link-btn {
  display: none;
}
</style>
