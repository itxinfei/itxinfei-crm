/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-crm
 * 描述：stylelint 18 配置（package.json 为 type:module，用 .cjs）
 * - extends 改为 stylelint-config-standard（peer stylelint ^18）
 * - .vue 文件的 <style> 用 postcss-scss 提取后解析
 */
module.exports = {
  defaultSeverity: 'error',
  extends: ['stylelint-config-standard'],
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html'
    }
  ]
}
