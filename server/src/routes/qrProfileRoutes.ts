import express from 'express';
import * as qr from '../controllers/qrProfileController';
import * as ppt from '../controllers/pptController';
import { protect } from '../middleware/auth';

const router = express.Router();

// A QR profile is a private share surface, not a page for search engines.
router.use((_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  next();
});

/**
 * Presentation browsing for the viewer.
 *
 * These go through scopeToPublishedFolder, which rewrites the request to the
 * folder the profile published before the library controller ever sees it.
 * The viewer never calls /api/ppt directly — those endpoints are open, and
 * the library's folders are customer names.
 *
 * Declared before '/:slug' so the parameterised route cannot swallow them.
 */
router.get('/:slug/presentations/search', qr.scopeToPublishedFolder('browse'), ppt.searchLibrary);
router.get('/:slug/presentations', qr.scopeToPublishedFolder('browse'), ppt.listDirectory);
router.post('/:slug/presentations/link', qr.scopeToPublishedFolder('link'), ppt.createLink);

// Public — the viewer reads these.
router.get('/:slug/version', qr.getQrVersion);
router.get('/:slug', qr.getQrProfile);

// Editing is admin only. The viewer can read, never write — which is the
// view / download / share, no delete and no upload split that was asked for.
router.put('/:slug', protect, qr.updateQrProfile);

export default router;
