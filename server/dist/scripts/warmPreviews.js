"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Convert every document in the library to PDF ahead of time.
 *
 * Previews are built on demand and cached, which means the first person to
 * open a given deck waits ten or twenty seconds for it. Running this once
 * removes that wait entirely: by the time anyone clicks a link, the PDF is
 * already sitting in the cache.
 *
 *   npm run warm-previews              # everything not yet converted
 *   npm run warm-previews -- --limit 20
 *
 * Safe to run again at any time; files already converted are skipped in
 * milliseconds. Worth re-running after adding decks to the library.
 */
// Must come before anything that reads process.env at import time: PPT_ROOT
// is resolved the moment lib/pptPaths loads.
require("dotenv/config");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const pptPaths_1 = require("../lib/pptPaths");
const pptPreview_1 = require("../controllers/pptPreview");
/**
 * Walk the library. Symlinks are followed, because the library root and some
 * folders inside it are symlinks to the volume the decks really live on — a
 * plain isDirectory() check reports those as neither file nor folder and
 * silently walks past them. Real paths already seen are remembered so a
 * symlink pointing back up cannot loop forever.
 */
function walk(dir, out = [], seen = new Set()) {
    let real;
    try {
        real = fs_1.default.realpathSync(dir);
    }
    catch {
        return out;
    }
    if (seen.has(real))
        return out;
    seen.add(real);
    let entries;
    try {
        entries = fs_1.default.readdirSync(dir, { withFileTypes: true });
    }
    catch {
        return out;
    }
    for (const e of entries) {
        // '~$name.docx' is Word's lock file, not a document.
        if (e.name.startsWith('.') || e.name.startsWith('~$'))
            continue;
        const full = path_1.default.join(dir, e.name);
        let stat;
        try {
            stat = fs_1.default.statSync(full); // follows symlinks, unlike the Dirent
        }
        catch {
            continue; // a broken symlink
        }
        if (stat.isDirectory())
            walk(full, out, seen);
        else if (stat.isFile() && (0, pptPreview_1.isConvertible)(path_1.default.extname(e.name)))
            out.push(full);
    }
    return out;
}
function human(bytes) {
    const u = ['B', 'KB', 'MB', 'GB'];
    let i = 0, n = bytes;
    while (n >= 1024 && i < u.length - 1) {
        n /= 1024;
        i++;
    }
    return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${u[i]}`;
}
async function main() {
    if (!(0, pptPreview_1.sofficeBin)()) {
        console.error('LibreOffice is not installed, so nothing can be converted.');
        console.error('Install it with:  apt install -y --no-install-recommends libreoffice-impress libreoffice-writer libreoffice-calc');
        process.exit(1);
    }
    const limitArg = process.argv.indexOf('--limit');
    const limit = limitArg > -1 ? parseInt(process.argv[limitArg + 1], 10) || 0 : 0;
    console.log(`Library: ${pptPaths_1.PPT_ROOT}`);
    const all = walk(pptPaths_1.PPT_ROOT);
    // Smallest first, so the library becomes mostly-instant as early as
    // possible rather than after the one 500 MB deck finishes.
    const files = all
        .map((f) => ({ f, size: fs_1.default.statSync(f).size }))
        .filter((x) => (0, pptPreview_1.previewPlan)(x.f, x.size).mode === 'convert')
        .sort((a, b) => a.size - b.size);
    const skipped = all.length - files.length;
    const work = limit > 0 ? files.slice(0, limit) : files;
    if (!all.length) {
        console.error(`\nNo documents found under ${pptPaths_1.PPT_ROOT}.`);
        console.error('If the library lives elsewhere, set PPT_ROOT in server/.env and run this again.');
        process.exit(1);
    }
    console.log(`${all.length} document(s) found, ${work.length} to check${skipped ? `, ${skipped} too large to convert` : ''}.\n`);
    let converted = 0, cached = 0, failed = 0;
    const started = Date.now();
    for (let i = 0; i < work.length; i++) {
        const { f, size } = work[i];
        const label = `[${String(i + 1).padStart(String(work.length).length)}/${work.length}] ${path_1.default.relative(pptPaths_1.PPT_ROOT, f)}`;
        const t0 = Date.now();
        try {
            const result = await (0, pptPreview_1.ensurePreview)(f);
            if (result === 'cached') {
                cached++;
                console.log(`${label} — already done`);
            }
            else {
                converted++;
                console.log(`${label} — ${human(size)} converted in ${Math.round((Date.now() - t0) / 1000)}s`);
            }
        }
        catch (err) {
            failed++;
            console.log(`${label} — FAILED: ${err.message}`);
        }
    }
    const mins = Math.round((Date.now() - started) / 60000);
    console.log(`\nDone in ${mins} min — ${converted} converted, ${cached} already cached, ${failed} failed.`);
    if (failed)
        console.log('Failures are usually corrupt or password-protected files; they still download normally.');
    process.exit(0);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
