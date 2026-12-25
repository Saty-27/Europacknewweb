"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateQrProfile = exports.getQrVersion = exports.getQrProfile = void 0;
exports.extractYoutubeId = extractYoutubeId;
exports.sanitizeUrl = sanitizeUrl;
exports.scopeToPublishedFolder = scopeToPublishedFolder;
const QrProfile_1 = __importDefault(require("../models/QrProfile"));
const realtime_1 = require("../realtime");
/** Only a YouTube id, however the user pasted the link. */
function extractYoutubeId(input) {
    const s = String(input || '').trim();
    if (/^[\w-]{11}$/.test(s))
        return s;
    const m = s.match(/[?&]v=([\w-]{11})/) ||
        s.match(/youtu\.be\/([\w-]{11})/) ||
        s.match(/youtube\.com\/embed\/([\w-]{11})/) ||
        s.match(/youtube\.com\/shorts\/([\w-]{11})/);
    return m ? m[1] : '';
}
/**
 * Only http(s) and mailto/tel survive. A profile is rendered on someone else's
 * screen, so a `javascript:` or `data:` URL saved here would run there.
 */
function sanitizeUrl(input) {
    const s = String(input || '').trim();
    if (!s)
        return '';
    if (/^(https?:|mailto:|tel:)/i.test(s))
        return s;
    if (s.startsWith('/'))
        return s; // a path on this site
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(s))
        return `https://${s}`;
    return '';
}
const DEFAULT_SLUG = 'europack';
async function ensureProfile(slug) {
    let profile = await QrProfile_1.default.findOne({ slug });
    if (!profile) {
        profile = await QrProfile_1.default.create({ slug, title: 'Europack', headline: '' });
    }
    return profile;
}
/** Public: what the viewer reads. */
const getQrProfile = async (req, res) => {
    try {
        const slug = String(req.params.slug || DEFAULT_SLUG).toLowerCase();
        const profile = await ensureProfile(slug);
        if (!profile.active)
            return res.status(404).json({ success: false, error: 'Not found' });
        res.status(200).json({ success: true, profile });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getQrProfile = getQrProfile;
/** Public and deliberately tiny: the viewer polls this as a fallback. */
const getQrVersion = async (req, res) => {
    try {
        const slug = String(req.params.slug || DEFAULT_SLUG).toLowerCase();
        const profile = await QrProfile_1.default.findOne({ slug }).select('version publishedAt');
        res.status(200).json({ success: true, version: profile?.version ?? 0, publishedAt: profile?.publishedAt ?? null });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getQrVersion = getQrVersion;
/**
 * Publish. Bumps the version and tells every connected viewer, which is what
 * makes the second device refresh without anyone touching it.
 */
const updateQrProfile = async (req, res) => {
    try {
        const slug = String(req.params.slug || DEFAULT_SLUG).toLowerCase();
        const profile = await ensureProfile(slug);
        const b = req.body || {};
        if (typeof b.title === 'string')
            profile.title = b.title.slice(0, 120);
        if (typeof b.headline === 'string')
            profile.headline = b.headline.slice(0, 300);
        if (typeof b.logo === 'string')
            profile.logo = b.logo.slice(0, 500);
        if (typeof b.showPresentations === 'boolean')
            profile.showPresentations = b.showPresentations;
        if (typeof b.presentationFolder === 'string')
            profile.presentationFolder = b.presentationFolder.slice(0, 300);
        if (Array.isArray(b.links)) {
            profile.links = b.links
                .map((l) => ({ label: String(l?.label || '').slice(0, 80), url: sanitizeUrl(l?.url), kind: String(l?.kind || 'link').slice(0, 30) }))
                .filter((l) => l.label && l.url)
                .slice(0, 30);
        }
        if (Array.isArray(b.videos)) {
            profile.videos = b.videos
                .map((v) => ({ title: String(v?.title || '').slice(0, 140), youtubeId: extractYoutubeId(v?.youtubeId || v?.url) }))
                .filter((v) => v.youtubeId)
                .slice(0, 30);
        }
        if (Array.isArray(b.products)) {
            profile.products = b.products
                .map((p) => ({
                title: String(p?.title || '').slice(0, 140),
                url: sanitizeUrl(p?.url),
                image: String(p?.image || '').slice(0, 500),
                description: String(p?.description || '').slice(0, 300),
            }))
                .filter((p) => p.title && p.url)
                .slice(0, 60);
        }
        profile.version += 1;
        profile.publishedAt = new Date();
        await profile.save();
        // The signal the viewer is waiting for.
        (0, realtime_1.getIo)()?.emit('qrProfileUpdated', { slug: profile.slug, version: profile.version });
        res.status(200).json({ success: true, profile });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.updateQrProfile = updateQrProfile;
/**
 * Guard for the viewer's presentation browsing.
 *
 * The QR viewer is handed to people outside the company, so it must not be
 * able to reach the library's own public endpoints directly: the folders are
 * customer names, and a scope enforced only in the page's JavaScript is a
 * suggestion, not a boundary. This runs before the library controllers and
 * REWRITES the request to the folder the profile actually published —
 * whatever the caller asked for.
 *
 * It also refuses outright when sharing is switched off, so turning the
 * toggle off closes the door for links already in circulation.
 */
function scopeToPublishedFolder(mode) {
    return async (req, res, next) => {
        try {
            const slug = String(req.params.slug || DEFAULT_SLUG).toLowerCase();
            const profile = await QrProfile_1.default.findOne({ slug });
            if (!profile || !profile.active || !profile.showPresentations) {
                return res.status(403).json({ success: false, error: 'Presentations are not being shared.' });
            }
            const folder = String(profile.presentationFolder || '').replace(/^\/+|\/+$/g, '');
            if (mode === 'browse') {
                // Force the scope regardless of what was sent.
                //
                // Express 5 exposes req.query as a GETTER that re-parses req.url, so
                // assigning req.query.path silently does nothing — the handler still
                // reads whatever the caller sent. (That exact mistake let a request
                // for ?path=alstom through in testing.) Rewriting the URL is what
                // actually changes what the controller sees.
                const incoming = new URL(req.url, 'http://internal');
                const forced = new URLSearchParams();
                for (const [k, v] of incoming.searchParams) {
                    if (k !== 'path' && k !== 'scope')
                        forced.append(k, v);
                }
                forced.set('path', folder);
                forced.set('scope', folder);
                req.url = `${incoming.pathname}?${forced.toString()}`;
                return next();
            }
            // A share or download link may only be minted for a file inside the
            // published folder. Compared on normalised, lower-cased paths so that
            // "Folder/../alstom/deck.pdf" cannot slip through.
            const asked = String(req.body?.path || '').replace(/\\/g, '/').replace(/^\/+/, '');
            if (asked.split('/').includes('..')) {
                return res.status(400).json({ success: false, error: 'Invalid path.' });
            }
            if (folder) {
                const prefix = folder.toLowerCase() + '/';
                if (!asked.toLowerCase().startsWith(prefix)) {
                    return res.status(403).json({ success: false, error: 'That file is outside the shared folder.' });
                }
            }
            // Inline only: a viewer may read and save, never receive a folder zip.
            req.body.disposition = req.body?.disposition === 'attachment' ? 'attachment' : 'inline';
            return next();
        }
        catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    };
}
