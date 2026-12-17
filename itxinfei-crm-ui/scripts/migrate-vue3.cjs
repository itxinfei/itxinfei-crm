/**
 * Vue2 → Vue3 机械迁移脚本（一次性工具，迁移完可删）
 * 只处理语法/API 级等价替换，业务逻辑零改动：
 *  1. 空 filters 块删除
 *  2. .sync 修饰符 → v-model / v-model:prop（el-dialog 的 visible.sync → v-model）
 *  3. .native 修饰符删除
 *  4. $listeners → $attrs
 *  5. beforeDestroy/destroyed → beforeUnmount/unmounted
 *  6. slot-scope → v-slot:xxx / scope 拆分
 *  7. size="mini" → size="small"（Element Plus 移除 mini 档）
 *  8. this.$set(a,b,c) → a[b]=c；this.$delete(a,b) → delete a[b]
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'src')

const stats = {}
function bump(k, n = 1) { stats[k] = (stats[k] || 0) + n }

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (/\.(vue|js)$/.test(e.name)) out.push(p)
  }
  return out
}

let files = walk(SRC)
// 跳过已手写的 TS 核心文件
const skip = [/src[\\/]store[\\/]/, /src[\\/]router[\\/]/, /src[\\/]directive[\\/]/, /src[\\/]utils[\\/]request\.ts$/, /src[\\/]main\.ts$/, /src[\\/]permission\.ts$/, /scripts[\\/]/]
let n = 0
for (const file of files) {
  if (skip.some((re) => re.test(file))) continue
  let s = fs.readFileSync(file, 'utf8')
  const orig = s

  // 1. 空 filters 块（含 filters: {} 与 filters: {,} 变体）
  s = s.replace(/[ \t]*filters:\s*\{\s*\},?\r?\n/g, () => { bump('filters-empty'); return '' })

  // 2. .sync：el-dialog 的 :visible.sync → v-model；其余 :x.sync → v-model:x
  s = s.replace(/:visible\.sync="([^"]+)"/g, (m, v) => { bump('sync-visible'); return `v-model="${v}"` })
  s = s.replace(/:([a-zA-Z][\w-]*)\.sync="([^"]+)"/g, (m, prop, v) => { bump('sync-prop'); return `v-model:${prop}="${v}"` })

  // 3. .native 修饰符删除
  s = s.replace(/\.native(?=("|'|\(|$|\s))/g, () => { bump('native'); return '' })

  // 4. $listeners → $attrs
  s = s.replace(/\$listeners/g, () => { bump('listeners'); return '$attrs' })

  // 5. 生命周期改名
  s = s.replace(/\bbeforeDestroy\b/g, () => { bump('beforeDestroy'); return 'beforeUnmount' })
  s = s.replace(/\bdestroyed\b/g, () => { bump('destroyed'); return 'unmounted' })

  // 6. slot-scope → v-slot：具名槽（slot 与 slot-scope 同标签，两种属性顺序）→ v-slot:name；裸 slot-scope → 默认槽 v-slot
  s = s.replace(/slot="([\w-]+)"\s+slot-scope="([^"]+)"/g, (_m, name, scope) => { bump('slot-scope-named'); return `v-slot:${name}="${scope}"` })
  s = s.replace(/slot-scope="([^"]+)"\s+slot="([\w-]+)"/g, (_m, scope, name) => { bump('slot-scope-named'); return `v-slot:${name}="${scope}"` })
  s = s.replace(/slot-scope="([^"]+)"/g, (m, scope) => { bump('slot-scope'); return `v-slot="${scope}"` })

  // 7. size="mini" → size="small"
  s = s.replace(/size="mini"/g, () => { bump('size-mini'); return 'size="small"' })

  // 8. this.$set / this.$delete
  s = s.replace(/this\.\$set\(([^,]+),\s*([^,]+),\s*([^)]+)\)/g, (m, a, b, c) => { bump('set'); return `${a}[${b}] = ${c}` })
  s = s.replace(/this\.\$delete\(([^,]+),\s*([^)]+)\)/g, (m, a, b) => { bump('delete'); return `delete ${a}[${b}]` })

  if (s !== orig) {
    fs.writeFileSync(file, s, 'utf8')
    n++
  }
}
console.log('files touched:', n)
console.log(JSON.stringify(stats, null, 2))
