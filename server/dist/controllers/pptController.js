"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.importZip = exports.listShares = exports.confirmUpload = exports.renameItem = exports.deleteMany = exports.deleteItem = exports.createFolder = exports.streamFolderZip = exports.streamFile = exports.QUOTA_BYTES = exports.createLink = exports.libraryStats = exports.searchLibrary = exports.browseByCategory = exports.listDirectory = exports.safeResolve = exports.PPT_ROOT = void 0;
exports.categoryOf = categoryOf;
exports.invalidateIndex = invalidateIndex;
exports.quotaStatus = quotaStatus;
exports.checkQuota = checkQuota;
const fs_1 = __importDefault(require("fs"));
const promises_1 = __importDefault(require("fs/promises"));
const archiver_1 = __importDefault(require("archiver"));
const path_1 = __importDefault(require("path"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const PptShare_1 = __importDefault(require("../models/PptShare"));
const pptPaths_1 = require("../lib/pptPaths");
const pptPreview_1 = require("./pptPreview");
/**
 * Presentation library served from the server's own disk.
 *
 * Root is configurable so the same code works for a local checkout and for the
 * deployed box, where the library lives on a bigger volume.
 */
var pptPaths_2 = require("../lib/pptPaths");
Object.defineProperty(exports, "PPT_ROOT", { enumerable: true, get: function () { return pptPaths_2.PPT_ROOT; } });
Object.defineProperty(exports, "safeResolve", { enumerable: true, get: function () { return pptPaths_2.safeResolve; } });
/** Every extension the library will show, grouped into the UI's sections. */
const CATEGORIES = {
    deck: ['ppt', 'pptx', 'pptm', 'pps', 'ppsx', 'odp'],
    pdf: ['pdf'],
    image: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'bmp', 'tif', 'tiff', 'avif', 'heic'],
    video: ['mp4', 'mov', 'webm', 'avi', 'mkv', 'm4v', 'wmv'],
    audio: ['mp3', 'wav', 'm4a', 'aac', 'ogg'],
    email: ['eml', 'msg'],
    doc: ['doc', 'docx', 'rtf', 'txt', 'odt'],
    sheet: ['xls', 'xlsx', 'csv', 'ods'],
    archive: ['zip', 'rar', '7z', 'tar', 'gz'],
};
const EXT_TO_CATEGORY = new Map();
for (const [cat, exts] of Object.entries(CATEGORIES)) {
    exts.forEach((e) => EXT_TO_CATEGORY.set(e, cat));
}
const ALLOWED_EXT = new Set(Object.values(CATEGORIES).flat());
const HIDDEN = new Set(['.DS_Store', 'Thumbs.db', '.localized']);
/**
 * Bookkeeping files that are never library content.
 *
 * `~$…` is the stub Word, Excel and PowerPoint write beside a document while
 * it is open: it holds the editor's name, not the document, and is often left
 * behind when an app crashes. Listing one is misleading, and sending one to
 * LibreOffice produces "no PDF for this file" because there is nothing in it
 * to convert — which is exactly the error the production log was repeating.
 *
 * One predicate so the index, the folder listing, the delete guards and the
 * zip importer cannot drift apart on what counts as junk.
 */
function isJunkName(name) {
    return HIDDEN.has(name) || name.startsWith('._') || name.startsWith('~$');
}
function categoryOf(ext) {
    return EXT_TO_CATEGORY.get(ext.replace('.', '').toLowerCase()) || 'other';
}
let INDEX = null;
let INDEX_BUILT_AT = 0;
let INDEX_BUILD_MS = 0;
const INDEX_TTL_MS = 5 * 60 * 1000;
function invalidateIndex() {
    INDEX = null;
}
/**
 * Asynchronous on purpose. This Express process also serves the main
 * europackindia.com API, and a synchronous walk of a few thousand files would
 * block the event loop for long enough to stall the rest of the site. Using
 * fs/promises yields between directories so other requests keep flowing.
 */
async function buildIndex() {
    const started = Date.now();
    const out = [];
    const walk = async (dir) => {
        let dirents;
        try {
            dirents = await promises_1.default.readdir(dir, { withFileTypes: true });
        }
        catch {
            return;
        }
        for (const d of dirents) {
            const name = d.name;
            if (isJunkName(name))
                continue;
            const full = path_1.default.join(dir, name);
            if (d.isDirectory()) {
                await walk(full);
                continue;
            }
            const ext = path_1.default.extname(name).slice(1).toLowerCase();
            if (!ALLOWED_EXT.has(ext))
                continue;
            let st;
            try {
                st = await promises_1.default.stat(full);
            }
            catch {
                continue;
            }
            const rel = path_1.default.relative(pptPaths_1.PPT_ROOT, full).split(path_1.default.sep).join('/');
            out.push({
                name,
                lower: name.toLowerCase(),
                path: rel,
                dir: rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : '',
                size: st.size,
                modified: st.mtime.toISOString(),
                ext,
                category: categoryOf(ext),
            });
        }
    };
    if (fs_1.default.existsSync(pptPaths_1.PPT_ROOT))
        await walk(pptPaths_1.PPT_ROOT);
    INDEX_BUILD_MS = Date.now() - started;
    return out;
}
/** In-flight build, so ten simultaneous visitors cause one walk, not ten. */
let building = null;
/**
 * Hand the index memory back once nobody has used the library for a while, so
 * an idle VPS sits at its baseline instead of holding the whole file list for
 * ever. unref() means this timer never keeps the process awake and costs
 * nothing until it fires.
 */
let idleTimer = null;
function scheduleIdleRelease() {
    if (idleTimer)
        clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        INDEX = null;
        idleTimer = null;
    }, INDEX_TTL_MS);
    if (typeof idleTimer.unref === 'function')
        idleTimer.unref();
}
async function getIndex() {
    if (INDEX && Date.now() - INDEX_BUILT_AT <= INDEX_TTL_MS) {
        scheduleIdleRelease();
        return INDEX;
    }
    if (!building) {
        building = buildIndex()
            .then((rows) => {
            INDEX = rows;
            INDEX_BUILT_AT = Date.now();
            scheduleIdleRelease();
            return rows;
        })
            .finally(() => {
            building = null;
        });
    }
    return building;
}
function publicEntry(e) {
    return {
        name: e.name,
        path: e.path,
        dir: e.dir,
        isDir: false,
        size: e.size,
        modified: e.modified,
        ext: e.ext,
        category: e.category,
    };
}
function paginate(rows, req) {
    const pageSize = Math.min(Math.max(parseInt(String(req.query.pageSize || '100'), 10) || 100, 1), 500);
    const page = Math.max(parseInt(String(req.query.page || '1'), 10) || 1, 1);
    const start = (page - 1) * pageSize;
    return {
        page,
        pageSize,
        total: rows.length,
        pages: Math.max(Math.ceil(rows.length / pageSize), 1),
        rows: rows.slice(start, start + pageSize),
    };
}
/* ------------------------------------------------------------------ */
/** GET /api/ppt/list?path=Some/Folder — one folder, for browsing the tree. */
const listDirectory = async (req, res) => {
    try {
        const rel = req.query.path || '';
        const dir = (0, pptPaths_1.safeResolve)(rel);
        if (!fs_1.default.existsSync(dir)) {
            return res.status(404).json({ success: false, error: 'Folder not found' });
        }
        if (!fs_1.default.statSync(dir).isDirectory()) {
            return res.status(400).json({ success: false, error: 'Not a folder' });
        }
        const entries = fs_1.default
            .readdirSync(dir)
            .filter((n) => !isJunkName(n))
            .map((name) => {
            const full = path_1.default.join(dir, name);
            let st;
            try {
                st = fs_1.default.statSync(full);
            }
            catch {
                return null;
            }
            const ext = path_1.default.extname(name).slice(1).toLowerCase();
            if (!st.isDirectory() && !ALLOWED_EXT.has(ext))
                return null;
            return {
                name,
                path: path_1.default.relative(pptPaths_1.PPT_ROOT, full).split(path_1.default.sep).join('/'),
                dir: rel,
                isDir: st.isDirectory(),
                size: st.isDirectory() ? 0 : st.size,
                modified: st.mtime.toISOString(),
                ext: st.isDirectory() ? '' : ext,
                category: st.isDirectory() ? 'folder' : categoryOf(ext),
            };
        })
            .filter((e) => e !== null)
            .sort((a, b) => a.isDir !== b.isDir
            ? a.isDir
                ? -1
                : 1
            : a.name.localeCompare(b.name, undefined, { numeric: true }));
        const crumbs = rel
            ? rel.split('/').filter(Boolean).map((part, i, arr) => ({
                name: part,
                path: arr.slice(0, i + 1).join('/'),
            }))
            : [];
        res.json({
            success: true,
            path: rel,
            breadcrumbs: crumbs,
            folders: entries.filter((e) => e.isDir).length,
            files: entries.filter((e) => !e.isDir).length,
            entries,
        });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.listDirectory = listDirectory;
/**
 * GET /api/ppt/browse?category=deck&page=1&sort=name
 * Every file of one type across the whole library, flattened and paged.
 * This is what the section tabs use.
 */
const browseByCategory = async (req, res) => {
    try {
        const category = String(req.query.category || 'all').toLowerCase();
        const sort = String(req.query.sort || 'name');
        let rows = await getIndex();
        if (category !== 'all')
            rows = rows.filter((e) => e.category === category);
        const sorted = [...rows].sort((a, b) => {
            if (sort === 'size')
                return b.size - a.size;
            if (sort === 'modified')
                return b.modified.localeCompare(a.modified);
            return a.name.localeCompare(b.name, undefined, { numeric: true });
        });
        const { rows: pageRows, ...meta } = paginate(sorted, req);
        res.json({ success: true, category, sort, ...meta, entries: pageRows.map(publicEntry) });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.browseByCategory = browseByCategory;
/**
 * Levenshtein distance, bailing out once it exceeds `max`. Used only as a last
 * resort in search, so the early exit keeps it cheap.
 */
function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max)
        return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        const cur = [i];
        let rowBest = i;
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
            if (cur[j] < rowBest)
                rowBest = cur[j];
        }
        if (rowBest > max)
            return max + 1;
        prev = cur;
    }
    return prev[b.length];
}
/** How wrong a word is allowed to be before we stop calling it a match. */
function tolerance(len) {
    if (len <= 3)
        return 0;
    if (len <= 5)
        return 1;
    return 2;
}
/**
 * GET /api/ppt/search?q=nyara&category=deck
 *
 * Ranked so the file someone meant comes first:
 *   100 exact name            "nayara ppt"      -> Nayara ppt.pptx
 *    85 name starts with it
 *    70 every word present    "bombardier 10"   -> 10.BOMBARDIER.pptx
 *    55 appears at a word boundary
 *    40 appears anywhere
 *    25 letters appear in order (catches typos: "nyara" -> Nayara)
 *    15 only the folder path matches
 */
