---
title: '0.2 series: unreleased candidate'
description: 'Field permissions, independent installation, recovery and source revisions for the HoHu 0.2.1 candidate.'
---

# 0.2 series: unreleased candidate

**0.2.1 is under evaluation.** Backend and Web have individual 0.2.0 releases. The 0.2 series has no published product manifest yet. Use the paired sources below and an empty database to evaluate 0.2.1. Maintenance continues for 0.1.

| Task                                                                             | Guide                                         |
| -------------------------------------------------------------------------------- | --------------------------------------------- |
| Menu/field boundaries, six purposes, role configuration, activation and delivery | [System field permissions](field-policies.md) |
| Versions, shutdown, migration, CLI handoff and recovery                          | [Install, upgrade and recover](upgrade.md)    |
| Stable manuals and historical material                                           | [0.1 manuals and archive](../0.1/index.md)    |
| Compare series status                                                            | [Documentation series](../index.md)           |

This directory maintains 0.2 changes and current operating boundaries. Other user, development and CLI pages remain labeled 0.1; their availability does not establish 0.2 validation.

## Matching candidate sources

- [Pinned Backend source](https://github.com/aihohu/hohu-admin/tree/0170cec9bbbf48e9456438849b4f408bede04f8e): `0170cec9bbbf48e9456438849b4f408bede04f8e`, component target 0.2.1.
- [Pinned Web source](https://github.com/aihohu/hohu-admin-web/tree/e28e41ab92a51800c50e36cb753822a8fc784249): `e28e41ab92a51800c50e36cb753822a8fc784249`, component target 0.2.1.
- 0.2.1 requires an independent installation on an empty database. For Docker Compose, use CLI 0.1.16 and follow the [host handoff](upgrade.md). App and Desktop are outside this scope.
- The evaluation targets Linux amd64, PostgreSQL 15 and Redis 7. Each platform needs paired acceptance after the build. The formal product manifest will identify the images, supported platforms and documentation snapshot.

See [release notes](../../reference/versions.md) for formal status and immutable artifacts.
