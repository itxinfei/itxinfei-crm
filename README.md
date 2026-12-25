<p align="center"><img src="docs/brand/banner.png" alt="心飞客管 · ITXINFEI CRM" width="100%"/></p>

<h1 align="center">心飞客管 · 以客户为中心的 CRM 系统</h1>

<p align="center">
  <b>线索客户商机 · 合同回款 · 公海池分配 · 售后工单 · 业绩看板</b><br/>
  10 个 Maven 模块、319 个 Java 文件、140 个 Vue 页面、3 个演示端；Spring Boot 4.0.10 + JDK 25 + 原生 MyBatis
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-crm/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-crm/demo/admin/"><b>🖥 运营后台演示</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-crm/demo/sales/"><b>💼 销售工作台演示</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-crm/demo/mobile/"><b>📱 客户经理端演示</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-crm.pages.dev/"><b>🌐 官网</b></a> ·
  <a href="https://itxinfei-crm.pages.dev/demo/admin/"><b>🖥 运营后台演示</b></a> ·
  <a href="https://itxinfei-crm.pages.dev/demo/sales/"><b>💼 销售工作台演示</b></a> ·
  <a href="https://itxinfei-crm.pages.dev/demo/mobile/"><b>📱 客户经理端演示</b></a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-crm" target="_blank">Gitee</a> ·
  <a href="https://github.com/itxinfei/itxinfei-crm" target="_blank">GitHub</a> ·
  <a href="https://gitee.com/itxinfei/itxinfei-crm/releases">版本发布</a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-crm/stargazers"><img src="https://gitee.com/itxinfei/itxinfei-crm/badge/star.svg?theme=gvp" alt="star"></a>
  <a href="https://gitee.com/itxinfei/itxinfei-crm/members"><img src="https://gitee.com/itxinfei/itxinfei-crm/badge/fork.svg?theme=gvp" alt="fork"></a>
</p>

<p align="center">
  <img alt="JDK" src="https://img.shields.io/badge/JDK-25-brightgreen">
  <img alt="Spring Boot" src="https://img.shields.io/badge/Spring%20Boot-4.0.10-blueviolet">
  <img alt="MyBatis" src="https://img.shields.io/badge/MyBatis-3.5.19-green">
  <img alt="Vue 3" src="https://img.shields.io/badge/Vue-3.5-2563eb">
  <img alt="License" src="https://img.shields.io/badge/license-Apache--2.0-blue">
</p>

<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a></p>

<p align="center"><sub>演示站为静态 mock 数据，不对接真实后端；入口访问码 <code>itxinfei</code>（Cloudflare 与 GitHub Pages 一致），运营后台 / 销售工作台 / 客户经理端均为 <code>admin / 123456</code>，已预填，点登录即可进入。完整后端部署见「启动」。GitHub Pages 为备用镜像。</sub></p>

---

> **⚠️ 先说清楚：克隆下来跑不起来是正常的**
>
> 本仓库只开放源码，不含建库脚本。数据库表结构与初始化数据随商业授权 / 私有化部署交付，克隆后启动连不上数据源属于预期现象，不是文件漏传。
>
> - **只想知道长什么样** → 点上面的演示地址，静态 mock 数据，不用装任何东西。
> - **要能真跑起来** → 拿预置虚拟机镜像（数据库、缓存、注册中心、消息队列全部配好，导入即用），或走私有化交付同时获取建库脚本。
> - **只想读代码、看架构** → 完全不受影响。
>
> 联系方式见文末。

## 60 秒看懂

心飞客管是一套以客户为中心的**中小企业 CRM 系统**，覆盖线索 → 客户 → 商机 → 合同 → 回款 → 售后工单的完整经营链路，并提供公海池分配、跟进提醒与业绩看板。后端采用 **Spring Boot 单体架构**（10 个 Maven 模块、1 个启动类，不依赖 Spring Cloud），持久层为原生 MyBatis 3.5.19 + Druid 连接池 + MySQL，Redis 缓存、JWT 鉴权；前端为 Vue 3 + Vite + Element Plus 工程，并提供运营后台、销售工作台、客户经理端三个静态演示端。