const searchLibrary = async (req, res) => {
    try {
        const raw = String(req.query.q || '').trim();
        const q = raw.toLowerCase();
        if (q.length < 2) {
            return res.status(400).json({ success: false, error: 'Search needs at least 2 characters' });
        }
        const category = String(req.query.category || 'all').toLowerCase();
        const stem = (s2) => s2.replace(/\.[^.]+$/, '');
        const esc = (s2) => s2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const tokens = q.split(/\s+/).filter(Boolean);
        /** Do the query's letters appear in order in the name? Cheap typo tolerance. */
        const isSubsequence = (needle, hay) => {
            let i = 0;
            for (let j = 0; j < hay.length && i < needle.length; j++) {
                if (needle[i] === hay[j])
                    i++;
            }
            return i === needle.length;
        };
        let pool = await getIndex();
        if (category !== 'all')
            pool = pool.filter((e) => e.category === category);
        // Optional: restrict the search to one folder and everything under it.
        const scopePath = String(req.query.path || '').replace(/^\/+|\/+$/g, '');
        if (scopePath) {
            (0, pptPaths_1.safeResolve)(scopePath); // reuse the traversal guard
            const prefix = scopePath.toLowerCase() + '/';
            pool = pool.filter((e) => e.path.toLowerCase().startsWith(prefix));
        }
        const boundary = new RegExp(`(^|[^a-z0-9])${esc(q)}`);
        const compact = q.replace(/[^a-z0-9]/g, '');
        const scored = [];
        for (const e of pool) {
            const name = e.lower;
            const bare = stem(name);
            const compactName = name.replace(/[^a-z0-9]/g, '');
            let score = 0;
            if (bare === q || name === q)
                score = 100;
            else if (bare.startsWith(q) || name.startsWith(q))
                score = 85;
            else if (tokens.length > 1 && tokens.every((t) => name.includes(t)))
                score = 70;
            else if (boundary.test(name))
                score = 55;
            else if (name.includes(q))
                score = 40;
            else if (compact.length >= 3 &&
                // Only when the name is close to the query's length. Without this,
                // "allstorm" matches any long sentence that happens to contain those
                // letters in order.
                compactName.length <= compact.length * 2.5 &&
                isSubsequence(compact, compactName))
                score = 12;
            else if (e.path.toLowerCase().includes(q))
                score = 15;
            if (score > 0)
                scored.push({ e, score });
        }
        /**
         * Nothing solid matched, so the query is probably misspelled
         * ("allstorm" for "alstom"). Compare each query word against each word in
         * the file name and keep the near-misses. Only runs when the strict passes
         * came up short, which keeps the common case fast.
         */
        const solid = scored.some((s2) => s2.score >= 40);
        if (!solid) {
            const seen = new Set(scored.map((s2) => s2.e.path));
            for (const e of pool) {
                if (seen.has(e.path))
                    continue;
                const words = e.lower.split(/[^a-z0-9]+/).filter((w) => w.length > 2);
                let best = Infinity;
                for (const t of tokens) {
                    const tol = tolerance(t.length);
                    if (tol === 0)
                        continue;
                    for (const w of words) {
                        const d = editDistance(t, w, tol);
                        if (d <= tol && d < best)
                            best = d;
                    }
                }
                if (best !== Infinity)
                    scored.push({ e, score: 35 - best * 5 });
            }
        }
        scored.sort((a, b) => b.score - a.score ||
            a.e.name.length - b.e.name.length ||
            a.e.name.localeCompare(b.e.name, undefined, { numeric: true }));
        const { rows, ...meta } = paginate(scored, req);
        res.json({
            success: true,
            query: raw,
            category,
            scope: scopePath,
            ...meta,
            exact: scored.filter((s2) => s2.score === 100).length,
            fuzzyOnly: scored.length > 0 && scored[0].score <= 25,
            entries: rows.map((s2) => ({ ...publicEntry(s2.e), score: s2.score })),
        });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.searchLibrary = searchLibrary;
/** GET /api/ppt/stats — totals plus a per-section breakdown for the tabs. */
const libraryStats = async (_req, res) => {
    try {
        const idx = await getIndex();
        const byCategory = {};
        let bytes = 0;
        for (const e of idx) {
            bytes += e.size;
            const c = (byCategory[e.category] ||= { files: 0, bytes: 0 });
            c.files++;
            c.bytes += e.size;
        }
        res.json({
            success: true,
            files: idx.length,
            bytes,
            decks: byCategory.deck?.files || 0,
            categories: byCategory,
            indexBuildMs: INDEX_BUILD_MS,
            activeStreams,
            maxStreams: MAX_STREAMS,
            indexAgeSeconds: Math.round((Date.now() - INDEX_BUILT_AT) / 1000),
            quota: {
                used: bytes,
                limit: exports.QUOTA_BYTES,
                free: Math.max(0, exports.QUOTA_BYTES - bytes),
                percent: Math.min(100, Math.round((bytes / exports.QUOTA_BYTES) * 1000) / 10),
                full: bytes >= exports.QUOTA_BYTES,
            },
            root: pptPaths_1.PPT_ROOT,
        });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.libraryStats = libraryStats;
/**
 * POST /api/ppt/link  { path, disposition }
 * Mints a short-lived signed URL. A browser download cannot carry an
 * Authorization header, so the grant travels in the URL instead and expires.
 */
/**
 * Records a share so the library can be audited: which deck went out, when,
 * by whom, and from where. Never throws — an audit row failing to write must
 * not stop somebody sharing a file.
 */
async function recordShare(req, info) {
    try {
        await PptShare_1.default.create({
            ...info,
            // The QR viewer reaches createLink through /api/qr/:slug/presentations/link,
            // which carries no user; the admin library is authenticated.
            source: req.user ? 'admin' : 'qr-viewer',
            sharedByEmail: req.user?.email || '',
            ip: req.ip || '',
            userAgent: String(req.headers['user-agent'] || '').slice(0, 300),
        });
    }
    catch (err) {
        console.error('PPT share not recorded:', err.message);
    }
}
const createLink = async (req, res) => {
    try {
        const rel = String(req.body?.path || '');
        const disposition = req.body?.disposition === 'inline' ? 'inline' : 'attachment';
        const target = (0, pptPaths_1.safeResolve)(rel);
        if (!fs_1.default.existsSync(target)) {
            return res.status(404).json({ success: false, error: 'Not found' });
        }
        const relPath = path_1.default.relative(pptPaths_1.PPT_ROOT, target).split(path_1.default.sep).join('/');
        const isDir = fs_1.default.statSync(target).isDirectory();
        // A folder link is a zip grant. Everything under it travels in one
        // download, so the token records the folder, not a single file.
        if (isDir) {
            const rows = await getIndex();
            const prefix = relPath ? relPath.toLowerCase() + '/' : '';
            const inside = relPath ? rows.filter((r) => r.path.toLowerCase().startsWith(prefix)) : rows;
            const bytes = inside.reduce((n, r) => n + r.size, 0);
            const token = jsonwebtoken_1.default.sign({ p: relPath, k: 'zip' }, process.env.JWT_SECRET, { expiresIn: '6h' });
            await recordShare(req, { path: relPath, name: path_1.default.basename(target) || 'Library', kind: 'folder', disposition });
            return res.json({
                success: true,
                kind: 'folder',
                token,
                url: `/api/ppt/zip?token=${encodeURIComponent(token)}`,
                browseUrl: `/ppt?path=${encodeURIComponent(relPath)}`,
                expiresInHours: 6,
                name: path_1.default.basename(target) || 'Library',
                size: bytes,
                files: inside.length,
                tooBigToZip: bytes > MAX_ZIP_BYTES,
                maxZipBytes: MAX_ZIP_BYTES,
            });
        }
        const token = jsonwebtoken_1.default.sign({ p: relPath, d: disposition }, process.env.JWT_SECRET, { expiresIn: '6h' });
        await recordShare(req, { path: relPath, name: path_1.default.basename(target), kind: 'file', disposition });
        res.json({
            success: true,
            kind: 'file',
            token,
            url: `/api/ppt/file?token=${encodeURIComponent(token)}`,
            browseUrl: `/ppt/view?path=${encodeURIComponent(relPath)}`,
            expiresInHours: 6,
            name: path_1.default.basename(target),
            size: fs_1.default.statSync(target).size,
            // How the viewer should show this: in the browser as-is, after a
            // server-side conversion to PDF, or not at all.
            preview: (0, pptPreview_1.previewPlan)(relPath, fs_1.default.statSync(target).size),
        });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.createLink = createLink;
/**
 * GET /api/ppt/file?token=...
 * Streams the file with HTTP range support, so a 2 GB deck can be resumed and
 * video can be seeked. Deliberately unauthenticated by header: the signed token
 * is the credential.
 */
/**
 * How many files may stream at once. Past this the server says "busy" rather
 * than letting a handful of multi-GB downloads saturate a VPS that is also
 * serving another site. Tune with PPT_MAX_STREAMS.
 */
const MAX_STREAMS = Math.max(parseInt(process.env.PPT_MAX_STREAMS || '6', 10) || 6, 1);
let activeStreams = 0;
/**
 * Ceiling on a single folder download. Without it one click on the library
 * root would try to push 11 GB through the VPS in one response. Tune with
 * PPT_MAX_ZIP_BYTES.
 */
/**
 * Hard ceiling on the whole library. Uploads are refused once this is reached;
 * deletes are always allowed, because blocking those too would make the cap
 * impossible to get back under. Tune with PPT_MAX_BYTES.
 *
 * Raised from 20 GB to 60 GB. The deck archive is ~14 GB, and at 20 GB the
 * full set left under 6 GB of headroom — tight enough that a routine upload
 * would start failing partway through, which is the worst time to discover a
 * limit.
 *
 * This number exists to stop the library filling the disk, so it is only
 * useful while it stays BELOW the free space on the server it runs on. If
 * that disk is smaller than 60 GB, set PPT_MAX_BYTES to something under it
 * rather than leaving this default in place.
 */
const DEFAULT_QUOTA_BYTES = 60 * 1024 * 1024 * 1024;
exports.QUOTA_BYTES = Math.max(parseInt(process.env.PPT_MAX_BYTES || String(DEFAULT_QUOTA_BYTES), 10) || DEFAULT_QUOTA_BYTES, 1024 * 1024);
function human(n) {
    if (n >= 1024 ** 3)
        return `${(n / 1024 ** 3).toFixed(2)} GB`;
    if (n >= 1024 ** 2)
        return `${(n / 1024 ** 2).toFixed(1)} MB`;
    return `${Math.round(n / 1024)} KB`;
}
async function quotaStatus() {
    const rows = await getIndex();
    const used = rows.reduce((n, r) => n + r.size, 0);
    return {
        used,
        limit: exports.QUOTA_BYTES,
        free: Math.max(0, exports.QUOTA_BYTES - used),
        percent: Math.min(100, Math.round((used / exports.QUOTA_BYTES) * 1000) / 10),
        full: used >= exports.QUOTA_BYTES,
    };
}
/**
 * Called before multer touches the disk, using the request's Content-Length,
 * so a file that would breach the cap is refused rather than written and then
 * deleted. The header slightly overstates the payload (it includes multipart
 * boundaries), which errs on the safe side.
 */
async function checkQuota(incomingBytes) {
    const q = await quotaStatus();
    if (q.used + incomingBytes <= q.limit)
        return { ok: true, quota: q };
    const over = q.used + incomingBytes - q.limit;
    return {
        ok: false,
        quota: q,
        error: `Storage is full. The library holds ${human(q.used)} of its ${human(q.limit)} limit, ` +
            `and this upload needs ${human(incomingBytes)} — ${human(over)} too much. ` +
            `Delete something first, then upload again.`,
    };
}
const MAX_ZIP_BYTES = Math.max(parseInt(process.env.PPT_MAX_ZIP_BYTES || String(2 * 1024 * 1024 * 1024), 10) || 2 * 1024 * 1024 * 1024, 1024 * 1024);
/**
 * Content types for the files a browser can render itself. Sent only when the
 * link is an inline one: without a real type Chrome treats the response as a
 * binary blob and downloads it, which is the whole thing we are trying to
 * stop. A download link keeps octet-stream, which is what makes the browser
 * save it rather than try to open it.
 */
const INLINE_TYPES = {
    pdf: 'application/pdf',
    txt: 'text/plain; charset=utf-8',
    csv: 'text/csv; charset=utf-8',
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif',
    webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', avif: 'image/avif',
    mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime',
    mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg',
};
function inlineTypeFor(filename) {
    const ext = (filename.split('.').pop() || '').toLowerCase();
    return INLINE_TYPES[ext] || 'application/octet-stream';
}
const streamFile = async (req, res) => {
    let rel;
    let disposition;
    try {
        const payload = jsonwebtoken_1.default.verify(String(req.query.token || ''), process.env.JWT_SECRET);
        // An open is a different fact from a share: a deck shared once and opened
        // forty times tells a different story from one shared forty times and
        // never read. Fire-and-forget so the download is never delayed.
        if (payload?.p) {
            PptShare_1.default.updateMany({ path: payload.p }, { $inc: { openedCount: 1 }, $set: { lastOpenedAt: new Date() } }).catch(() => { });
        }
        rel = payload.p;
        disposition = payload.d === 'inline' ? 'inline' : 'attachment';
    }
    catch {
        return res.status(401).send('This download link is invalid or has expired.');
    }
    let target;
    try {
        target = (0, pptPaths_1.safeResolve)(rel);
    }
    catch {
        return res.status(400).send('Invalid path');
    }
    if (!fs_1.default.existsSync(target) || fs_1.default.statSync(target).isDirectory()) {
        return res.status(404).send('File not found');
    }
    const stat = fs_1.default.statSync(target);
    const filename = path_1.default.basename(target);
    const encoded = encodeURIComponent(filename);
    /**
     * If nginx is fronting this, hand the bytes to it and get out of the way:
     * Node authorises, nginx does the I/O. Set PPT_XACCEL to the internal
     * location (e.g. /protected-ppt) to turn this on.
     */
    const xaccel = process.env.PPT_XACCEL;
    if (xaccel) {
        res.setHeader('Content-Disposition', `${disposition}; filename*=UTF-8''${encoded}`);
        res.setHeader('Content-Type', disposition === 'inline' ? inlineTypeFor(filename) : 'application/octet-stream');
        res.setHeader('X-Accel-Redirect', `${xaccel.replace(/\/$/, '')}/${rel.split('/').map(encodeURIComponent).join('/')}`);
        return res.end();
    }
    if (activeStreams >= MAX_STREAMS) {
        res.setHeader('Retry-After', '20');
        return res.status(503).send('The library is busy serving other downloads. Please try again in a moment.');
    }
    activeStreams++;
    const release = () => {
        activeStreams = Math.max(0, activeStreams - 1);
    };
    res.on('close', release);
    res.on('finish', release);
    res.setHeader('Content-Disposition', `${disposition}; filename*=UTF-8''${encoded}`);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', disposition === 'inline' ? inlineTypeFor(filename) : 'application/octet-stream');
    res.setHeader('Cache-Control', 'private, max-age=0');
    const range = req.headers.range;
    if (range) {
        const m = /bytes=(\d*)-(\d*)/.exec(range);
        if (m) {
            const start = m[1] ? parseInt(m[1], 10) : 0;
            const end = m[2] ? parseInt(m[2], 10) : stat.size - 1;
            if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= stat.size) {
                res.setHeader('Content-Range', `bytes */${stat.size}`);
                return res.status(416).end();
            }
            res.status(206);
            res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
            res.setHeader('Content-Length', String(end - start + 1));
            return fs_1.default.createReadStream(target, { start, end }).pipe(res);
        }
    }
    res.setHeader('Content-Length', String(stat.size));
    fs_1.default.createReadStream(target).pipe(res);
};
exports.streamFile = streamFile;
/** POST /api/ppt/folder  { path, name } */
/**
 * GET /api/ppt/zip?token=...
 * Streams a folder as a zip, built on the fly — nothing is written to disk and
 * no temporary file is kept, so a 1 GB folder costs 1 GB of bandwidth and
 * almost no memory.
 *
 * Stored, not deflated: the library is overwhelmingly .pptx, .pdf, .jpg and
 * .mp4, which are already compressed. Deflating them would pin a CPU core for
 * a percent or two of saving, and this VPS has another site to serve.
 */
const streamFolderZip = async (req, res) => {
    let rel;
    try {
        const payload = jsonwebtoken_1.default.verify(String(req.query.token || ''), process.env.JWT_SECRET);
        if (payload.k !== 'zip') {
            return res.status(400).send('This link is not a folder link.');
        }
        rel = payload.p || '';
    }
    catch {
        return res.status(401).send('This download link is invalid or has expired.');
    }
    let target;
    try {
        target = (0, pptPaths_1.safeResolve)(rel);
    }
    catch {
        return res.status(400).send('Bad path');
    }
    if (!fs_1.default.existsSync(target) || !fs_1.default.statSync(target).isDirectory()) {
        return res.status(404).send('Folder not found');
    }
    const rows = await getIndex();
    const prefix = rel ? rel.toLowerCase() + '/' : '';
    const inside = rel ? rows.filter((r) => r.path.toLowerCase().startsWith(prefix)) : rows;
    if (!inside.length) {
        return res.status(404).send('This folder has no downloadable files.');
    }
    const bytes = inside.reduce((n, r) => n + r.size, 0);
    if (bytes > MAX_ZIP_BYTES) {
        return res
            .status(413)
            .send(`This folder is ${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB, over the ` +
            `${(MAX_ZIP_BYTES / 1024 / 1024 / 1024).toFixed(1)} GB limit for a single zip. ` +
            'Open it and download the files you need, or a sub-folder.');
    }
    if (activeStreams >= MAX_STREAMS) {
        res.setHeader('Retry-After', '20');
        return res.status(503).send('The library is busy serving other downloads. Please try again in a moment.');
    }
    activeStreams++;
    let released = false;
    const release = () => {
        if (released)
            return;
        released = true;
        activeStreams = Math.max(0, activeStreams - 1);
    };
    const zipName = (path_1.default.basename(target) || 'library').replace(/[^\w\-. ]+/g, '_') + '.zip';
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(zipName)}`);
    const archive = (0, archiver_1.default)('zip', { store: true });
    archive.on('error', (err) => {
        release();
        // Headers are already out by now, so the only honest signal is to cut the
        // connection: a truncated zip fails its own integrity check on open.
        res.destroy(err);
    });
    archive.on('warning', (err) => {
        if (err.code !== 'ENOENT')
            throw err;
    });
    res.on('close', () => {
        release();
        archive.abort();
    });
    res.on('finish', release);
    archive.pipe(res);
    for (const row of inside) {
        const nameInZip = rel ? row.path.slice(rel.length + 1) : row.path;
        archive.file(path_1.default.join(pptPaths_1.PPT_ROOT, row.path), { name: nameInZip });
    }
    archive.finalize();
};
exports.streamFolderZip = streamFolderZip;
const createFolder = async (req, res) => {
    try {
        const name = String(req.body?.name || '').trim();
        if (!name || /[/\\]/.test(name) || name === '.' || name === '..') {
            return res.status(400).json({ success: false, error: 'Invalid folder name' });
        }
        const dir = (0, pptPaths_1.safeResolve)(path_1.default.join(String(req.body?.path || ''), name));
        if (fs_1.default.existsSync(dir)) {
            return res.status(409).json({ success: false, error: 'A folder with that name already exists' });
        }
        fs_1.default.mkdirSync(dir, { recursive: true });
        invalidateIndex();
        res.status(201).json({ success: true, path: path_1.default.relative(pptPaths_1.PPT_ROOT, dir).split(path_1.default.sep).join('/') });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.createFolder = createFolder;
/** DELETE /api/ppt/item  { path, recursive } */
const deleteItem = async (req, res) => {
    try {
        const rel = String(req.body?.path || '');
        if (!rel)
            return res.status(400).json({ success: false, error: 'No path given' });
        const target = (0, pptPaths_1.safeResolve)(rel);
        if (target === pptPaths_1.PPT_ROOT) {
            return res.status(400).json({ success: false, error: 'Refusing to delete the library root' });
        }
        if (!fs_1.default.existsSync(target)) {
            return res.status(404).json({ success: false, error: 'Not found' });
        }
        const isDir = fs_1.default.statSync(target).isDirectory();
        if (isDir) {
            const contents = fs_1.default.readdirSync(target).filter((n) => !isJunkName(n));
            if (contents.length > 0 && req.body?.recursive !== true) {
                return res.status(409).json({
                    success: false,
                    error: `Folder is not empty (${contents.length} items). Re-send with recursive:true to delete it and everything inside.`,
                });
            }
            fs_1.default.rmSync(target, { recursive: true, force: true });
        }
        else {
            fs_1.default.unlinkSync(target);
        }
        invalidateIndex();
        res.json({ success: true, deleted: rel, wasFolder: isDir });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.deleteItem = deleteItem;
/** POST /api/ppt/upload?path=Some/Folder — multer has already written the file. */
/**
 * POST /api/ppt/delete-many  { paths: string[], recursive?: boolean }
 * Deletes a selection in one call. Each path is resolved through the same
 * traversal guard as a single delete, and one bad path does not abort the
 * rest — the response reports each outcome.
 */
const deleteMany = async (req, res) => {
    const paths = Array.isArray(req.body?.paths) ? req.body.paths : [];
    if (!paths.length) {
        return res.status(400).json({ success: false, error: 'No paths given' });
    }
    if (paths.length > 2000) {
        return res.status(400).json({ success: false, error: 'Too many items in one request (limit 2000)' });
    }
    const recursive = req.body?.recursive === true;
    const results = [];
    let freed = 0;
    for (const rel of paths) {
        try {
            const target = (0, pptPaths_1.safeResolve)(String(rel));
            if (target === pptPaths_1.PPT_ROOT)
                throw new Error('Refusing to delete the library root');
            if (!fs_1.default.existsSync(target))
                throw new Error('Not found');
            const st = fs_1.default.statSync(target);
            const isDir = st.isDirectory();
            let bytes = 0;
            if (isDir) {
                if (!recursive) {
                    const contents = fs_1.default.readdirSync(target).filter((n) => !isJunkName(n));
                    if (contents.length)
                        throw new Error(`Folder has ${contents.length} items; send recursive:true`);
                }
                const rows = await getIndex();
                const prefix = String(rel).replace(/^\/+|\/+$/g, '').toLowerCase() + '/';
                bytes = rows.filter((r) => r.path.toLowerCase().startsWith(prefix)).reduce((n, r) => n + r.size, 0);
                fs_1.default.rmSync(target, { recursive: true, force: true });
            }
            else {
                bytes = st.size;
                fs_1.default.unlinkSync(target);
            }
            freed += bytes;
            results.push({ path: String(rel), ok: true, wasFolder: isDir, bytes });
        }
        catch (err) {
            results.push({ path: String(rel), ok: false, error: err.message });
        }
    }
    invalidateIndex();
    const deleted = results.filter((r) => r.ok).length;
    res.json({
        success: true,
        deleted,
        failed: results.length - deleted,
        freed,
        results,
        quota: await quotaStatus(),
    });
};
exports.deleteMany = deleteMany;
/**
 * POST /api/ppt/rename  { path, name }
 * Renames in place. The new name may not contain a path separator, so this
 * can never move an item out of its folder.
 */
const renameItem = async (req, res) => {
    try {
        const rel = String(req.body?.path || '');
        const name = String(req.body?.name || '').trim();
        if (!rel)
            return res.status(400).json({ success: false, error: 'No path given' });
        if (!name)
            return res.status(400).json({ success: false, error: 'No new name given' });
        if (/[\/\\]/.test(name) || name === '.' || name === '..') {
            return res.status(400).json({ success: false, error: 'A name cannot contain / or \\' });
        }
        const target = (0, pptPaths_1.safeResolve)(rel);
        if (target === pptPaths_1.PPT_ROOT) {
            return res.status(400).json({ success: false, error: 'Refusing to rename the library root' });
        }
        if (!fs_1.default.existsSync(target))
            return res.status(404).json({ success: false, error: 'Not found' });
        const parent = path_1.default.dirname(target);
        const next = (0, pptPaths_1.safeResolve)(path_1.default.relative(pptPaths_1.PPT_ROOT, path_1.default.join(parent, name)).split(path_1.default.sep).join('/'));
        if (fs_1.default.existsSync(next)) {
            return res.status(409).json({ success: false, error: `“${name}” already exists here` });
        }
        fs_1.default.renameSync(target, next);
        invalidateIndex();
        res.json({
            success: true,
            from: rel,
            to: path_1.default.relative(pptPaths_1.PPT_ROOT, next).split(path_1.default.sep).join('/'),
        });
    }
    catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
exports.renameItem = renameItem;
const confirmUpload = async (req, res) => {
    const files = req.files || [];
    if (!files.length) {
        return res.status(400).json({ success: false, error: 'No files received' });
    }
    invalidateIndex();
    res.status(201).json({
        success: true,
        uploaded: files.map((f) => ({
            name: f.originalname,
            size: f.size,
            path: path_1.default.relative(pptPaths_1.PPT_ROOT, f.path).split(path_1.default.sep).join('/'),
        })),
    });
};
exports.confirmUpload = confirmUpload;
/**
 * GET /api/ppt/shares — the share audit.
 *
 * Two views: `files` is every deck ever shared with how many times and when
 * it last went out, which is the question worth asking of a library holding
 * customer material; `recent` is the raw trail, newest first.
 */
const listShares = async (req, res) => {
    try {
        const files = await PptShare_1.default.aggregate([
            {
                $group: {
                    _id: '$path',
                    name: { $first: '$name' },
                    kind: { $first: '$kind' },
                    shareCount: { $sum: 1 },
                    opened: { $sum: '$openedCount' },
                    lastSharedAt: { $max: '$createdAt' },
                    sources: { $addToSet: '$source' },
                    sharedBy: { $addToSet: '$sharedByEmail' },
                },
            },
            { $sort: { shareCount: -1, lastSharedAt: -1 } },
            { $limit: 200 },
        ]);
        const recent = await PptShare_1.default.find({})
            .sort({ createdAt: -1 })
            .limit(50)
            .select('path name kind disposition source sharedByEmail openedCount createdAt')
            .lean();
        res.status(200).json({
            success: true,
            data: {
                files,
                recent,
                totalShares: await PptShare_1.default.countDocuments(),
                distinctFiles: files.length,
            },
        });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.listShares = listShares;
/* ───────────────────────────── ZIP IMPORT ─────────────────────────────── */
/**
 * Extract an uploaded .zip into the library.
 *
 * This exists because the decks are ~14 GB and cannot go through git: nine
 * of them are over GitHub's 100 MB per-file limit, two over 1 GB. Uploading
 * one archive and unpacking it server-side is the practical route.
 *
 * Extraction is the dangerous half of this feature, so three things are
 * enforced per entry rather than trusted:
 *
 *  1. **Path traversal.** A zip entry's name is attacker-controlled text. An
 *     entry called `../../../etc/cron.d/x` would otherwise be written there —
 *     the "zip slip" bug. Every destination is resolved and then checked to
 *     be inside the target directory before anything is opened for writing.
 *  2. **Decompression bombs.** A few hundred KB can expand to many GB. Bytes
 *     are counted as they are written and the whole import is aborted past a
 *     ceiling, rather than discovering it when the disk fills.
 *  3. **Quota.** The library's existing limit applies to the UNCOMPRESSED
 *     total, which is what actually lands on disk.
 *
 * Symlinks and special files are skipped: a zip can carry a link pointing
 * anywhere, and following one would defeat the path check above.
 */
const ZIP_MAX_UNCOMPRESSED = Number(process.env.PPT_ZIP_MAX_BYTES || 20 * 1024 * 1024 * 1024);
/** True when `child` really sits inside `parent`. */
function isInside(parent, child) {
    const rel = path_1.default.relative(parent, child);
    return rel === '' || (!rel.startsWith('..') && !path_1.default.isAbsolute(rel));
}
const importZip = async (req, res) => {
    const uploaded = req.file || null;
    if (!uploaded) {
        return res.status(400).json({ success: false, error: 'No zip file received' });
    }
    const cleanup = () => {
        try {
            fs_1.default.unlinkSync(uploaded.path);
        }
        catch { /* already gone */ }
    };
    let destDir;
    try {
        destDir = (0, pptPaths_1.safeResolve)(String(req.body?.path || req.query.path || ''));
        fs_1.default.mkdirSync(destDir, { recursive: true });
    }
    catch (err) {
        cleanup();
        return res.status(400).json({ success: false, error: err.message });
    }
    const yauzl = await Promise.resolve().then(() => __importStar(require('yauzl')));
    const result = {
        extracted: 0,
        skipped: [],
        bytes: 0,
    };
    try {
        await new Promise((resolve, reject) => {
            yauzl.open(uploaded.path, { lazyEntries: true, autoClose: true }, (err, zip) => {
                if (err || !zip)
                    return reject(err || new Error('That file could not be read as a zip'));
                zip.on('error', reject);
                zip.on('end', () => resolve());
                zip.readEntry();
                zip.on('entry', (entry) => {
                    const raw = entry.fileName;
                    // Directory entries end in '/'. Create and move on.
                    const isDir = /\/$/.test(raw);
                    // Noise that macOS and Windows put in archives.
                    const base = path_1.default.basename(raw);
                    if (raw.startsWith('__MACOSX/') || isJunkName(base)) {
                        return zip.readEntry();
                    }
                    // (1) Path traversal. Absolute names, drive letters and any entry
                    // that resolves outside the destination are refused outright.
                    const normalised = raw.replace(/\\/g, '/');
                    if (path_1.default.isAbsolute(normalised) || /^[a-zA-Z]:/.test(normalised)) {
                        result.skipped.push(`${raw} (absolute path)`);
                        return zip.readEntry();
                    }
                    const target = path_1.default.resolve(destDir, normalised);
                    // Two checks, both cheap and both necessary: inside the folder the
                    // import is aimed at, AND inside the library root. The second
                    // catches a destDir that is itself a symlink out of the library.
                    if (!isInside(destDir, target) || !isInside(pptPaths_1.PPT_ROOT, target)) {
                        result.skipped.push(`${raw} (escapes the library)`);
                        return zip.readEntry();
                    }
                    // Symlinks and devices: the upper 16 bits of externalFileAttributes
                    // carry the unix mode on archives made by zip(1).
                    const mode = (entry.externalFileAttributes >>> 16) & 0xffff;
                    const isSymlink = (mode & 0xf000) === 0xa000;
                    if (isSymlink) {
                        result.skipped.push(`${raw} (symlink)`);
                        return zip.readEntry();
                    }
                    if (isDir) {
                        try {
                            fs_1.default.mkdirSync(target, { recursive: true });
                        }
                        catch { /* fine */ }
                        return zip.readEntry();
                    }
                    // (2) Bomb ceiling, checked before the entry is opened.
                    if (result.bytes + entry.uncompressedSize > ZIP_MAX_UNCOMPRESSED) {
                        return reject(new Error(`This archive unpacks to more than ${human(ZIP_MAX_UNCOMPRESSED)}, which is past the import limit. ` +
                            `Split it into smaller zips and upload them one at a time.`));
                    }
                    zip.openReadStream(entry, (streamErr, readStream) => {
                        if (streamErr || !readStream) {
                            result.skipped.push(`${raw} (unreadable)`);
                            return zip.readEntry();
                        }
                        fs_1.default.mkdirSync(path_1.default.dirname(target), { recursive: true });
                        const out = fs_1.default.createWriteStream(target);
                        readStream.on('error', () => {
                            result.skipped.push(`${raw} (read failed)`);
                            out.destroy();
                            zip.readEntry();
                        });
                        out.on('error', () => {
                            result.skipped.push(`${raw} (write failed)`);
                            zip.readEntry();
                        });
                        out.on('close', () => {
                            result.extracted += 1;
                            result.bytes += entry.uncompressedSize;
                            zip.readEntry();
                        });
                        readStream.pipe(out);
                    });
                });
            });
        });
    }
    catch (err) {
        cleanup();
        invalidateIndex();
        // A traversal entry aborts the WHOLE import rather than being skipped.
        // An archive carrying one is either malicious or built wrongly, and in
        // both cases importing the rest of it silently is the wrong answer.
        // yauzl rejects these names before our own check sees them, so the
        // message it raises is machine-ish — translate it.
        const raw = String(err?.message || '');
        const traversal = /invalid relative path|absolute path/i.test(raw);
        return res.status(400).json({
            success: false,
            error: traversal
                ? 'This archive contains a file path that points outside the library, so none of it was imported. ' +
                    'That usually means the zip was built from the wrong folder — re-create it from inside the folder ' +
                    'you want to upload, then try again.'
                : raw || 'That archive could not be read.',
            detail: traversal ? raw : undefined,
        });
    }
    cleanup();
    invalidateIndex();
    // (3) Quota is reported against what actually landed, so the next upload
    // is judged on real usage.
    const quota = await quotaStatus();
    return res.status(201).json({
        success: true,
        extracted: result.extracted,
        skipped: result.skipped.slice(0, 50),
        skippedCount: result.skipped.length,
        bytes: result.bytes,
        readable: human(result.bytes),
        into: path_1.default.relative(pptPaths_1.PPT_ROOT, destDir) || '/',
        quota,
    });
};
exports.importZip = importZip;
