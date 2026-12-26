---
title: '0.2 候选：升级与恢复'
description: '全系统字段权限候选的版本、停写、资格、受控安装、CLI交接与一致恢复边界。'
---

# 0.2 候选：升级与恢复

**尚未正式发布。** 本页用于候选评估和隔离演练。[系列首页](index.md)固定配套源码，[字段权限](field-policies.md)解释当前授权行为。正式支持的平台、镜像摘要、CLI与升级来源只能由目标版本不可变清单确认。

## 独立安装与首次启用

**0.2.1 仅限空库独立安装，不支持从 0.1.6 或 0.2.0 升级。** 请使用同号的 Backend 和 Web。候选验收环境为 Linux amd64、PostgreSQL 15 和 Redis 7。API 与 scheduler 使用同一 Backend。宿主控制器使用对应提交和锁定依赖。直接启动支持合并进程或独立 scheduler。使用 Compose 时还需完成下节的交接。两种方式都使用原后台地址和同一业务库。

1. 按[安装手册](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/CONTROLLED-INSTALL.md)准备控制清单、持久化目录、同一非超级用户应用账号和核验过的 Web 构建。维护连接及初始密码只交给宿主控制器。服务端提供 `FIELD_POLICY_QUALIFICATION_FILE`，使用 schema 2，最大 1 MiB，有效期最长 24 小时，绑定精确的 Backend 提交、迁移 `e020ac100006`、目录及完整验收证据。
2. 在宿主运行 `python -m tools.ops.controlled_install prepare`。空库使用 `--bootstrap`，按手册传入清单、控制目录、后台地址和 Web 文件。通过 `--policy-web-directory` 指定构建目录，用 `--policy-web-commit` 绑定配套 Web 的完整提交。直接启动时让控制器接管原后台端口。使用 HTTPS 代理时，将 `--console-origin` 设为原后台地址，保留 Host 并将整个后台临时转发至本机控制器。保持其他写入入口关闭。不要单独运行初始化脚本或用 `stamp head` 跳过迁移。
3. 在原后台登录，进入角色管理的 **权限配置**。按租户预览变更、保存草稿、核对并确认完整发布范围、检查生效条件、确认生效。返回角色列表并结束准备会话。等待宿主退出，核验 `prepared-admission-closed` 和 `install.json`。此时业务准入仍关闭。
4. 使用同一清单和控制目录运行 `python -m tools.ops.controlled_install resume`，空库流程同样传入 `--bootstrap`。控制器复核资格、构建、数据库、部署、进程、回执和停写窗口。成功只恢复数据库准入。再启动配套服务，从原后台验证登录、新增用户、权限修改和撤权，更换初始密码后再开放流量。

## CLI 0.1.16 的受控交接

候选仅使用 CLI 0.1.16，按镜像摘要手工固定版本（`manual_digest_override`）。在独立环境执行 `hohu deploy init`。按[安装手册](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/CONTROLLED-INSTALL.md)使用配套的 [Compose 覆盖文件](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/deploy/controlled/docker-compose.override.yml)，配置独立网络和外部数据库、缓存。按平台预先拉取并固定两个镜像的摘要。迁移器、API 与 scheduler 指向同一 Backend，Web 单独固定。默认 Web 使用 single 模式，Hosted 需使用匹配的 Web 构建和后端配置。

不要用 `hohu init`、直接运行 `hohu deploy` 或单独执行初始化脚本来准备空库。宿主完成上文全部步骤并核验准入后，回到 CLI 项目执行 `hohu deploy --no-migrate`。CLI 不核验宿主回执。不要让默认迁移器接管受控安装。核对实际镜像与独立 scheduler。若 API 地址在重建后改变，按同一 Compose 配置重载或重建 Web 代理，再验证登录和 AI 流式访问。

## 既有部署的维护

同版本维护时，已有库使用真实维护清单，准备和恢复均省略 `--bootstrap`。先备份数据库、公私文件、密钥、配置和独立撤权记录。隔离流量，停止 API、scheduler、API 内的 AI 恢复与过期任务及外部写者，核实进程不可重入、数据库连接与预备事务归零。仅凭 Ctrl+C 无法确认停写。按[维护协议](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/AUTHORIZATION-MAINTENANCE.md)验证每次停写记录。失败、取消、提交结果未知或证据缺失时保持关闭并核对回执。

## 一致恢复与禁止回退

激活前的原备份恢复也必须匹配原版本、数据库、文件和密钥。激活后不能直接接回0.1.6 Backend，或恢复旧库后开放读取、下载与AI。先隔离入口，以独立于备份的记录证明撤权及策略连续性，核对故障后的已完成/未知副作用，再由支持当前策略的版本向前恢复。

缺文件、缺密钥、只有数据库备份或撤权事实不完整时，受影响入口继续关闭。增加旧备份的epoch不能补证明；不重签旧确认、不重执unknown，也不为无来源历史或旧链接补认领。数据库中存在通用策略事实时，DDL downgrade拒绝执行，不能以删表或回退空库替代一致恢复。具体约束见[数据库迁移手册](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/DATABASE-MIGRATIONS.md)。
