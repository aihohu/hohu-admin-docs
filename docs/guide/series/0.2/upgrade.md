---
title: '0.2 candidate: upgrade and recovery'
description: 'Version, shutdown, qualification, controlled installation, CLI handoff and consistent recovery for system field permissions.'
---

# 0.2 candidate: upgrade and recovery

**Unreleased.** This page supports candidate evaluation and isolated rehearsals. The [overview](index.md) pins matching sources; [field permissions](field-policies.md) describes current authority. Only the eventual immutable manifest establishes supported platforms, image digests, CLI combinations and upgrade sources.

## Independent installation and first activation

**0.2.1 requires an empty database and does not support upgrades from 0.1.6 or 0.2.0.** Use matching Backend and Web versions. The evaluation targets Linux amd64, PostgreSQL 15 and Redis 7. The API and scheduler share one Backend build. Pin the matching host controller and its dependencies. Direct startup supports a combined process or a separate scheduler. For Compose, follow the additional handoff below. Keep the same console address and business database throughout.

1. Follow the [installation guide](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/CONTROLLED-INSTALL.md) to prepare the inventory, persistent storage, one non-superuser application role and the verified Web build. Keep maintenance access and the initial password on the host. Supply a server-owned `FIELD_POLICY_QUALIFICATION_FILE` using schema 2, at most 1 MiB and valid for at most 24 hours. Bind it to the exact Backend commit, migration `e020ac100006`, catalog and complete acceptance evidence.
2. On the host run `python -m tools.ops.controlled_install prepare`. For a fresh database include `--bootstrap`. Supply the inventory, control directory, console address and Web files as documented. Specify the build directory with `--policy-web-directory` and bind the full Web commit using `--policy-web-commit`. For direct startup, let the controller listen on the original console port. With an HTTPS proxy, set `--console-origin` to the original console origin, preserve Host and temporarily forward the entire console to the local controller. Keep other writers out. Do not run an initialization script separately or use `stamp head` to skip migrations.
3. Sign in at the same console and open **Configure permissions** from Role Management. For each tenant, preview changes, save drafts, review and confirm the complete manifest, check readiness and confirm activation. Return to the role list and end the preparation session. Wait for the host command to exit. Verify `prepared-admission-closed` and the `install.json` receipt. Business access remains closed.
4. Run `python -m tools.ops.controlled_install resume` with the same inventory and control directory. Include `--bootstrap` again for the fresh installation. The controller verifies qualification, build, database, deployment, process state, receipts and the shutdown interval. Success restores database admission only. Start the paired services. Verify sign-in, user creation, role changes and revocation from the same console and rotate the initial password before admitting traffic.

## Controlled handoff with CLI 0.1.16

Use only CLI 0.1.16 with manual image digest overrides (`manual_digest_override`). In an isolated environment, run `hohu deploy init`. Follow the [installation guide](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/CONTROLLED-INSTALL.md) and use the [Compose override](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/deploy/controlled/docker-compose.override.yml) with the dedicated network, external database and cache. Pull images for the chosen platform and pin their digests. The migrator, API and scheduler share one Backend image. Pin Web separately. Web defaults to single tenant mode. Hosted requires the matching Web build and backend configuration.

Do not run `hohu init`, plain `hohu deploy` or a standalone seed script before controlled setup. Once the host completes the steps above and verifies admission, return to the CLI project and run `hohu deploy --no-migrate`. The CLI does not check host receipts. Keep the default migrator out of this flow. Verify actual images and the standalone scheduler. If recreating the API changes its address, reload or recreate the Web proxy with the same Compose configuration and check login and AI streaming.

## Maintenance for existing deployments

For maintenance on the same version, use a real inventory and omit `--bootstrap` from both commands. Back up the database, public and private files, keys, configuration and independent revocation records. Isolate traffic and stop the API, scheduler, AI recovery and expiry tasks, and external writers. Prevent re-entry and verify zero connections and prepared transactions. Ctrl+C alone cannot establish this. Follow the [maintenance protocol](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/AUTHORIZATION-MAINTENANCE.md) for every shutdown. Keep admission closed on failure, cancellation, uncertain commit or missing evidence and reconcile receipts.

## Consistent recovery and prohibited rollback

Even a preactivation restore requires matching application, database, files and key. After activation, do not reconnect Backend 0.1.6 or expose reads, downloads and AI after restoring an old database. Isolate entry points, establish revocation and policy continuity using records independent of the backup, reconcile completed/unknown side effects and recover forward with a version supporting the current policy.

Keep affected surfaces closed when files or keys are missing, only the database is backed up, or revocation facts are incomplete. Raising a backup's epoch cannot create evidence. Do not re-sign old confirmations, re-execute unknown outcomes or claim unproven history and old links. DDL downgrade refuses generic policy facts; deleting tables or reverting to an empty database is not consistent recovery. See the [database migration manual](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/DATABASE-MIGRATIONS.md).
