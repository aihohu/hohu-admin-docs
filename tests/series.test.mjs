import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { URL } from 'node:url';
import test from 'node:test';
import { guidePaths, navigation } from '../docs/.vitepress/navigation.mjs';

const paths = [
  'series/index',
  'series/0.1/index',
  'series/0.2/index',
  'series/0.2/field-policies',
  'series/0.2/upgrade'
];

test('both series have actual published pages, bilingual navigation and upgrade entry points', async () => {
  for (const path of paths) {
    assert.ok(guidePaths.includes(path), `Series route missing: ${path}`);
    for (const lang of ['en', 'zh']) {
      const prefix = lang === 'zh' ? 'zh/' : '';
      const content = await readFile(new URL(`../docs/${prefix}guide/${path}.md`, import.meta.url), 'utf8');
      assert.match(content, /^title: .+/m);
      assert.ok(navigation(lang).sidebar[`/${prefix}guide/${path}`]);
    }
  }
});

test('series identity follows registered paths, preserves language and never invents a stable fallback', async () => {
  const { seriesContext } = await import('../docs/.vitepress/series.mjs');
  for (const prefix of ['', 'zh/']) {
    assert.equal(seriesContext(`${prefix}guide/user/users.md`).series, '0.1');
    for (const path of ['series/0.2/index', 'series/0.2/upgrade', 'reference/v020-candidate']) {
      const context = seriesContext(`${prefix}guide/${path}.md`);
      assert.equal(context.series, '0.2');
      assert.equal(context.status, 'unreleased');
      assert.equal(context.stableUrl, `/${prefix}guide/series/0.1/`);
      assert.equal(context.candidateUrl, `/${prefix}guide/series/0.2/`);
    }
    assert.equal(seriesContext(`${prefix}guide/reference/versions.md`).series, null);
    assert.equal(seriesContext(`${prefix}guide/series/index.md`).series, null);
  }
  for (const file of ['index.md', 'zh/index.md', '404.md', 'guide/unknown.md', 'guide/series/0.3/index.md']) {
    assert.equal(seriesContext(file), null);
  }
});

test('0.2.1 candidate distinguishes component releases, installation and user creation in both languages', async () => {
  for (const prefix of ['', 'zh/']) {
    const read = path => readFile(new URL(`../docs/${prefix}guide/${path}.md`, import.meta.url), 'utf8');
    const versions = await read('reference/versions');
    const index = await read('series/index');
    const overview = await read('series/0.2/index');
    const upgrade = await read('series/0.2/upgrade');
    const policy = await read('series/0.2/field-policies');
    for (const page of [versions, index, overview, upgrade, policy]) {
      assert.match(page, /0\.2\.1/);
      assert.doesNotMatch(page, /releases\/download\/v0\.2\.[01]\/release\.json/);
    }
    assert.match(versions, prefix ? /0\.2\.0 组件已发布/ : /0\.2\.0 components are available/);
    assert.match(versions, prefix ? /产品清单尚未发布/ : /product manifest is pending/);
    assert.match(index, prefix ? /0\.2\.1 候选/ : /0\.2\.1 candidate/);
    assert.match(
      upgrade,
      prefix ? /不支持从 0\.1\.6 或 0\.2\.0 升级/ : /does not support upgrades from 0\.1\.6 or 0\.2\.0/
    );
    assert.match(upgrade, /0\.1\.16/);
    assert.match(upgrade, /manual_digest_override/);
    assert.match(policy, prefix ? /AI 创建用户（默认角色）/ : /AI user creation \(default role\)/);
    assert.match(policy, prefix ? /主部门/ : /primary department/);
    assert.match(policy, prefix ? /撤权/ : /revocation/);
  }
});

test('legacy candidate links retain section anchors and point to one fixed-source candidate manual', async () => {
  for (const prefix of ['', 'zh/']) {
    const read = path => readFile(new URL(`../docs/${prefix}guide/${path}.md`, import.meta.url), 'utf8');
    const old = await read('reference/v020-candidate');
    assert.match(old, prefix ? /^# 0.2 候选：用户字段策略$/m : /^# 0.2 candidate: user field policies$/m);
    assert.match(old, /series\/0\.2\/field-policies/);
    const anchors = prefix
      ? ['策略怎样影响用户操作', '编辑、查询和下载', 'ai-与历史记录', '升级与恢复边界']
      : [
          'how-policies-affect-user-operations',
          'editing-querying-and-downloading',
          'ai-and-historical-records',
          'upgrade-and-recovery-boundaries'
        ];
    for (const anchor of anchors) assert.ok(old.includes(`{#${anchor}}`));
    const policy = await read('series/0.2/field-policies');
    for (const anchor of anchors.slice(0, 3)) assert.ok(policy.includes(`{#${anchor}}`));
    const upgrade = await read('series/0.2/upgrade');
    const overview = await read('series/0.2/index');
    const backend = '0170cec9bbbf48e9456438849b4f408bede04f8e';
    const web = 'e28e41ab92a51800c50e36cb753822a8fc784249';
    assert.ok(overview.includes(`hohu-admin/tree/${backend}`));
    assert.ok(overview.includes(`hohu-admin-web/tree/${web}`));
    assert.match(policy, prefix ? /23 个对象、250 个字段和 128 个动作/ : /23 objects, 250 fields and 128 actions/);
    assert.match(policy, /R_SUPER/);
    assert.match(policy, /system:role:field-policy-view/);
    assert.match(policy, /system:role:field-policy-edit/);
    assert.match(policy, /system:role:menu-auth/);
    assert.match(policy, /saveEffective/);
    assert.match(policy, prefix ? /打开、预览和保存/ : /open, preview and save/);
    assert.match(policy, /system:role:field-policy-activate/);
    assert.match(policy, prefix ? /仅限制所选字段/ : /Restrict selected fields/);
    assert.match(policy, prefix ? /仅允许所选字段/ : /Allow selected fields only/);
    assert.match(policy, prefix ? /下次请求/ : /next request/);
    assert.match(upgrade, /e020ac100006/);
    assert.match(upgrade, /controlled_install prepare/);
    assert.match(upgrade, /controlled_install resume/);
    assert.match(upgrade, /hohu deploy --no-migrate/);
    assert.match(upgrade, /--bootstrap/);
    assert.match(upgrade, /--policy-web-commit/);
    assert.match(upgrade, /--policy-web-directory/);
    assert.match(upgrade, /--console-origin/);
    assert.match(upgrade, /prepared-admission-closed/);
    assert.doesNotMatch(overview + policy + upgrade, /e020f3b00001|controlled_install policy-prepare/);
    const versions = await read('reference/versions');
    assert.match(versions, prefix ? /独立安装/ : /independent installation/);
    for (const page of [overview, policy, upgrade]) {
      const links = [...page.matchAll(/github\.com\/aihohu\/hohu-admin(-web)?\/(?:blob|tree)\/([^/)]+)/g)];
      assert.ok(links.length > 0);
      for (const [, isWeb, revision] of links) {
        assert.equal(revision, isWeb ? web : backend);
      }
    }
    assert.match(policy, /FIELD_TRANSFER_REGENERATE_REQUIRED/);
    assert.match(policy, /own-account/);
    for (const state of ['preparing', 'enforcing', 'frozen']) assert.ok(policy.includes(state));
    assert.match(upgrade, /0\.1\.6/);
    assert.match(upgrade, /Ctrl\+C/);
    assert.match(upgrade, /epoch/);
  }
});
