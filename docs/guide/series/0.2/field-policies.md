---
title: '0.2 candidate: system field permissions'
description: 'Object coverage, menu and role boundaries, six purposes, candidate activation, files, AI and policy repair.'
---

# 0.2 candidate: system field permissions

**0.2.1 candidate.** See the [series overview](index.md) for matching sources, the [installation guide](upgrade.md) for shutdown and recovery, and [release notes](../../reference/versions.md) for product status. App and Desktop are outside this scope.

## Coverage and authorization boundaries {#how-policies-affect-user-operations}

The catalog contains 23 objects, 250 fields and 128 actions. Role settings show only the fields and purposes exposed by each module. Passwords in plain text, secrets and tenant boundaries remain protected by the server.

| Area                          | Objects                                                                                                                       |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Ordinary and relation objects | Users, dictionary types, dictionary items, data-scope examples, roles, departments and menus                                  |
| Configuration and scheduling  | Configuration, settings and job definitions                                                                                   |
| Transfer and files            | Files, import batches, export tasks and transfer audits                                                                       |
| AI and log delivery           | Agents, conversations, messages, AI operation logs, routing logs and feedback, system operation logs, login logs and job logs |

Menu and function permissions allow an action; data scope limits records; field rules allow a field for a particular purpose. All three must hold. A field grant from one role cannot borrow another role's wider record scope. Explicit deny wins for the same record. `R_SUPER` does not bypass business field rules. Minimal identity, navigation, public account capabilities and platform controls have fixed protocols; they cannot copy or authorize arbitrary business fields.

Policies belong to one tenant, role and business object. Platform access cannot grant tenant data. A new tenant does not inherit the default tenant’s rules. When the platform first enables an eligible Hosted tenant, it activates that tenant’s initial policy. Keep tenants being prepared or disabled isolated.

## Configure from role management

In **Role Management**, find the target role and open **Configure permissions**. Select **Field permissions** on the menu name row. The matrix shows a row per field and six purposes. Changing menu or button selections updates which cells can be edited. Bulk changes respect prerequisites and supported purposes.

Operators can manage only eligible roles within their tenant. Once the tenant is active and the API returns `saveEffective=true`, `system:role:field-policy-view` grants read access to the settings. Operators with `system:role:field-policy-edit` can open, preview and save field settings without a separate view grant. Menu changes also require `system:role:menu-auth`. **Save** submits menu and field changes together. A failed check rolls back the entire change. The next request uses the saved permissions. Cancelling discards unsaved edits.

If role details are unavailable during repair, clear business filters and identify eligible roles by ID.

**View and filter are separate.** A role that can view nicknames but filter only by username and status sees the nickname column without a nickname search box.

| Purpose | Meaning                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------- |
| View    | View permitted plain or masked values in registered lists, details and derived displays              |
| Filter  | Registered filtering, matching, sorting, joins or aggregation                                        |
| Create  | Fields accepted by ordinary creation                                                                 |
| Update  | Fields accepted by ordinary updates, independently of read access                                    |
| Import  | Separate creation, update and matching checks, including defaults and relations filled by the server |
| Export  | Intersection with read, record scope and the export function permission                              |

These purposes do not automatically cover password reset, relation delegation, publication or job execution. Custom buttons need a registered backend action and field-purpose mapping. A button grants no additional field access; import cannot borrow ordinary create/update grants.

### Choose a mode

- **Restrict selected fields** works for a few exceptions. To keep nicknames visible but out of exports, restrict only nickname export. Newly reviewed and activated ordinary fields follow the relevant function. Fields requiring separate grants still need explicit approval.
- **Allow selected fields only** works for a fixed set. Start empty or copy the currently available fields. If five of 50 fields can be viewed, field 51 stays unavailable until selected.
- Existing rules remain in effect. Unbound ordinary fields use the module defaults where object modes are supported. Mask or hide contacts within the available options. Departments expose only declared contact purposes. Self-service, role assignment and department assignment use their own actions.
- Select or clear a filtered set, row or column. Bulk grants skip structural fields and passwords. An import check box controls field use. The import process and server still validate creation and updates to existing records.

