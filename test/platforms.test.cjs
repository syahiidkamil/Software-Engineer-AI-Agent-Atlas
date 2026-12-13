// Other coding agents: AGENTS.md and .agents/skills/ are generated from the Claude Code files,
// and a file of the user's at one of those paths is never replaced.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { workspace, write, read, exists, script, scaffold, cli } = require('./helpers.cjs');
const platforms = require('../.claude/scripts/lib/platforms.cjs');

function seeded() {
  return workspace({ mode: 'multi' }, {
    'CLAUDE.md': '# CLAUDE.md\n\n## I Am ATLAS\n\n- @misc/self/atlas.md - identity\n- @NOTES.md - notes\n- @missing.md - not there\n',
    'misc/self/atlas.md': '# atlas\n',
    'NOTES.md': '# notes\n',
    '.claude/rules/workspace.md': '# Workspace\n',
    '.claude/skills/deploy/SKILL.md': '---\nname: deploy\ndescription: ship it\n---\nbody\n',
    '.claude/skills/deploy/providers/vercel.md': 'vercel notes\n',
    '.claude/commands/atlas/project.md': '---\ndescription: Manage projects: add, open\nargument-hint: "<add|open> [name]"\n---\n\nArguments: $ARGUMENTS\n',
    '.claude/commands/deploy/run.md': '---\ndescription: Deploy a project\ndisable-model-invocation: true\n---\n\nDeploy.\n',
    '.claude/agents/commit.md': '---\nname: commit\n---\ncommit things\n',
  });
}