| 你关心的事 | 心飞客管怎么解 |
| --- | --- |
| 线索、客户、商机、合同、回款分散 | 线索（clues）、客户与商机（business）、合同回款（contract）分模块贯通，统一客户档案 |
| 销售线索沉淀在个人手里 | 公海池与分配 / 回收机制（task 模块），跟进提醒与客户归属管理 |
| 售后与销售脱节 | 售后工单模块承接客户服务，与客户 / 合同数据关联 |
| 管理者看不清业绩 | report 模块提供业绩看板与统计报表 |
| 想先看界面又不想起后端 | `docs/demo/` 三端静态 mock（admin / sales / mobile），访问码 `itxinfei` |

> 这是一套 **CRM 学习与二次开发工程**，在线演示为静态 mock，不连真实后端；它是单体应用而非微服务，见文末[边界](#边界)。

---

## 三条主线

```text
客户经营主线  线索(clues) → 客户/商机(business) → 合同(contract) → 回款 → 售后工单
公海分配主线  公海池 → 分配/领取/回收(task) → 跟进记录与提醒 → 客户归属流转
管理看板主线  运营后台(admin) · 系统管理(system) · 业绩报表(report) · 公共能力(common/framework)
技术底座主线  Spring Boot 单体(ItxinfeiCrmApplication,8080) · 原生 MyBatis · Druid · MySQL · Redis · JWT
前端展示主线  itxinfei-crm-ui(Vue3+Vite+ElementPlus) → admin 后台 · sales 销售工作台 · mobile 客户经理端
```

以上为模块职责与业务主线梳理；公海分配规则、回款状态机与报表口径的运行时行为需在完整数据库环境验证，见[边界](#边界)。

---

## 关键数字

| 指标 | 结果 | 口径 |
| --- | --- | --- |
| 根 Maven 模块 | **10 个** | admin / framework / system / common / clues / business / mybatis-review / contract / report / task（根 `pom.xml` 实测，2026-12-19） |
| 启动类 | **1 个** | `itxinfei-crm-admin` 的 `ItxinfeiCrmApplication`（单体，无 Spring Cloud） |
| Java 源文件 | **319 个** | 不含 `target/`，与旧 README 记录一致，2026-12-19 实测 |
| Controller / Mapper | **32 个 / 30 个** | `*Controller.java`、`*Mapper.java` 实测 |
| 前端页面 | **140 个 `.vue`** | 主工程 `itxinfei-crm-ui/src` 实测；`_backup-crm-ui-migration-*` 备份目录（135 `.vue`）不计入 |
| 在线演示端 | **3 个 + assets** | admin / sales / mobile（`docs/demo/`，均有 `index.html`） |
| 数据库初始化 | **25 张表 + 2512 条 INSERT** | 根目录 [`itxinfei-crm.sql`](itxinfei-crm.sql)（种子数据较丰富） |
| 技术基线 | **Boot 4.0.10 / JDK 25** | 原生 MyBatis 3.5.19 · Druid 1.2.28 · Vue 3.5.46 |
| 构建验证 | **compile 通过** | 2026-12-19 本机根工程 `mvn -DskipTests compile` EXIT=0 |

<sub>数字来自仓库源码、`pom.xml`、`package.json` 与 SQL 统计，是工程结构统计，不是性能压测数据；演示站只证明界面，不证明后端。</sub>

---

## 为什么选它

| 差异点 | 做到什么 |
| --- | --- |
| **CRM 全链路** | 线索、客户、商机、合同、回款、售后工单贯通，覆盖中小企业客户经营主流程 |
| **公海池机制** | 客户公海、分配 / 领取 / 回收与跟进提醒，减少客户资源沉淀在个人手中 |
| **业绩与报表** | report 模块提供销售业绩、客户与跟进统计看板 |
| **单体易部署** | 单启动类 + 10 个 Maven 模块，不引入 Spring Cloud / Nacos，本地与私有化部署门槛低 |
| **现代前端** | Vue 3.5 + Vite 8 + TypeScript + Element Plus 2.14.9 + Pinia + ECharts，含销售工作台与移动客户经理端 |
| **数据开箱** | 25 张表 + 2512 条初始化数据，导入后可快速体验业务流程 |
| **三端可演示** | 运营后台、销售工作台、客户经理端静态 mock，访问码 `itxinfei` |
| **许可宽松** | 采用 **Apache-2.0** 协议，可自由学习、修改与商用，需保留版权与许可声明 |

<details>
<summary>展开：后端模块职责</summary>

| 模块 | 职责（据模块名与依赖整理） |
| --- | --- |
| `itxinfei-crm-admin` | 启动入口与 Web 层，聚合各业务模块，端口 8080，激活 `druid` profile |
| `itxinfei-crm-framework` | 核心框架：Spring Web、Druid 数据源、通用配置与安全 / 拦截器装配 |
| `itxinfei-crm-system` | 系统管理：用户、角色、菜单、部门、字典、参数与日志 |
| `itxinfei-crm-common` | 公共组件：JWT（jjwt 0.12.6）、Redis、工具与通用模型 |
| `itxinfei-crm-clues` | 线索管理：线索录入、分配、转化 |
| `itxinfei-crm-business` | 客户与商机管理：客户档案、联系人、商机阶段与跟进 |
| `itxinfei-crm-contract` | 合同与回款：合同、回款计划与到账记录 |
| `itxinfei-crm-report` | 业绩与统计报表 |
| `itxinfei-crm-task` | 定时任务与公海池分配 / 回收等调度逻辑 |
| `itxinfei-crm-mybatis-review` | MyBatis 用法 / 审查相关模块 |

> 根 `pom.xml` 另存在 `itxinfei-crm-generator` 代码生成模块目录（内部使用 MyBatis-Plus），但**未纳入根 `<modules>` 构建**，主工程持久层以原生 MyBatis 3.5.19 为准。

</details>

---

## 界面

> ⚠️ 以下为仓库自带静态演示站 `docs/demo/` 的 **mock 截图**（2026-12 整理），数据全为前端假数据，**不对接真实后端、非 192.168.20.88 运行环境**。

<table>
<tr>
<td align="center" width="50%">
  <img src="docs/screenshots/demo-admin-01.png" alt="运营后台 1" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>运营后台</b> · 工作台（mock）</sub>
</td>
<td align="center" width="50%">
  <img src="docs/screenshots/demo-admin-02.png" alt="运营后台 2" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>运营后台</b> · 客户 / 系统管理（mock）</sub>
</td>
</tr>
<tr>
<td align="center" width="50%">
  <img src="docs/screenshots/demo-sales-01.png" alt="销售工作台 1" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>销售工作台</b> · 商机 / 跟进（mock）</sub>
</td>
<td align="center" width="50%">
  <img src="docs/screenshots/demo-sales-02.png" alt="销售工作台 2" width="100%" style="border:1px solid #e5e7eb;border-radius:6px;"/>
  <br/><sub><b>销售工作台</b> · 业绩 / 待办（mock）</sub>
</td>
</tr>
</table>

完整可点界面见[在线演示](https://itxinfei-crm.pages.dev/demo/)：`admin`（运营后台）、`sales`（销售工作台）、`mobile`（客户经理端），入口访问码 `itxinfei`，演示账号 `admin / 123456` 已预填。

---

## 架构

```text
接入层   itxinfei-crm-ui(Vue3+Vite8+ElementPlus) → admin 后台 · sales 工作台 · mobile 客户经理端
应用层   itxinfei-crm-admin(启动,8080,profile=druid)
业务层   clues(线索) · business(客户/商机) · contract(合同/回款) · report(报表) · task(公海/调度)
支撑层   system(系统管理) · framework(Web/Druid/配置) · common(JWT/Redis/工具)
数据层   MySQL（itxinfei-crm.sql，25 表）· Druid 连接池 1.2.28 · Redis（缓存 / 会话）
```

本项目为**单体分层架构**：所有业务模块由 `itxinfei-crm-admin` 统一聚合启动（`ItxinfeiCrmApplication`，端口 **8080**，`spring.profiles.active=druid`），不经过 Spring Cloud 网关与注册中心；前端开发服务通过 Vite 代理访问后端 8080（具体代理以 `itxinfei-crm-ui/vite.config.ts` 为准）。

---

## 技术栈

| 层 | 选型（版本以 `pom.xml` / `package.json` 实测为准） |
| --- | --- |
| 基础框架 | JDK 25 · Spring Boot **4.0.10**（单体，**未使用 Spring Cloud**） |
| 持久层 | 原生 MyBatis **3.5.19**（`org.mybatis:mybatis`）· Druid 连接池 **1.2.28**（`druid-spring-boot-4-starter`）· MySQL（`mysql-connector-j`） |
| 缓存 / 鉴权 | Redis（`spring-boot-starter-data-redis`）· JWT **0.12.6**（jjwt-api / impl / jackson） |
| Web / 其他 | Spring Web（`spring-boot-starter-web`）· 模块内工具与通用组件 |
| 前端 | Vue 3.5.46 · Vite 8.4.1 · TypeScript 6.0.3 · Element Plus 2.14.9 · Pinia 4.1.0 · vue-router 5.6.0 · ECharts 5.6.0 · axios 1.12.0 |
| 前端工程 | `itxinfei-crm-admin`（`itxinfei-crm-ui`，`npm run dev` / `npm run build`）；根 `.nvmrc` 固化 Node 24.16.0（`engines.node` 声明 `>=18`） |
| 构建 / 部署 | Maven 多模块 · npm / Vite · GitHub Actions（仅 `deploy-cf-pages.yml` 官网部署） |

<sub>版本取自根 / 子模块 `pom.xml` 与 `itxinfei-crm-ui/package.json`（2026-12-19 实测）。`itxinfei-crm-generator` 代码生成模块内部使用 MyBatis-Plus，但未纳入根构建，不代表主工程持久层选型。</sub>

---

## 启动

**前置环境**：JDK 25、Maven 3.9+、Node 24.16.0（根 `.nvmrc`）、MySQL 8.x、Redis。

**第 1 步：准备数据库。** 新建数据库（字符集建议 `utf8mb4`），导入根目录 [`itxinfei-crm.sql`](itxinfei-crm.sql)：共 25 张表 + 2512 条初始化数据。

**第 2 步：配置后端。** 编辑 `itxinfei-crm-admin/src/main/resources/application.yml` 与 `application-druid.yml`，修改 MySQL 数据源地址 / 账号 / 口令、Redis 地址与 JWT 密钥；`spring.profiles.active=druid` 启用 Druid 数据源配置。

**第 3 步：启动后端。**

```bash
mvn clean install
# 或仅启动 admin 模块：mvn -pl itxinfei-crm-admin -am spring-boot:run
```

启动 `itxinfei-crm-admin` 的 `ItxinfeiCrmApplication`，服务端口 **8080**。2026-12-19 本机根工程 `mvn -DskipTests compile` **EXIT=0**。

**第 4 步：启动前端。**

```bash
cd itxinfei-crm-ui
npm install
npm run dev        # Vite 开发服务；具体端口与代理见 vite.config.ts
npm run build      # 生产构建（vite build）
```

**第 5 步：访问与演示。** 后端与前端启动后按 Vite 代理联调；只想看界面可直接访问[在线演示](https://itxinfei-crm.pages.dev/demo/)，入口访问码 `itxinfei`，`admin / 123456` 已预填，静态演示不校验密码。

**配置替换提醒：** 数据库 / Redis 口令、JWT 密钥、文件上传与第三方接口地址均为开发默认值，部署必须替换；不要把真实密钥与客户数据提交进仓库，演示 SQL 中的种子数据仅用于本地体验，生产导入前应脱敏并清理。

---

## 文档与资源

| 内容 | 位置 |
| --- | --- |
| 在线演示（admin / sales / mobile） | [`docs/demo/`](docs/demo/) |
| 界面截图（4 张） | [`docs/screenshots/`](docs/screenshots/) |
| 数据库初始化脚本（25 表 + 2512 条） | [`itxinfei-crm.sql`](itxinfei-crm.sql) |
| 前端工程 | [`itxinfei-crm-ui/`](itxinfei-crm-ui/) |
| 官网部署工作流 | [`.github/workflows/deploy-cf-pages.yml`](.github/workflows/deploy-cf-pages.yml) |
| 商业交付方案 | [在线查看方案](docs/paid/商业交付方案-crm.md) · [Word 版](docs/paid/商业交付方案-crm.docx) |
| 贡献 / 安全 / 变更 | [`CONTRIBUTING.md`](CONTRIBUTING.md) · [`SECURITY.md`](SECURITY.md) · [`CHANGELOG.md`](CHANGELOG.md) · [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) |
| 开源协议 | [`LICENSE`](LICENSE)（Apache-2.0） |
| 英文 README | [`README.en.md`](README.en.md) |

> 本仓 `docs/` 下无独立部署文档与本地徽章目录，头部徽章沿用 shields.io 外链；`_backup-crm-ui-migration-20261217-182659/` 为前端迁移备份目录，不参与构建与运行。

---

## 边界

诚实说清楚，免得你踩坑：

- **学习 / 二次开发工程，非开箱即用的生产 CRM**：`docs/demo/` 三端为静态 mock，不连后端，不能验证真实登录、客户数据与合同回款流程；未做生产级压测与安全审计。
- **单体架构，不是微服务**：本仓只有 1 个启动类、未使用 Spring Cloud / Nacos，不要按微服务网关 / 注册中心方式部署；模块拆分是 Maven 多模块分层，不是独立部署的服务。
- **鉴权与安全需自行加固**：认证基于自研 JWT（jjwt 0.12.6）与拦截器 / 框架装配，令牌有效期、刷新、权限粒度、越权与 SQL 注入防护需在安全测试中确认；生产必须替换 JWT 密钥与默认口令。
- **种子数据为演示数据**：`itxinfei-crm.sql` 含 2512 条初始化记录，可能包含虚构客户 / 员工信息，生产导入前必须脱敏、清理并按实际组织初始化。
- **部署编排缺失**：本轮扫描未发现 `docker-compose.yml` / `Dockerfile`，需自行准备 MySQL、Redis 与 JDK 25 运行环境并编写部署脚本；仓库无独立 `DEPLOY.md`。
- **前端备份目录与版本口径**：`itxinfei-crm-ui` 为当前主工程（140 个 `.vue`），`_backup-crm-ui-migration-20261217-182659/` 是 2026-12-17 前端迁移前备份（135 个 `.vue`），不参与构建；`engines.node` 声明 `>=18`，但全仓统一基线为 Node 24.16.0（根 `.nvmrc`）。
- **截图与演示口径**：`docs/screenshots/` 为 2026-12 静态演示整理，`docs/demo/` 为 mock 数据，均非 192.168.20.88 运行环境；`mobile` 端有可点演示但本轮未提供专属截图。
- **许可注意**：本仓为 **Apache-2.0** 协议（与多数心飞业务仓一致），可自由商用，分发时须保留版权与许可声明；上游 RuoYi 的 MIT 版权声明见 [`NOTICE`](NOTICE)。

---

## 开源版与商业交付

本仓源码以 **Apache-2.0** 协议开源（见 [`LICENSE`](LICENSE)），可自由学习、修改与商用，分发时保留版权与许可声明即可；上游 RuoYi 的 MIT 声明见 [`NOTICE`](NOTICE)。商业方案见：[在线查看方案](docs/paid/商业交付方案-crm.md)　|　[下载 Word 版](docs/paid/商业交付方案-crm.docx)。

| 项目 | 开源版（本仓库） | 商业交付 |
| --- | --- | --- |
| CRM 核心 | 线索 / 客户 / 商机 / 合同 / 回款 / 工单源码 | 业务流程定制与行业化改造 |
| 公海与报表 | 公海分配、跟进、业绩看板骨架 | 分配规则、审批流与报表定制 |
| 多端 | 运营后台 + 销售工作台 + 移动演示 | 移动端 / 小程序 / 企业微信集成定制 |
| 部署 | 源码 + SQL 脚本 | MySQL / Redis / JDK 生产部署与 Nginx 配置 |
| 运维 | 自行维护 | 数据迁移、压测、备份、安全加固与按年维护 |

常见合作方式：CRM 私有化部署、销售流程与公海规则定制、合同回款 / 业绩报表落地、移动端与企业微信对接、按年维护。报价按用户数、模块范围与集成深度算，不按仓库算；咨询写明「crm 商业咨询」，说清团队规模、是否需要公海 / 审批 / 移动端与现有系统集成，我按此出方案与报价。

## 授权与联系

本项目基于 [Apache-2.0 License](LICENSE) 开源，详见 [`LICENSE`](LICENSE)；商业定制与私有化交付请邮件联系。

- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ：747011882 · QQ 群：[661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- Gitee：[gitee.com/itxinfei/itxinfei-crm](https://gitee.com/itxinfei/itxinfei-crm)
- GitHub：[github.com/itxinfei/itxinfei-crm](https://github.com/itxinfei/itxinfei-crm)

---

## FAQ

**crm 是微服务吗？为什么没有 Nacos / 网关？**
不是。本仓是 Spring Boot 单体应用，只有 `itxinfei-crm-admin` 一个启动类，10 个 Maven 模块是代码分层而非独立部署服务；因此不使用 Spring Cloud、Nacos 与网关，本地启动更简单。

**主工程用的是 MyBatis-Plus 还是原生 MyBatis？**
主工程使用原生 MyBatis 3.5.19（`org.mybatis:mybatis` + `*Mapper.java`）；`itxinfei-crm-generator` 代码生成模块内部使用 MyBatis-Plus，但它未纳入根 `<modules>` 构建，不代表主工程持久层选型。

**`itxinfei-crm-ui` 和 `_backup-crm-ui-migration-*` 是什么关系？**
`itxinfei-crm-ui` 是当前主前端工程（Vue 3 + Vite 8 + Element Plus，140 个 `.vue`）；`_backup-crm-ui-migration-20261217-182659` 是 2026-12-17 前端迁移前的备份目录（135 个 `.vue`），仅作回滚留底，不参与 `npm run build`，也不应作为开发入口。

**后端端口和前端端口分别是多少？**
后端 `itxinfei-crm-admin` 端口为 **8080**（`application.yml`，激活 `druid` profile）；前端 `npm run dev` 的具体端口以 `itxinfei-crm-ui/vite.config.ts` 的 `server.port` 为准，开发代理转发到后端 8080。

**演示账号是什么？**
静态演示站三端（admin / sales / mobile）均预填 `admin / 123456`，仅用于前端 mock 登录；接入后端后以数据库用户与 JWT 认证为准。

**Apache-2.0 和其他协议的仓有什么区别？**
Apache-2.0 允许商用与修改，且额外包含专利授权与变更说明，与多数心飞业务仓一致。本仓以根目录 [`LICENSE`](LICENSE) 的 Apache-2.0 文本为准，分发时不要替换成其他协议；上游 RuoYi 的 MIT 版权声明保留在 [`NOTICE`](NOTICE)。

**为什么没有 docker-compose 和部署文档？**
本轮扫描未发现容器编排文件，仓库也无独立 `DEPLOY.md`；可按「启动」准备 JDK 25、MySQL、Redis 后直接运行，生产容器化与 Nginx 编排需自行补充。

**种子 SQL 能直接用于生产吗？**
不建议。`itxinfei-crm.sql` 含 2512 条演示数据，可能包含虚构客户与员工信息；生产环境应先建表结构、清理或替换种子数据，并完成脱敏与备份。

---

## 参与贡献

Issue 与 PR 都欢迎，方向先在 Issue 里聊清楚再动手。主分支统一为 `master`（不使用 `main`）；提交信息遵循 Conventional Commits（`type(scope): 中文简述`）。后端改动后在根目录执行 `mvn -DskipTests clean compile`，前端改动在 `itxinfei-crm-ui` 执行 `npm run build`（Vite 构建）。详见 [`CONTRIBUTING.md`](CONTRIBUTING.md) 与 [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)。

---

<p align="center"><sub>心飞客管 · JDK 25 · Spring Boot 4.0.10 · MyBatis 3.5.19 · Apache-2.0</sub></p>