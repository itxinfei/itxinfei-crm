<script lang="jsx">
// Vue2 functional 组件迁移：Vue3 移除 functional 选项，改为普通组件 + render(h, props) 直接解构 props
export default {
  name: 'MenuItem',
  props: {
    icon: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
  },
  render (h, props) {
    const { icon, title } = props
    const vnodes = []

    if (icon) {
      vnodes.push(<svg-icon icon-class={icon}/>)
    }

    if (title) {
      vnodes.push(<span>{title}</span>)
    }
    return vnodes
  }
}
</script>