## First activation and maintenance

The server defines a minimum self-service baseline for `own-account`. It gives no management access to other users’ fields. Existing restrictions on self-service contact details still apply.

Initial setup and tenant maintenance use the same role entry. Preflight requires an enabled `R_SUPER` role and explicit view, edit and activation grants. Activation and freezing use `system:role:field-policy-activate`. A maintenance draft leaves the active policy unchanged. Preview omits business values. Review the entire tenant manifest, check readiness and confirm activation.

| State or operation | Behavior                                                                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `preparing`        | Generic state exists; business fields fail closed while authorized repair controls remain available                                       |
| ready              | Establish a bounded readiness watermark for the complete candidate, without switching active policy; at most 15 minutes                   |
| activate           | Atomically switch the complete tenant manifest under current qualification, versions and epochs                                           |
| `enforcing`        | Business operations use the active policy. The role settings above describe when ordinary saves take effect.                              |
| `frozen`           | Freeze the object and its source-dependent closure, preserving history and repair; recovery requires verification and explicit activation |

The deployment must also supply a server-owned qualification bound to the exact Backend build, catalog and complete surface evidence. Missing or expired qualification permits candidate repair but blocks ready/activate. Confirm both steps separately. Candidate, authority, catalog or epoch changes invalidate readiness. An enforced policy cannot revert to legacy compatibility. Preserve the request ID for an unknown outcome and check its receipt without resubmitting. Identity handoff clears drafts; old dialogs and late responses cannot act on the new identity.

See the pinned [management contract](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/FIELD-POLICY-MANAGEMENT.md) and [storage contract](https://github.com/aihohu/hohu-admin/blob/0170cec9bbbf48e9456438849b4f408bede04f8e/docs/FIELD-POLICY-STORAGE.md) for APIs and qualification format. New management IDs, versions and epochs are decimal strings. A browser cannot supply tenant, actor or qualification assertions.

## Lists, relations, import and downloads {#editing-querying-and-downloading}

Hidden fields are omitted from DTOs; `null` means a real empty value. Web columns follow the actual projection instead of showing a whole unauthorized column with a placeholder. Per-record differences never fill in hidden values. Hidden export columns are omitted. Write-only fields do not refill the original value. Untouched replacement inputs are omitted; explicitly edited empty values follow the field contract for empty strings or null.

The new Web submits actual changes. Every field carried by an old whole-object form must be writable, even if unchanged. Use the matching Web after rejection; do not retry repeatedly or rely on a version header. Replacing a relation set requires complete visibility and replacement authority. Derived owner, department and role names also require source-field access. Query checks cover the full scope, including filters, ordering and total, rather than only the displayed page.

Templates, import preview, defaults, matching and final writes use the registered contract. Export uses the current read/export intersection. Error files, exports and old download links recheck current authority, lineage and file contents. Regenerate under current permission when `FIELD_TRANSFER_REGENERATE_REQUIRED` is returned. A raw address cannot replace authenticated download.

## AI, audit and background delivery {#ai-and-historical-records}

### AI user creation (default role)

Starting with 0.2.1, the console and AI tool apply the same field checks when creating a user. Omitting the phone number requires no write permission for it. Submitting a number requires permission to set it. Assigning the default role and primary department still requires authorization. Permission revocation between preview and confirmation blocks the pending creation. Repeating a successful confirmation creates no duplicate account.

### History and delivery

Model context, tool preview, confirmation, execution, history, cache and final delivery recheck registered purpose and sources. Authority or epoch changes can require a new preview. A successful write does not become failed because its result is hidden; unknown outcomes must not be re-executed. Model prose does not replace tool cards or database facts.

Users retain their own ordinary messages without business references. Apply current access to historical business cards. Withhold files and business content that lack trustworthy provenance and preserve audit facts. Log access does not expose all request parameters, error bodies or model output. Configuration and job parameters follow dynamic-value and task specifications; field allow cannot open arbitrary secrets or code. Background jobs, recovery and expiry scanning share the same shutdown and delivery boundaries.
