e7db1aa|2026-12-10|chore: 品牌化清理——移除原机构名、官网链接与署名，统一为心飞- `e7db1aa` 2026-12-10 chore: 品牌化清理——移除原机构名、官网链接与署名，统一为心飞

## v0.1.1（2026-12-25）

### 修复

- fix: jwt.version对齐0.13.0
- fix: 代码生成器作者与下载文件名去 ruoyi 改 itxinfei
- fix(docs): 官网内容对齐真实仓库（10 个模块）
- fix(analytics): 修复 GitHub Pages 云统计信标未加载

### 文档与维护

- docs: 官网与演示链接切换到 Cloudflare Pages
- docs: 英文 README 与贡献指南同步为 Apache-2.0 口径
- chore(license): 协议由 MIT 调整为 Apache-2.0 并补 NOTICE 保留上游 RuoYi 声明
- chore: 补齐开源协作基建（CODEOWNERS / dependabot / 行为准则）
- docs(readme): 开头点明克隆后跑不起来是正常的，避免重复提问
- build: 加 .mvn/jvm.config 抑制 lombok 在 JDK25 的 Unsafe 弃用告警
- style: 清理代码中的他人署名，统一为 itxinfei
- style: 字体栈统一 Noto Sans SC 优先，清理商业字体声明
- style: 全站字体改用免费可商用的思源黑体（Noto Sans SC），清除商业字体声明
- chore: 前端依赖去 ^/~，钉精确版本
- refactor: pagehelper starter 换纯库 6.1.1，MyBatisConfig 手动注册 PageInterceptor
- chore(security): SCA 依赖版本对齐（httpcore5 5.4.3 / httpclient5 5.6.3 / commons-compress 1.28.0 / poi 6.0.0 / minio 8.6.0 / guava 33.7.2-jre / commons-io 2.22.0 / commons-beanutils 1.11.0 / commons-collections 3.2.2 / httpclient 4.5.14）+ 明文凭据改环境变量注入
- chore: .gitignore 补充 .env 本地配置忽略规则
- docs: 补 .github issue/PR 模板（+bug/feat/pr）

