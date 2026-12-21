---
title: '0.2 series: unreleased candidate'
description: 'System field permissions, controlled upgrades, recovery boundaries and matching source revisions for HoHu 0.2.'
---

# 0.2 series: unreleased candidate

**0.2 is not formally released.** The candidate covers system field permissions, transfer/files, AI/background delivery, controlled installation and consistent recovery. Combination acceptance is ongoing. Source availability and individual tests do not establish released artifacts or production upgrade commitments. 0.1 remains maintained without an EOL countdown.

| Task                                                                             | Guide                                         |
| -------------------------------------------------------------------------------- | --------------------------------------------- |
| Menu/field boundaries, six purposes, role configuration, activation and delivery | [System field permissions](field-policies.md) |
| Versions, shutdown, migration, CLI handoff and recovery                          | [Install, upgrade and recover](upgrade.md)    |
| Stable manuals and historical material                                           | [0.1 manuals and archive](../0.1/index.md)    |
| Compare series status                                                            | [Documentation series](../index.md)           |

This directory maintains 0.2 changes and current operating boundaries. Other user, development and CLI pages remain labeled 0.1; their availability does not establish 0.2 validation.

## Matching candidate sources

- [Pinned Backend source](https://github.com/aihohu/hohu-admin/tree/56557c76a0bb31535f75beddc0bcb369cce88391): `56557c76a0bb31535f75beddc0bcb369cce88391`, component target 0.2.0.
- [Pinned Web source](https://github.com/aihohu/hohu-admin-web/tree/82f28458d4dfd039da30377377e25746f39d53a0): `82f28458d4dfd039da30377377e25746f39d53a0`, component target 0.2.0.
- Start 0.2.0 with an empty database. For Compose, use CLI 0.1.16 and follow the [host handoff](upgrade.md). This combination excludes App and Desktop.
- The candidate targets linux/amd64 and PG15/Redis7. A formal immutable manifest must pin final images, platforms, upgrade sources and documentation. No formal 0.2 release.json is available, and this page makes no main-integration or production-deployment claim.

See [release notes](../../reference/versions.md) for formal status and immutable artifacts.
