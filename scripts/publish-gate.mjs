// Publication gate. Runs after `next build`: fails on unapproved content or any "[" a visitor
// could read. `--list` reports the placeholders in the review build without failing.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TAG = /<[a-zA-Z/!](?:"[^"]*"|'[^']*'|[^'">])*>/g;
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", lbrack: '[', lsqb: '[', rbrack: ']', rsqb: ']', nbsp: ' ' };

const decode = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name) => {
    if (name[0] !== '#') return ENTITIES[name] ?? whole;
    const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
    return code <= 0x10ffff ? String.fromCodePoint(code) : whole;
  });

const attribute = (tag, name) => {
  const match = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag);
  return match ? (match[1] ?? match[2]) : null;
};

/** Text nodes plus alt, aria-label, title and meta content. Class names are never read. */
export function readableStrings(html) {
  const source = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ');
  const attributes = (source.match(TAG) ?? []).flatMap((tag) =>
    ['alt', 'aria-label', 'title', ...(/^<meta\b/i.test(tag) ? ['content'] : [])]
      .map((name) => attribute(tag, name))
      .filter((value) => value !== null),
  );
  return [...source.split(TAG), ...attributes].map((value) => decode(value).trim()).filter(Boolean);
}

export function findPlaceholders(html) {
  const found = readableStrings(html)
    .filter((value) => value.includes('['))
    .flatMap((value) => value.match(/\[[^[\]]*\]?/g) ?? []);
  return [...new Set(found)];
}

const htmlFiles = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true }).map(String).filter((file) => file.endsWith('.html')).sort()
    : [];

export function scanBuild(dir) {
  const files = htmlFiles(dir);
  const pages = files
    .map((file) => ({
      page: `/${file.replace(/\.html$/, '').replace(/^index$/, '')}`,
      placeholders: findPlaceholders(readFileSync(join(dir, file), 'utf8')),
    }))
    .filter((entry) => entry.placeholders.length > 0);
  return { count: files.length, pages };
}

export function unapproved({ copyReview, firm, advocates }) {
  return [
    ['copyReview (src/content/copy.ts wording)', copyReview],
    ['firm', firm],
    ...advocates.map((advocate) => [`advocate ${advocate.slug}`, advocate]),
  ]
    .filter(([, entry]) => entry?.status !== 'approved')
    .map(([label, entry]) => `${label}: ${entry?.status ?? 'missing'}`);
}

/** The content files import types only, so Node can load them directly. */
async function loadContent(root) {
  const load = (file) => import(pathToFileURL(join(root, 'src/content', file)).href);
  const [{ firm, copyReview }, { advocates }] = await Promise.all([load('firm.ts'), load('advocates.ts')]);
  return { firm, copyReview, advocates };
}

const describePages = (pages) =>
  pages.flatMap(({ page, placeholders }) => [`  ${page}`, ...placeholders.map((item) => `    ${item}`)]);

export async function runGate({ root, list = false, load = loadContent }) {
  const dir = join(root, list ? '.next-review' : '.next', 'server', 'app');
  const { count, pages } = scanBuild(dir);
  if (count === 0) {
    const build = list ? 'npm run build:review' : 'next build';
    return { code: list ? 0 : 1, lines: [`No built pages in ${relative(root, dir)}. Run \`${build}\` first.`] };
  }
  if (list) {
    const header = `Placeholders in the review build (${count} pages checked):`;
    return { code: 0, lines: [header, ...(pages.length ? describePages(pages) : ['  none'])] };
  }

  let content;
  try {
    content = unapproved(await load(root));
  } catch (error) {
    content = [`could not read src/content (${error.message})`];
  }
  if (pages.length === 0 && content.length === 0) {
    return { code: 0, lines: [`Publication gate passed (${count} pages checked).`] };
  }
  return {
    code: 1,
    lines: [
      'Publication gate FAILED. This build must not be published.',
      ...(content.length ? ['Content not approved:', ...content.map((item) => `  ${item}`)] : []),
      ...(pages.length ? ['Placeholders on public pages:', ...describePages(pages)] : []),
    ],
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
  const list = process.argv.includes('--list');
  const result = await runGate({ root, list });
  const noSiteUrl = !list && !process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const code = noSiteUrl ? 1 : result.code;
  const lines = noSiteUrl ? [...result.lines, 'NEXT_PUBLIC_SITE_URL is not set: canonical links and the sitemap would point to localhost.'] : result.lines;
  process.stdout.write(`${lines.join('\n')}\n`);
  process.exitCode = code;
}
