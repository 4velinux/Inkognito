'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const htmlPath = path.join(__dirname, '..', 'inkognito.html');
const htmlSource = fs.readFileSync(htmlPath, 'utf8');

function loadMarkdownHelpers() {
  const scriptMatch = htmlSource.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch, 'inline <script> block should exist in inkognito.html');

  const script = scriptMatch[1];
  const unicodeStart = script.indexOf('/* ---------- unicode styles ---------- */');
  const editingStart = script.indexOf('/* ---------- editing primitives ---------- */');
  const mdStart = script.indexOf('/* markdown + html paste */');
  const appStart = script.indexOf('/* ---------- app state ---------- */');

  assert.ok(unicodeStart >= 0 && editingStart > unicodeStart, 'unicode styles section found');
  assert.ok(mdStart >= 0 && appStart > mdStart, 'markdown section found');

  const snippet = [
    'var CP = function(n){ return String.fromCodePoint(n); };',
    script.slice(unicodeStart, editingStart),
    script.slice(mdStart, appStart),
    'module.exports = { restyle, plain, addMark, MARK, inlineMd, mdToUnicode, looksMd, hasRichHtml };'
  ].join('\n');

  const sandbox = { module: { exports: {} }, exports: {} };
  vm.runInNewContext(snippet, sandbox, { filename: 'inkognito-md-extract.js' });
  return sandbox.module.exports;
}

const md = loadMarkdownHelpers();

test('converts headings, bold, italic, bold-italic, strikethrough and inline code', () => {
  const input = [
    '## Weekly Update ##',
    '',
    'This is **bold**, *italic*, ***both***, ~~old~~, and `npm test`.',
    'Nested **bold with *italic* inside** and **run `git_status` now**.'
  ].join('\n');

  const out = md.mdToUnicode(input);
  const lines = out.split('\n');

  assert.equal(lines[0], md.restyle('Weekly Update', 'sansBold'));
  assert.equal(lines[1], '');
  assert.equal(
    lines[2],
    `This is ${md.restyle('bold', 'sansBold')}, ${md.restyle('italic', 'sansItalic')}, ${md.restyle('both', 'sansBoldItalic')}, ${md.addMark('old', md.MARK.strike)}, and ${md.restyle('npm test', 'mono')}.`
  );
  assert.equal(
    lines[3],
    `Nested ${md.restyle('bold with ', 'sansBold')}${md.restyle('italic', 'sansBoldItalic')}${md.restyle(' inside', 'sansBold')} and ${md.restyle('run ', 'sansBold')}${md.restyle('git_status', 'mono')}${md.restyle(' now', 'sansBold')}.`
  );
});

test('protects underscores in inline code and URLs from italic conversion', () => {
  const input = 'Check `my_var_name` and [the docs](https://example.com/a_b_c) plus https://example.org/x_y_z.';
  const out = md.mdToUnicode(input);

  assert.ok(out.includes(md.restyle('my_var_name', 'mono')));
  assert.ok(out.includes('the docs (https://example.com/a_b_c)'));
  assert.ok(out.includes('https://example.org/x_y_z'));
});

test('unwraps outer markdown fence copied from an AI terminal', () => {
  const input = [
    '```markdown',
    '# Launch Note',
    '',
    '- First point',
    '- [x] Shipped',
    '- [ ] Follow up',
    '> Keep it simple.',
    '```'
  ].join('\r\n');

  const out = md.mdToUnicode(input);
  assert.equal(out, [
    md.restyle('Launch Note', 'sansBold'),
    '',
    '• First point',
    '☑ Shipped',
    '☐ Follow up',
    '│ Keep it simple.'
  ].join('\n'));
});

test('converts embedded fenced code blocks to monospace without mangling symbols', () => {
  const input = [
    'Run this:',
    '```bash',
    '# comment',
    'echo "**not bold**" && foo_bar',
    '```',
    'Done.'
  ].join('\n');

  const out = md.mdToUnicode(input);
  assert.equal(out, [
    'Run this:',
    md.restyle('# comment', 'mono'),
    md.restyle('echo "**not bold**" && foo_bar', 'mono'),
    'Done.'
  ].join('\n'));
});

test('converts markdown tables, horizontal rules, ordered lists and escaped punctuation', () => {
  const input = [
    '| Tool | Requests |',
    '| --- | --- |',
    '| **Inkognito** | 0 |',
    '',
    '___',
    '1) First step',
    'Use \\*asterisks\\* literally.'
  ].join('\n');

  const out = md.mdToUnicode(input);
  assert.equal(out, [
    `${md.restyle('Tool', 'sansBold')} · ${md.restyle('Requests', 'sansBold')}`,
    `${md.restyle('Inkognito', 'sansBold')} · 0`,
    '',
    '━━━━━━━━━━',
    '1. First step',
    'Use *asterisks* literally.'
  ].join('\n'));
});

test('looksMd detects common markdown constructs without flagging plain prose', () => {
  assert.equal(md.looksMd('Just a normal sentence with 2 * 3 = 6 and foo_bar_baz.'), false);
  assert.equal(md.looksMd('- item one\n- item two'), true);
  assert.equal(md.looksMd('> A short quote'), true);
  assert.equal(md.looksMd('Read [the report](https://example.com) now'), true);
  assert.equal(md.looksMd('This is *important* today.'), true);
  assert.equal(md.looksMd('```js\nconst x = 1;\n```'), true);
  assert.equal(md.looksMd('---'), true);
});

test('hasRichHtml ignores terminal spans with normal weight/style and detects real formatting', () => {
  const terminalHtml = '<div style="font-weight: normal; font-style: normal; text-decoration: none; color: #fff">plain terminal text</div>';
  assert.equal(md.hasRichHtml(terminalHtml), false);

  const docsHtml = '<p><span style="font-weight: 700">Bold</span> and <em>italic</em></p>';
  assert.equal(md.hasRichHtml(docsHtml), true);
});
