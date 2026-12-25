<p align="center"><img src="docs/brand/banner.png" alt="ITXINFEI CRM" width="100%"/></p>

<h1 align="center">ITXINFEI CRM · Customer-Centric CRM System</h1>

<p align="center">
  <b>Leads &amp; customers · Opportunities · Contracts &amp; payments · Public pool · After-sales tickets · Dashboards</b><br/>
  10 Maven modules, 319 Java files, 135 frontend pages, 3 demo portals; Spring Boot 4.0.10 + JDK 25 + MyBatis
</p>

<p align="center">
  <b>GitHub Pages</b>　
  <a href="https://itxinfei.github.io/itxinfei-crm/"><b>🌐 Home</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-crm/demo/admin/"><b>🖥 Admin Demo</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-crm/demo/sales/"><b>💼 Sales Workbench Demo</b></a> ·
  <a href="https://itxinfei.github.io/itxinfei-crm/demo/mobile/"><b>📱 Account Manager Demo</b></a>
</p>

<p align="center">
  <b>Cloudflare</b>　
  <a href="https://itxinfei-crm.pages.dev/"><b>🌐 Home</b></a> ·
  <a href="https://itxinfei-crm.pages.dev/demo/admin/"><b>🖥 Admin Demo</b></a> ·
  <a href="https://itxinfei-crm.pages.dev/demo/sales/"><b>💼 Sales Workbench Demo</b></a> ·
  <a href="https://itxinfei-crm.pages.dev/demo/mobile/"><b>📱 Account Manager Demo</b></a>
</p>

<p align="center">
  <a href="https://gitee.com/itxinfei/itxinfei-crm" target="_blank">Gitee</a> ·
  <a href="https://github.com/itxinfei/itxinfei-crm" target="_blank">GitHub</a> ·
  <a href="https://gitee.com/itxinfei/itxinfei-crm/releases">Releases</a>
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

<p align="center"><a href="README.md">简体中文</a> · <b>English</b></p>

<p align="center"><sub>The demos are static mock data and do not connect to a real backend. Entry code <code>itxinfei</code> (identical on Cloudflare and GitHub Pages); the admin / sales / mobile portals all use <code>admin / 123456</code>, prefilled — just click login. Full backend deployment follows "Quick start". GitHub Pages is the backup mirror.</sub></p>

---

ITXINFEI CRM is a customer-centric CRM system covering leads, customers, opportunities, contracts, payments and after-sales tickets, with public-pool assignment, follow-up reminders and performance dashboards — suited to omnichannel customer operations in small and mid-sized businesses.

## 60-second overview: pain points → solution

| Pain point | Solution |
| --- | --- |
| More channels and growing lead volume make Excel unmanageable | Unified lead entry, pool assignment and follow-up history |
| Customer data is scattered; sales departures take clients away | Customer assets belong to the company; public pool is recycled and reassigned |
| Sales targets and plans are summarised manually | Performance dashboard auto-computes by target/plan |
| Follow-up, service, closing and after-sales are disconnected | One chain from follow-up → closing → after-sales ticket |

## Project introduction

The codebase was originally derived from a CRM built for an internet education company, where marketing channels grew, lead volume increased, leads needed segmentation, follow-up records had to be kept, and sales targets and plans needed measurement. It serves the sales team by:

1. Tracking leads, opportunities and customers through conversion.
2. Supporting automated marketing operations.
3. Aggregating sales performance and trend figures.
4. Feeding sales management with statistics.
5. Providing data support for business decisions.

## Key numbers

The figures come from the repository source, `itxinfei-crm.sql` and configuration; they are structure/version statistics, not load-test data:

- **10 Maven modules, 319 Java files, 135 Vue pages** (`itxinfei-crm-ui`, Vue 3.5 + Element Plus 2.14 + Vite 8)
- **25 tables** (`itxinfei-crm.sql`), **3 demo portals**: admin / sales workbench / account manager mobile (`admin / 123456`)
- Backend port **8080**, Vite dev server default **5173**, Redis default **6379**
- Baseline **JDK 25 / Spring Boot 4.0.10 / MySQL 8.0+**
- Covers **6** customer-operation objects: leads, customers, opportunities, contracts, payments, after-sales tickets

## Quick start

**1. Create the database and import SQL** (schema name can differ but must match the datasource URL):

```bash
mysql -u root -p -e "CREATE DATABASE \`itxinfei-crm\` DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_general_ci"
mysql -u root -p itxinfei-crm < itxinfei-crm.sql
```

**2. Configure the datasource** in `itxinfei-crm-admin/src/main/resources/application-druid.yml` (`url`, `username`, `password`); Redis address is in `application.yml` (default `127.0.0.1:6379`).

**3. Start Redis** (default 6379; login and cache depend on it).

**4. Build the backend**:

```bash
mvn clean package -DskipTests
```

**5. Start the backend**:

```bash
java -jar itxinfei-crm-admin/target/itxinfei-crm-admin-*.jar
```

The backend listens on port `8080`; `Started ItxinfeiCrmApplication` in the log means success (the jar name follows the actual artifact in `target/`).

**6. Start the frontend**:

```bash
cd itxinfei-crm-ui
npm install
npm run dev
```

Open the Vite address printed in the terminal (default `http://localhost:5173`, subject to `vite.config`). Accounts and passwords are in the SQL seed data. Full deployment (Nginx + production build) is under `docs/安装手册/`.

## Interface screenshots

> The following are real screenshots of the repo's bundled online demo (`docs/demo/`, static mock data, no real backend), captured with Chrome on 2026-12-15 without retouching.

<div align="center">
<img src="docs/screenshots/demo-admin-01.png" alt="Admin console · Workbench" width="100%">
</div>

<p align="center"><sub>Admin console · Workbench</sub></p>

<div align="center">
<img src="docs/screenshots/demo-admin-02.png" alt="Admin console · Customer management" width="100%">
</div>

<p align="center"><sub>Admin console · Customer management</sub></p>

<div align="center">
<img src="docs/screenshots/demo-sales-01.png" alt="Sales workbench · My dashboard" width="100%">
</div>

<p align="center"><sub>Sales workbench · My dashboard</sub></p>

<div align="center">
<img src="docs/screenshots/demo-sales-02.png" alt="Sales workbench · Opportunity funnel" width="100%">
</div>

<p align="center"><sub>Sales workbench · Opportunity funnel</sub></p>

## Boundaries and limitations

- Demo accounts and seed data live in the SQL script and are mock data; initialise real data for production use.
- No load-test report or performance figures are attached; the numbers above are structure and environment statistics, not performance data.
- Full deployment (Nginx + production build) is documented under `docs/安装手册/`; the quick start covers the local development path.
- The project is for learning and secondary-development reference, with no production-grade security audit.

## License

Released under the Apache-2.0 License; see [LICENSE](LICENSE). The codebase is derived from RuoYi (copyright (c) 2018 RuoYi, MIT); see [NOTICE](NOTICE).

## Contact

One of the ITXINFEI series projects, continuously maintained and iterated:

- Email: [itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ: 747011882 · QQ group: [661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- WeChat official account: 心飞为你飞
- Gitee: [gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub: [github.com/itxinfei](https://github.com/itxinfei)
