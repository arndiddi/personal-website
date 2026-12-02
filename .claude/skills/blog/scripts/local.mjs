/**
 * Local mode for the /blog skill: used on Arnav's own computer, where there is no API key.
 *
 * Instead of calling the Blog API, it edits src/content/blog/<slug>.md in this repo and
 * commits + pushes just that file with the computer's existing GitHub login. Netlify then
 * rebuilds exactly as it does for API posts (hidden-draft-only pushes skip the rebuild).
 *
 * Posts are always read from GitHub's main branch (after a fetch), so posts written from
 * other devices through the API are included. Writes refuse to run when local main has
 * commits that aren't on GitHub yet, because pushing would publish those too.
 *
 * Preview commands write the post into the working tree only (never committed), so the dev
 * server shows it at http://localhost:4322/blog/<slug> with its "Draft preview" banner.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const POSTS_DIR = 'src/content/blog';
const BRANCH = 'main';
const REMOTE = 'origin';
const LIVE_SITE = 'https://arnavdiddi.netlify.app';
const PREVIEW_SITE = (process.env.BLOG_PREVIEW_URL || 'http://localhost:4322').replace(/\/$/, '');

const CREATE_KEYS = new Set(['title', 'description', 'content', 'slug', 'tags', 'featured', 'pubDate']);
const UPDATE_KEYS = new Set(['title', 'description', 'content', 'tags', 'featured', 'pubDate']);

export async function runLocal(ctx) {
  const { root, cmd, a, b, c, publishNow, out, die, readJsonFile, readBody, slugArg, reason } = ctx;

  let md;
  try {
    md = await import(pathToFileURL(join(root, 'src/lib/api/markdown.ts')).href);
  } catch (e) {
    die(`Local mode needs Node 22.18 or newer (run: source ~/.nvm/nvm.sh && nvm use 22). Details: ${e.message}`);
  }
  const { parsePost, serializePost, slugify, today, SLUG_RE } = md;

  /* ───────── git helpers ───────── */
  function git(...args) {
    return gitRaw(...args).trim();
  }
  /** Untrimmed output, for file contents (they must match the files on disk byte for byte). */
  function gitRaw(...args) {
    try {
      return execFileSync('git', args, { cwd: root, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (e) {
      const err = new Error(String(e.stderr || e.message).trim());
      err.gitFailed = true;
      throw err;
    }
  }
  const tryGit = (...args) => {
    try {
      return git(...args);
    } catch {
      return null;
    }
  };
  const pathFor = (slug) => `${POSTS_DIR}/${slug}.md`;
  const remoteRef = `${REMOTE}/${BRANCH}`;

  let fetched = false;
  function fetchRemote() {
    if (fetched) return true;
    fetched = tryGit('fetch', '-q', REMOTE, BRANCH) !== null;
    return fetched;
  }
  /** The committed version of a post on GitHub's main branch (null if it doesn't exist). */
  const remoteFile = (slug) => {
    try {
      return gitRaw('show', `${remoteRef}:${pathFor(slug)}`);
    } catch {
      return null;
    }
  };
  const workingFile = (slug) => {
    const p = join(root, pathFor(slug));
    return existsSync(p) ? readFileSync(p, 'utf-8') : null;
  };

  function repoWebUrl() {
    const url = tryGit('remote', 'get-url', REMOTE) || '';
    const m = url.match(/github\.com[:/](.+?)(?:\.git)?$/);
    return m ? `https://github.com/${m[1]}` : null;
  }

  /** Make local main match GitHub so a commit can be pushed safely. */
  function ensureWritable() {
    const branch = git('branch', '--show-current');
    if (branch !== BRANCH) die(`Local mode only writes from the "${BRANCH}" branch, but this checkout is on "${branch || 'a detached HEAD'}".`);
    if (!fetchRemote()) die('Could not reach GitHub to sync first. Check the internet connection and try again.');
    const [ahead, behind] = git('rev-list', '--left-right', '--count', `HEAD...${remoteRef}`).split(/\s+/).map(Number);
    if (ahead > 0) {
      die(
        `Local ${BRANCH} has ${ahead} commit(s) that aren't on GitHub yet. Pushing a post would publish them too, ` +
          'so nothing was changed. Push or sort out those commits first.',
      );
    }
    if (behind > 0) {
      try {
        git('merge', '--ff-only', '-q', remoteRef);
      } catch (e) {
        die(`Couldn't update the local copy from GitHub (a local change conflicts). Nothing was changed. ${e.message}`);
      }
    }
  }

  function commitAndPush(slug, raw, message) {
    const rel = pathFor(slug);
    const abs = join(root, rel);
    if (raw === null) {
      if (existsSync(abs)) unlinkSync(abs);
    } else {
      writeFileSync(abs, raw, 'utf-8');
    }
    git('add', '-A', '--', rel);
    // `git commit -- <path>` commits only this file, even if other changes are staged.
    git('commit', '-q', '-m', message, '-m', 'Co-Authored-By: Claude <noreply@anthropic.com>', '--', rel);
    const sha = git('rev-parse', 'HEAD');
    try {
      git('push', '-q', REMOTE, `HEAD:${BRANCH}`);
    } catch (e) {
      die(
        `Committed locally (${sha.slice(0, 7)}) but the push to GitHub failed, so the site is unchanged. ` +
          `Fix the problem, then run "git push". Details: ${e.message}`,
      );
    }
    const web = repoWebUrl();
    return { commit: sha.slice(0, 7), commitUrl: web ? `${web}/commit/${sha}` : undefined, path: rel };
  }

  /* ───────── validation (mirrors src/lib/api/schemas.ts) ───────── */
  function validate(obj, allowed, { requireCore }) {
    const problems = [];
    for (const k of Object.keys(obj)) if (!allowed.has(k)) problems.push(`${k}: not an allowed field`);
    const str = (k, max) => {
      if (obj[k] === undefined) return;
      if (typeof obj[k] !== 'string' || !obj[k].trim()) problems.push(`${k}: must be non-empty text`);
      else if (obj[k].trim().length > max) problems.push(`${k}: max ${max} characters`);
    };
    if (requireCore) {
      for (const k of ['title', 'description', 'content']) if (obj[k] === undefined) problems.push(`${k}: required`);
    }
    str('title', 200);
    str('description', 320);
    if (obj.content !== undefined && (typeof obj.content !== 'string' || !obj.content.trim())) problems.push('content: must be non-empty Markdown');
    if (obj.slug !== undefined && (typeof obj.slug !== 'string' || !SLUG_RE.test(obj.slug) || obj.slug.length > 80))
      problems.push('slug: lowercase letters, numbers and dashes only (max 80)');
    if (obj.tags !== undefined) {
      if (!Array.isArray(obj.tags) || obj.tags.length > 12 || obj.tags.some((t) => typeof t !== 'string' || !t.trim() || t.trim().length > 40))
        problems.push('tags: up to 12 short text tags');
    }
    if (obj.featured !== undefined && typeof obj.featured !== 'boolean') problems.push('featured: true or false');
    if (obj.pubDate !== undefined && (typeof obj.pubDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(obj.pubDate) || Number.isNaN(Date.parse(obj.pubDate))))
      problems.push('pubDate: use YYYY-MM-DD');
    if (problems.length) die(`Invalid post: ${problems.join('; ')}`);
    if (obj.title) obj.title = obj.title.trim();
    if (obj.description) obj.description = obj.description.trim();
    if (obj.tags) obj.tags = obj.tags.map((t) => t.trim());
  }

  /* ───────── building posts (mirrors the API routes) ───────── */
  function buildNew(input, draft) {
    validate(input, CREATE_KEYS, { requireCore: true });
    const slug = input.slug ?? slugify(input.title);
    if (!slug) die('Could not make a URL slug from the title; add "slug" to the metadata.');
    const raw = serializePost(
      {
        title: input.title,
        description: input.description,
        pubDate: input.pubDate ?? today(),
        draft,
        featured: input.featured ?? false,
        tags: input.tags ?? [],
      },
      input.content,
    );
    return { slug, raw };
  }

  function buildUpdate(slug, changes) {
    const current = remoteFile(slug);
    if (current === null) die(`No post with slug "${slug}" on GitHub. Run "list" to see the slugs.`);
    const { meta, content } = parsePost(current);
    const wasDraft = meta.draft;
    const { content: newContent, ...metaChanges } = changes;
    const next = { ...meta, ...metaChanges };
    if (wasDraft && changes.draft === false && !changes.pubDate) next.pubDate = today();
    const editedText = changes.title || changes.description || newContent !== undefined;
    if (!wasDraft && !next.draft && editedText) next.updatedDate = today();
    const action = wasDraft && next.draft === false ? 'publish' : !wasDraft && next.draft ? 'unpublish' : 'update';
    return { raw: serializePost(next, newContent ?? content), next, action, wasDraft };
  }

  const liveUrl = (slug) => `${LIVE_SITE}/blog/${slug}`;
  const previewUrl = (slug) => `${PREVIEW_SITE}/blog/${slug}`;
  const noteFor = (draft, wasLive) =>
    draft && !wasLive
      ? 'Pushed to GitHub as a hidden draft. Netlify skips the rebuild for hidden drafts, so no credits are used.'
      : 'Pushed to GitHub. Netlify is rebuilding (15 credits); the change is live in about 1–2 minutes.';

  async function previewServerUp() {
    try {
      const res = await fetch(PREVIEW_SITE, { signal: AbortSignal.timeout(2000) });
      return res.ok;
    } catch {
      return false;
    }
  }
  const startHint = 'Start it with: source ~/.nvm/nvm.sh && nvm use 22 && npx astro dev --port 4322 --background';

  /* ───────── commands ───────── */
  try {
    await dispatch();
  } catch (e) {
    die(e.gitFailed ? `git failed: ${e.message}` : String(e.message || e));
  }

  async function dispatch() {
  switch (cmd) {
    case 'check': {
      const reachable = fetchRemote();
      const counts = reachable ? git('rev-list', '--left-right', '--count', `HEAD...${remoteRef}`).split(/\s+/).map(Number) : null;
      const posts = reachable ? listRemote() : [];
      out({
        ok: reachable,
        mode: 'local',
        why: reason,
        branch: tryGit('branch', '--show-current'),
        github: reachable ? 'reachable' : 'NOT reachable (check internet / GitHub login)',
        localVsGitHub: counts ? { aheadBy: counts[0], behindBy: counts[1] } : undefined,
        previewServer: (await previewServerUp()) ? `${PREVIEW_SITE} is running` : `not running. ${startHint}`,
        posts: posts.length,
      });
      if (!reachable) process.exit(1);
      break;
    }
    case 'list': {
      const online = fetchRemote();
      const posts = listRemote().map((slug) => {
        const raw = remoteFile(slug);
        try {
          const { meta } = parsePost(raw);
          const local = workingFile(slug);
          return {
            slug,
            title: meta.title,
            status: meta.draft ? 'draft' : 'published',
            pubDate: meta.pubDate,
            updatedDate: meta.updatedDate,
            featured: meta.featured,
            tags: meta.tags,
            url: liveUrl(slug),
            ...(local !== null && local !== raw ? { localPreview: 'has unsaved local changes' } : {}),
          };
        } catch {
          return { slug, error: 'Could not parse frontmatter' };
        }
      });
      const previewsOnly = localOnlySlugs().map((slug) => ({ slug, status: 'local preview only (not saved)', previewUrl: previewUrl(slug) }));
      posts.sort((x, y) => String(y.pubDate).localeCompare(String(x.pubDate)));
      out({ mode: 'local', ...(online ? {} : { warning: 'GitHub not reachable; showing the last synced copy.' }), count: posts.length, posts, ...(previewsOnly.length ? { previewsOnly } : {}) });
      break;
    }
    case 'get': {
      const slug = slugArg(a);
      fetchRemote();
      const raw = remoteFile(slug);
      if (raw === null) die(`No post with slug "${slug}" on GitHub.`);
      const { meta, content } = parsePost(raw);
      out({ mode: 'local', slug, url: liveUrl(slug), ...meta, content });
      break;
    }

    /* Preview commands: working tree only, never committed. No --confirm needed. */
    case 'preview': {
      const input = { ...readJsonFile(a), ...(readBody(b) !== undefined ? { content: readBody(b) } : {}) };
      if ('draft' in input) die('Leave "draft" out of the metadata.');
      fetchRemote();
      const { slug, raw } = buildNew(input, true);
      if (remoteFile(slug) !== null) die(`A post "${slug}" already exists. Use "preview-update ${slug} <changes.json> [body.md]" to preview edits to it.`);
      writeFileSync(join(root, pathFor(slug)), raw, 'utf-8');
      const up = await previewServerUp();
      out({
        ok: true,
        mode: 'local',
        slug,
        previewUrl: previewUrl(slug),
        previewServer: up ? 'running' : `not running. ${startHint}`,
        note: 'Local preview only: written to your computer, not saved to GitHub or the site. Use "discard" to remove it.',
      });
      break;
    }
    case 'preview-update': {
      const slug = slugArg(a);
      const changes = { ...readJsonFile(b), ...(readBody(c) !== undefined ? { content: readBody(c) } : {}) };
      if ('draft' in changes) die('Use publish/unpublish to change whether a post is live.');
      validate(changes, UPDATE_KEYS, { requireCore: false });
      fetchRemote();
      const { raw } = buildUpdate(slug, changes);
      writeFileSync(join(root, pathFor(slug)), raw, 'utf-8');
      out({
        ok: true,
        mode: 'local',
        slug,
        previewUrl: previewUrl(slug),
        previewServer: (await previewServerUp()) ? 'running' : `not running. ${startHint}`,
        diff: tryGit('diff', '--stat', '--', pathFor(slug)) || '(no changes from the saved version)',
        note: 'Local preview only. The live post is unchanged until you approve "update". Use "discard" to undo.',
      });
      break;
    }
    case 'discard': {
      const slug = slugArg(a);
      fetchRemote();
      const saved = remoteFile(slug);
      const abs = join(root, pathFor(slug));
      if (saved === null) {
        if (existsSync(abs)) unlinkSync(abs);
      } else {
        writeFileSync(abs, saved, 'utf-8');
      }
      out({ ok: true, mode: 'local', slug, note: saved === null ? 'Local preview removed.' : 'Local changes discarded; the file matches the saved version again.' });
      break;
    }

    /* Writes: --confirm was already required by blog.mjs. */
    case 'create': {
      const input = { ...readJsonFile(a), ...(readBody(b) !== undefined ? { content: readBody(b) } : {}) };
      if ('draft' in input) die('Leave "draft" out of the metadata. Add --publish to go live (only after the user approved publishing).');
      ensureWritable();
      const { slug, raw } = buildNew(input, !publishNow);
      if (remoteFile(slug) !== null) die(`A post with slug "${slug}" already exists. Use "update ${slug}" to edit it.`);
      const title = parsePost(raw).meta.title;
      const result = commitAndPush(slug, raw, `blog: ${publishNow ? 'publish' : 'draft'} "${title}"`);
      out({ ok: true, mode: 'local', slug, draft: !publishNow, url: liveUrl(slug), ...result, note: noteFor(!publishNow, false) });
      break;
    }
    case 'update':
    case 'publish':
    case 'unpublish': {
      const slug = slugArg(a);
      let changes;
      if (cmd === 'update') {
        changes = { ...readJsonFile(b), ...(readBody(c) !== undefined ? { content: readBody(c) } : {}) };
        if ('draft' in changes) die('Use `publish` or `unpublish` to change whether a post is live, not `update`.');
        if (Object.keys(changes).length === 0) die('Nothing to update.');
        validate(changes, UPDATE_KEYS, { requireCore: false });
      } else {
        changes = { draft: cmd === 'unpublish' };
      }
      ensureWritable();
      const { raw, next, action, wasDraft } = buildUpdate(slug, changes);
      if (raw === remoteFile(slug)) die(`Nothing changed: "${slug}" is already ${next.draft ? 'a draft' : 'published'} with this content.`);
      const result = commitAndPush(slug, raw, `blog: ${action} "${next.title}"`);
      out({ ok: true, mode: 'local', slug, action, draft: next.draft, changed: Object.keys(changes), url: liveUrl(slug), ...result, note: noteFor(next.draft, !wasDraft) });
      break;
    }
    case 'delete': {
      const slug = slugArg(a);
      ensureWritable();
      const saved = remoteFile(slug);
      if (saved === null) die(`No post with slug "${slug}" on GitHub.`);
      const { meta } = parsePost(saved);
      const result = commitAndPush(slug, null, `blog: delete "${meta.title}"`);
      out({ ok: true, mode: 'local', slug, action: 'delete', title: meta.title, ...result, note: noteFor(meta.draft, !meta.draft) });
      break;
    }
    default:
      die(`Unknown command "${cmd}". Run with "help" for usage.`);
  }
  }

  function listRemote() {
    const names = tryGit('ls-tree', '--name-only', `${remoteRef}`, `${POSTS_DIR}/`) ?? '';
    return names
      .split('\n')
      .map((p) => p.split('/').pop())
      .filter((n) => n && n.endsWith('.md') && !n.startsWith('_'))
      .map((n) => n.replace(/\.md$/, ''));
  }

  /** Posts that exist only as local previews (untracked files). */
  function localOnlySlugs() {
    const untracked = tryGit('ls-files', '--others', '--exclude-standard', '--', `${POSTS_DIR}/`) ?? '';
    return untracked
      .split('\n')
      .map((p) => p.split('/').pop())
      .filter((n) => n && n.endsWith('.md') && !n.startsWith('_'))
      .map((n) => n.replace(/\.md$/, ''));
  }
}