test('platforms: on builds AGENTS.md and .agents/skills from CLAUDE.md, the skills and the commands', () => {
  const root = seeded();
  const on = script('platforms.cjs', ['on'], { root });
  assert.equal(on.status, 0, on.stderr);
  assert.deepEqual(JSON.parse(read(root, '.atlas/config.json')).platforms, ['codex', 'agy']);

  const agents = read(root, 'AGENTS.md');
  assert.ok(agents.startsWith(platforms.MARKER), 'marked as generated, so a later sync may replace it');
  assert.match(agents, /- `misc\/self\/atlas\.md`\n- `NOTES\.md`\n- `\.claude\/rules\/workspace\.md`/, 'the @imports become a list to read, since neither tool expands them');
  assert.doesNotMatch(agents, /missing\.md`\n/, 'an import that is not on disk is not listed as something to read');
  assert.doesNotMatch(agents, /(^|\s)@misc\//m, 'no @path import is left for a tool that would read it as plain text');
  assert.match(agents, /start one \(`commit`\)/, 'the subagents named are the ones in .claude/agents');
  assert.match(agents, /## I Am ATLAS/, 'the identity text of CLAUDE.md is carried over');

  assert.equal(read(root, '.agents/skills/deploy/SKILL.md'), read(root, '.claude/skills/deploy/SKILL.md'), 'a skill is copied as it is');
  assert.equal(read(root, '.agents/skills/deploy/providers/vercel.md'), 'vercel notes\n', 'with its reference files');

  const command = read(root, '.agents/skills/atlas-project/SKILL.md');
  assert.match(command, /^---\nname: atlas-project\ndescription: "Manage projects: add, open \(Claude Code: \/atlas:project\)"\n---\n/, 'a command is a skill named namespace-name; the description is quoted so a colon in it stays valid YAML');
  assert.match(command, /read it as what the user wrote after the skill name.*Expected: <add\|open> \[name\]\./);
  assert.match(command, /Arguments: \$ARGUMENTS/, 'the body is the command\'s own');

  assert.match(read(root, '.agents/skills/deploy-run/SKILL.md'), /description: "Only when the user asks for it by name\. Deploy a project/);
  assert.match(read(root, '.agents/skills/deploy-run/agents/openai.yaml'), /allow_implicit_invocation: false/, 'a command the model must not start by itself stays that way in Codex');
  assert.match(script('platforms.cjs', ['status'], { root }).stdout, /on: codex, agy\ngenerated files are up to date/);
});

test('platforms: sync follows the sources, and removes what it wrote for a skill or command that is gone', () => {
  const root = seeded();
  script('platforms.cjs', ['on'], { root });
  write(root, '.claude/skills/deploy/SKILL.md', '---\nname: deploy\ndescription: ship it safely\n---\nnew body\n');
  fs.rmSync(path.join(root, '.claude/commands/deploy'), { recursive: true });
  assert.match(script('platforms.cjs', ['status'], { root }).stdout, /behind their sources \(1\)[\s\S]*\.agents\/skills\/deploy\/SKILL\.md/);
  const sync = script('platforms.cjs', ['sync'], { root });
  assert.match(sync.stdout, /2 removed/, sync.stdout);
  assert.match(read(root, '.agents/skills/deploy/SKILL.md'), /new body/);
  assert.ok(!exists(root, '.agents/skills/deploy-run'), 'the folder of a removed command goes with its files');
  assert.ok(exists(root, '.agents/skills/atlas-project/SKILL.md'));
});

test('platforms: an AGENTS.md or a skill of the user\'s is kept, and off removes only what was generated', () => {
  const root = seeded();
  write(root, 'AGENTS.md', '# our own agent rules\n');
  write(root, '.agents/skills/deploy/SKILL.md', 'my own deploy skill for codex\n');
  write(root, '.agents/skills/mine/SKILL.md', 'another of mine\n');
  const on = script('platforms.cjs', ['on'], { root });
  assert.match(on.stdout, /kept yours: AGENTS\.md/);
  assert.equal(read(root, 'AGENTS.md'), '# our own agent rules\n');
  assert.equal(read(root, '.agents/skills/deploy/SKILL.md'), 'my own deploy skill for codex\n');
  assert.ok(!exists(root, '.agents/skills/deploy/providers/vercel.md'), 'no generated file is put beside a skill of theirs');
  assert.ok(exists(root, '.agents/skills/atlas-project/SKILL.md'), 'everything else is still built');

  const off = script('platforms.cjs', ['off'], { root });
  assert.equal(off.status, 0, off.stderr);
  assert.equal(read(root, 'AGENTS.md'), '# our own agent rules\n');
  assert.equal(read(root, '.agents/skills/mine/SKILL.md'), 'another of mine\n');
  assert.equal(read(root, '.agents/skills/deploy/SKILL.md'), 'my own deploy skill for codex\n');
  assert.ok(!exists(root, '.agents/skills/atlas-project') && !exists(root, platforms.RECORD));
  assert.equal(JSON.parse(read(root, '.atlas/config.json')).platforms, undefined);
  assert.match(script('platforms.cjs', ['sync'], { root }).stdout, /Other agents are off/, 'sync does not turn it back on');
});

test('scaffold: the other-agents answer builds the files from what was installed, and update rebuilds them', () => {
  const { dir, out } = scaffold(['3', 'Ada', '3', '', '', '', '3', '1', 'n'], { otherAgents: '2' });
  assert.match(out, /Agents:\s+Claude Code, Codex, Antigravity/);
  assert.deepEqual(JSON.parse(read(dir, '.atlas/config.json')).platforms, ['codex', 'agy']);
  assert.match(read(dir, 'AGENTS.md'), /- `misc\/self\/engineering\.md`/);
  assert.match(read(dir, 'AGENTS.md'), /partner Ada|Ada/, 'the identity carried over is this workspace\'s, with the partner\'s name');
  for (const skill of fs.readdirSync(path.join(dir, '.claude/skills'))) assert.ok(exists(dir, `.agents/skills/${skill}/SKILL.md`), `${skill} is available to the other agents`);
  assert.ok(exists(dir, '.agents/skills/atlas-project/SKILL.md') && exists(dir, '.agents/skills/qa-manual-test-run/SKILL.md'));
  const plan = JSON.parse(cli(['update', dir, '--json']).out);
  assert.ok(!plan.items.some((i) => i.path === 'AGENTS.md' || i.path.startsWith('.agents/')), 'update leaves generated files to the sync');

  fs.rmSync(path.join(dir, '.agents/skills/atlas-project'), { recursive: true });
  assert.equal(cli(['update', dir, '--apply']).status, 0);
  assert.ok(exists(dir, '.agents/skills/atlas-project/SKILL.md'), 'an applied update ends with a sync');

  const plain = scaffold(['3', 'Ada', '3', '', '', '', '3', '1', 'n']);
  assert.ok(!exists(plain.dir, 'AGENTS.md') && !exists(plain.dir, '.agents'), 'Claude Code only is the default: nothing extra is written');
});
