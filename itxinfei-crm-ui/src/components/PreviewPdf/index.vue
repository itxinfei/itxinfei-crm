<template>
  <el-dialog :title="title" v-model="visible" width="80%" append-to-body :close-on-click-modal="false">
    <div v-loading="!loading" style="min-height: 400px">
      <div v-if="visible">
        <canvas v-for="i in numPages" :key="i" :ref="(el) => setCanvasRef(i, el)" />
      </div>
    </div>
  </el-dialog>
</template>

<script>
// vue-pdf 无 Vue3 明确支持，改用 pdfjs-dist 薄封装；组件对外接口（init / visible）与旧版一致
import * as pdfjsLib from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl

export default {
  name: 'PreviewPdf',
  props: {
    title: {
      type: String,
      default: ''
    },
    pdfUrl: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      visible: false,
      loading: false,
      numPages: undefined,
      task: null,
      canvasRefs: {}
    }
  },
  methods: {
    setCanvasRef (pageNum, el) {
      if (el) this.canvasRefs[pageNum] = el
    },
    init () {
      this.loading = false
      this.numPages = undefined
      this.task = pdfjsLib.getDocument(this.pdfUrl)
      this.getNumPages()
    },
    getNumPages () {
      this.task.promise.then((pdf) => {
        this.numPages = pdf.numPages
        this.loading = true
        this.renderPages(pdf)
      }).catch(() => {
        this.loading = true
        this.$message.error('合同附件加载失败')
      })
    },
    renderPages (pdf) {
      for (let i = 1; i <= this.numPages; i++) {
        pdf.getPage(i).then((page) => {
          const canvas = this.canvasRefs[i]
          if (!canvas) return
          const ctx = canvas.getContext('2d')
          const viewport = page.getViewport({ scale: 1.2 })
          canvas.height = viewport.height
          canvas.width = viewport.width
          page.render({ canvasContext: ctx, viewport })
        })
      }
    }
  },
  beforeUnmount () {
    this.canvasRefs = {}
  }
}
</script>

<style lang="scss" scoped>
canvas {
  display: block;
  margin: 0 auto 12px;
}
</style>
