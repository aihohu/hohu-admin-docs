---
title: Release notes
description: 'Find HoHu component releases and review behavior changes, migrations and configuration updates before upgrading.'
---

# Release notes

Choose a manual in the [series directory](../series/index.md). [0.1 remains supported](../series/0.1/index.md). [0.2.1 is a candidate](../series/0.2/index.md).

Before upgrading, read the target release notes for new features, behavior changes, database migrations and configuration updates.

**The 0.2.1 candidate** aligns user creation in the console and through AI. When creating a user with the default role and primary department, omitted optional fields no longer require write access. Submitted fields and relationships still require authorization. See [field permissions](../series/0.2/field-policies.md) and [installation and recovery](../series/0.2/upgrade.md).

| Component                 | Releases                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Backend and platform core | [hohu-admin Releases](https://github.com/aihohu/hohu-admin/releases)                 |
| Web application           | [hohu-admin-web Releases](https://github.com/aihohu/hohu-admin-web/releases)         |
| CLI                       | [hohu-cli Releases](https://github.com/aihohu/hohu-cli/releases)                     |
| Mobile client             | [hohu-admin-app Releases](https://github.com/aihohu/hohu-admin-app/releases)         |
| Desktop client            | [hohu-admin-desktop Releases](https://github.com/aihohu/hohu-admin-desktop/releases) |

This documentation covers the **0.1 product series**. Backend and Web releases use the same complete product version; matching numbers still require a verified combination. CLI versions are independent; run `hohu --version` to inspect yours. Mobile and desktop clients have no formal release in this product series.

## Current version status

This page is the single maintained entry point for public product status. Component Releases retain component history; the [versioning policy](https://github.com/aihohu/hohu-admin/blob/main/docs/VERSIONING.md) defines the rules.

| Component                     | Status                                                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Product 0.2.1                 | Candidate for independent installation on an empty database. Upgrades from 0.1.6 and 0.2.0 are unsupported.            |
| Backend / Web 0.2.0           | The 0.2.0 components are available. The product manifest is pending.                                                   |
| Product / Backend / Web 0.1.6 | Released with a verified, immutable product manifest.                                                                  |
| Docs                          | Manuals are maintained by series. Each product manifest pins the documentation snapshot at release.                    |
| CLI                           | Versioned separately. Product 0.1.6 was verified with CLI 0.1.16. The 0.2.1 candidate also uses only this CLI version. |
| App / Desktop                 | Unreleased and outside the 0.2.1 candidate combination.                                                                |

Product release and acceptance of a particular deployment are separate records. A later installation does not make the product release incomplete, and this page does not claim that every deployment has been tested. Later corrections update current guidance without replacing historical tags, images, evidence, or manifests.

## 0.1.6 release and compatibility

The **Backend/Web 0.1.6 components have been delivered, and the final linux/amd64 combination has passed acceptance and independent review**. This patch fixes tenant-scoped AI user creation/counting, atomic write completion, lost acknowledgement recovery, and safe display of unknown, cancelled, and preflight-rejected actions. Unknown outcomes must not be replayed merely to clear a conversation.

The final published digests have passed fresh installation, upgrade from original 0.1.5 images, and recovery to the original artifacts with **CLI 0.1.16 on linux/amd64**. Upgrades require a maintenance window and target database revision `d01010100101`. Recovery must cover the database, public and private files, original keys, and authorization revocations together. See [fixed artifacts and recovery](../operations/upgrade#fixed-artifacts).

The single [0.1.6 release.json](https://github.com/aihohu/hohu-admin/releases/download/v0.1.6/release.json) is public and validated: **the 0.1.6 product release is complete**. Download this non-overwritable manifest to select Backend/Web digests, the CLI version, supported platforms, evidence, and the pinned documentation snapshot. If it cannot be read or validated, stop the upgrade; component announcements alone do not establish product availability.

| Scope              | 0.1.6 compatibility and limitations                                                                                                                                                                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend / Web      | [Backend v0.1.6](https://github.com/aihohu/hohu-admin/releases/tag/v0.1.6) and [Web v0.1.6](https://github.com/aihohu/hohu-admin-web/releases/tag/v0.1.6), using the pinned digests from the original builds in the manifest                                         |
| Supported platform | `linux/amd64`; `linux/arm64` images and manifests were verified, but full runtime acceptance was not performed                                                                                                                                                       |
| Upgrade source     | Only the tested `0.1.5`; other starting versions are outside this upgrade commitment                                                                                                                                                                                 |
| CLI                | Only `0.1.16` was tested; manual digest pinning, without automatic manifest parsing or generic backup/restore commands                                                                                                                                               |
| Mobile / desktop   | `not_released`, with no compatible client release declared for this product                                                                                                                                                                                          |
| AI and recovery    | Actual tools, confirmation endpoints, transaction faults, and cold recovery were tested; external model content quality is not promised. Disable old AI write routes during recovery, and prove the complete authorization-version high-watermark in your deployment |

The 0.1.6 release flow preserves existing series and `latest` aliases; do not assume they select 0.1.6. Product qualification does not deploy your production environment. Verify networking, model configuration, credentials, backups, and recovery conditions in that environment.

## Before upgrading

1. Record application versions, CLI version and deployment configuration.
2. Review the supported database starting point and configuration changes.
3. Back up the installation and test the upgrade in a separate environment.
4. Follow [Upgrade and recovery](../operations/upgrade).

For installation, see the [quick start](../quick-start) or [server deployment](../deploy).

## Keep a runtime version record

| Item          | Record                                                                                       |
| ------------- | -------------------------------------------------------------------------------------------- |
| Images        | Repository, configured tag, actual image ID / digest; latest changes across pulls            |
| Source        | Tag or full commit SHA for each independent component                                        |
| CLI           | Output of hohu --version                                                                     |
| Database      | Current Alembic revision, database major version, and backup time                            |
| Configuration | Protected locations of matching configuration and secrets; publish only redacted information |

Source commits, image tags, and migration revisions identify different things. They are not interchangeable. This site does not claim that every latest component combination is release-tested.
