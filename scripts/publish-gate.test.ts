import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';
import { advocates } from '../src/content/advocates';
import { copyReview, firm } from '../src/content/firm';
import { findPlaceholders, runGate, unapproved } from './publish-gate.mjs';

const roots: string[] = [];
afterEach(() => roots.splice(0).forEach((root) => rmSync(root, { recursive: true, force: true })));

function build(html: string, dist = '.next') {
  const root = mkdtempSync(join(tmpdir(), 'gate-'));
  roots.push(root);
  mkdirSync(join(root, dist, 'server', 'app'), { recursive: true });
  writeFileSync(join(root, dist, 'server', 'app', 'contact.html'), html);
  return root;
}

// Clearly fake fixtures.
const approved = async () => ({
  firm: { status: 'approved' },
  copyReview: { status: 'approved' },
  advocates: [{ status: 'approved', slug: 'fixture' }],
});

describe('findPlaceholders', () => {
  test('reads text and labelling attributes, decoding entities', () => {
    const html =
      '<head><title>[T]</title><meta name="d" content="[META]"></head><img alt="[ALT]"><a aria-label="[LABEL]" title=\'&#91;TIP]\'>Mumbai <!-- -->[PIN CODE]</a>';

    expect(findPlaceholders(html).sort()).toEqual(['[ALT]', '[LABEL]', '[META]', '[PIN CODE]', '[T]', '[TIP]'].sort());
  });

  test('ignores class names, scripts, styles and comments', () => {
    const html = '<div class="w-[10px] [a>b]:x" data-x="[1]">ok</div><script>a[0]</script><style>a[href]{}</style><!-- [c] -->';

    expect(findPlaceholders(html)).toEqual([]);
  });
});

describe('runGate', () => {
  test('passes only with approved content and clean pages', async () => {
    const result = await runGate({ root: build('<p>Contact</p>'), load: approved });

    expect(result.code).toBe(0);
  });

  test('fails and lists pages and placeholders', async () => {
    const result = await runGate({ root: build('<p>[FIRM EMAIL]</p>'), load: approved });

    expect(result.code).toBe(1);
    expect(result.lines.join('\n')).toMatch(/\/contact\n\s+\[FIRM EMAIL\]/);
  });

  test('fails when content cannot be read or no page was built', async () => {
    const unreadable = await runGate({ root: build('<p>ok</p>') });
    const empty = await runGate({ root: join(tmpdir(), 'no-such-build'), load: approved });

    expect([unreadable.code, empty.code]).toEqual([1, 1]);
    expect(unreadable.lines.join()).toContain('could not read src/content');
  });

  test('--list reports review placeholders without failing', async () => {
    const result = await runGate({ root: build('<p>[DATE]</p>', '.next-review'), list: true });

    expect(result.code).toBe(0);
    expect(result.lines.join()).toContain('[DATE]');
  });

  test('names every unapproved entry', () => {
    const lines = unapproved({ firm: { status: 'proposed' }, copyReview: undefined, advocates: [{ status: 'in_review', slug: 'x' }] });

    expect(lines).toEqual(['copyReview (src/content/copy.ts wording): missing', 'firm: proposed', 'advocate x: in_review']);
  });

  test('fails against the real content today', () => {
    expect(unapproved({ firm, copyReview, advocates })).toHaveLength(4);
  });
});
