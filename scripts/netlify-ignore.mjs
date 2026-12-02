/**
 * Netlify "ignore" check: decides whether a push needs a new production build.
 * Each successful production deploy costs Netlify credits, so we skip builds
 * that can't change what visitors see.
 *
 * Exit 0 = skip the build. Exit 1 = build as usual.
 *
 * It compares the new commit with the commit that's LIVE right now (published
 * by the site at /build-info.json), falling back to Netlify's CACHED_COMMIT_REF.
 * Missing history is fetched first (Netlify's clone can be shallow).
 *
 * A build is skipped only when EVERY changed file is one of:
 *   - a blog post that is a draft (or doesn't exist) both live AND in the new
 *     commit, e.g. saving or editing a hidden draft, or deleting a never-published one
 *   - a file the site build never reads (README.md, CLAUDE.md, .claude/**)
 *
 * Anything else (publishing, unpublishing, editing a live post, code, styles…)
 * builds. When in doubt (no base commit, git error, not production) it builds.
 * Runs on Netlify's fixed Node 18, using only built-in modules.
 *
 * Wired up in netlify.toml → [build] ignore.
 */
import { execFileSync } from 'node:child_process';

const BUILD = 1;
const SKIP = 0;
const SITE = process.env.URL || 'https://arnavdiddi.netlify.app';
const to = process.env.COMMIT_REF;

function finish(code, reason) {
  console.log(`[ignore] ${code === SKIP ? 'Skipping build' : 'Building'}: ${reason}`);
  process.exit(code);
}

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] });
}
function tryGit(...args) {
  try {
    return git(...args);
  } catch {
    return null;
  }
}
const hasCommit = (sha) => tryGit('cat-file', '-e', `${sha}^{commit}`) !== null;

/** Make sure a commit is in the local clone, fetching more history if needed. */
function ensureCommit(sha) {
  if (hasCommit(sha)) return true;
  if (tryGit('rev-parse', '--is-shallow-repository')?.trim() === 'true') tryGit('fetch', '--quiet', '--unshallow');
  if (hasCommit(sha)) return true;
  tryGit('fetch', '--quiet', 'origin', sha);
  return hasCommit(sha);
}

/** The commit the live site was built from, via /build-info.json. */
async function liveCommit() {
  try {
    const res = await fetch(new URL('/build-info.json', SITE), { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const { commit } = await res.json();
    return typeof commit === 'string' && /^[0-9a-f]{40}$/.test(commit) ? commit : null;
  } catch {
    return null;
  }
}

/** File contents at a commit, or null if the file doesn't exist there. */
const fileAt = (ref, path) => tryGit('show', `${ref}:${path}`);

/** True if the Markdown file has `draft: true` in its frontmatter (or doesn't exist). */
function isHidden(raw) {
  if (raw === null) return true;
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return !!fm && /^draft:\s*true\s*(#.*)?$/m.test(fm[1]);
}

const NOT_IN_BUILD = [/^README\.md$/, /^CLAUDE\.md$/, /^\.claude\//];
const BLOG_POST = /^src\/content\/blog\/[^/_][^/]*\.md$/;

if (!to) finish(BUILD, 'COMMIT_REF is not set');
if (process.env.CONTEXT && process.env.CONTEXT !== 'production') finish(BUILD, `${process.env.CONTEXT} builds are free; not skipping`);

// Candidate base commits, best first.
const candidates = [];
const live = await liveCommit();
if (live) candidates.push(['live site', live]);
const cached = process.env.CACHED_COMMIT_REF;
if (cached && cached !== to) candidates.push(['CACHED_COMMIT_REF', cached]);

let base = null;
for (const [label, sha] of candidates) {
  // Same commit as live = a deliberate redeploy (e.g. after changing env vars): always build.
  if (sha === to) finish(BUILD, `this commit (${to.slice(0, 7)}) is already live, so this is a deliberate redeploy`);
  if (ensureCommit(sha)) {
    base = { label, sha };
    break;
  }
  console.log(`[ignore] ${label} commit ${sha.slice(0, 7)} is not in the clone and could not be fetched`);
}
if (!base) finish(BUILD, `no base commit to compare against (live: ${live ? live.slice(0, 7) : 'unknown'}, cached: ${cached ? cached.slice(0, 7) : 'unset'})`);

const diff = tryGit('diff', '--name-only', '--no-renames', base.sha, to);
if (diff === null) finish(BUILD, `could not compare ${base.sha.slice(0, 7)}..${to.slice(0, 7)}`);
const changed = diff.split('\n').filter(Boolean);
if (changed.length === 0) finish(SKIP, `no file changes since the ${base.label} commit ${base.sha.slice(0, 7)}`);

for (const path of changed) {
  if (NOT_IN_BUILD.some((re) => re.test(path))) continue;
  if (BLOG_POST.test(path) && isHidden(fileAt(base.sha, path)) && isHidden(fileAt(to, path))) continue;
  finish(BUILD, `${path} affects the live site (compared with the ${base.label} commit ${base.sha.slice(0, 7)})`);
}

finish(SKIP, `only hidden drafts or non-site files changed since the ${base.label} commit ${base.sha.slice(0, 7)} (${changed.join(', ')})`);
