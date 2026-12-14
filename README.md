# 心飞客管

> 官网：<https://itxinfei-crm.pages.dev/> ｜ 仓库：<https://gitee.com/itxinfei/itxinfei-crm> · <https://github.com/itxinfei/itxinfei-crm>




## 一、项目介绍

### 1、项目背景

- 随着时代的发展，越来越多的国内企业开始采用CRM客户关系管理系统，近年来CRM不仅受到大型企业的青睐，也是中小企业快速成长的催化剂。市场、客户信息、产品、业务人员、渠道等各类信息流的不断增长，传统方式对于管理全渠道信息流成本越来越高，所以需要一个软件产品来解决这些问题。除了这些需求，整个市场各种竞品对于整个消费市场的瓜分，各个软件产品有各自的功能。

- 互联网+的出现，改变了很多行业同样很多行业的理念也在转变，伴随着电子商务、智能手机的不断应用，使企业更加简单的接触消费者，直接与消费者互动收集消费者反馈成为可能。那原本以产品以企业为核心的理念逐渐在转变，转变以“客户为中心”，及时服务客户，提高客户满意程度，从而提高企业营收。

- 依托强大的信息技术，企业可以借助CRM系统不断把客户跟进，服务，成交，售后打通，而且不断依托CRM工具来优化这个流程。

### 2、业务介绍

- 我公司作为一家互联网教育机构，在客户关系管理方面面临很多问题，包括：市场部门渠道增多、线索量加大、市场的客户需要客户细分、分配业务人员对于客户信息的跟进信息和记录、管理者对于销售目标的设定、销售计划的统计等。

- 汇客CRM系统，主要是为企业销售人员提供服务以下服务：

1. 辅助销售人员对销售线索、商机、客户进行跟进转化，提高转化效率，实现销售线索的价值最大化；

2. 为企业提供自动化营销服务；

3. 第三，对销售业绩、销售趋势进行数据汇总分析；

4. 第四，销售数据统计为销售管理工作提供依据；

5. 第五，为优化公司的业务发展，提供数据支撑。

### 3、功能特性

![](docs/img/功能特色.png)

### 4、系统架构

![](docs/img/系统架构图.png)
![](docs/img/crm-framework.png)

### 5、功能结构

![](docs/img/功能结构图.png)

### 6、技术架构

![](docs/img/技术架构.png)

### 7、更多流程图
1. 主流程
![](docs/img/流程图/主流程.png)

2. 合同管理流程
![](docs/img/流程图/合同管理流程.png)

3. 售后管理流程
![](docs/img/流程图/售后管理流程.png)

4. 商机管理流程
![](docs/img/流程图/商机管理流程.png)

5. 客户管理流程
![](docs/img/流程图/客户管理流程.png)

6. 状态流程图
![](docs/img/流程图/状态流程图.png)

7. 线索主要流程
![](docs/img/流程图/线索主要流程.png)

### 8、环境要求

- Node： 14.15+（集成npm）
  https://nodejs.org/en/download
- jdk 1.8+
- mysql 8.0+
- redis 5.6+
- docs/安装手册/install.md)

### 9、快速开始（本地跑起来）

**① 建库并导入 SQL**

SQL 是纯表结构与初始数据，先建库再导入（库名可自定，需与下面 `application-druid.yml` 的数据源 `url` 一致）：

```bash
mysql -u root -p -e "CREATE DATABASE \`itxinfei-crm\` DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_general_ci"
mysql -u root -p itxinfei-crm < itxinfei-crm.sql
```

**② 改数据源配置**

打开 `itxinfei-crm-admin/src/main/resources/application-druid.yml`，把 `url`、`username`、`password` 改成你本机的 MySQL；Redis 地址在 `application.yml`（默认 `127.0.0.1:6379`，有密码就去掉注释填 `password`）。

**③ 启动 Redis**

本地 Redis 需先跑起来（默认 6379），后端登录与缓存依赖它。

**④ 编译后端**

```bash
mvn clean package -DskipTests
```

**⑤ 启动后端**

```bash
java -jar itxinfei-crm-admin/target/itxinfei-crm-admin.jar
```

后端默认端口 `8080`，启动日志出现 `Started ItxinfeiCrmApplication` 即成功。

**⑥ 启动前端**

```bash
cd itxinfei-crm-ui
npm install
npm run dev
```

浏览器打开终端提示的地址（Vue CLI 默认 `http://localhost:80` 或 `8081`），账号密码见 SQL 初始化数据。完整部署（Nginx + 生产构建）见 `docs/安装手册/`。

## 二、项目截图
### 1、线索管理
![](docs/img/页面/线索管理.png)

### 2、商机管理
![](docs/img/页面/商机管理.png)

### 3、统计分析
![](docs/img/页面/统计分析.png)

## License

本项目基于 MIT 开源协议发布，详见 [LICENSE](LICENSE)。

## 联系

心飞系列项目之一，持续维护与迭代；有问题欢迎直接交流：

- 邮箱：[itxinfei@gmail.com](mailto:itxinfei@gmail.com)
- QQ：747011882 · QQ 群：[661543188](https://qm.qq.com/cgi-bin/qm/qr?k=gNgch-wCkfUu-QbI7DZSudrax2BN7vY0)
- 微信公众号：心飞为你飞 · 扫码关注
  <img src="wechat-qr.jpg" alt="心飞为你飞 公众号二维码" width="160">
- Gitee：[gitee.com/itxinfei](https://gitee.com/itxinfei) · GitHub：[github.com/itxinfei](https://github.com/itxinfei)
