import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { protect } from '../middleware/auth';
import * as ppt from '../controllers/pptController';
import * as preview from '../controllers/pptPreview';

const router = express.Router();

// Nothing under /api/ppt should ever reach a search index.
router.use((_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  next();
});

/**
 * Uploads stream straight to disk inside the library. The shared
 * middleware/upload.ts is not reused here: it only accepts images and PDFs,
 * and writes to uploads/ with a generated filename. Decks need their real
 * names and a much larger ceiling.
 */
const storage = multer.diskStorage({
  destination(req, _file, cb) {
    try {
      const dir = ppt.safeResolve((req.query.path as string) || '');
      fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    } catch (err: any) {
      cb(err, '');
    }
  },
  filename(req, file, cb) {
    // Keep the original name; only add a suffix when it would clobber something.
    let dir: string;
    try {
      dir = ppt.safeResolve((req.query.path as string) || '');
    } catch {
      return cb(new Error('Invalid upload path'), '');
    }
    const safeName = path.basename(file.originalname).replace(/[/\\]/g, '_');
    const ext = path.extname(safeName);
    const stem = path.basename(safeName, ext);
    let candidate = safeName;
    let n = 1;
    while (fs.existsSync(path.join(dir, candidate))) {
      candidate = `${stem} (${n})${ext}`;
      n++;
    }
    cb(null, candidate);
  },
});

const UPLOADABLE =
  /\.(pptx?|pptm|ppsx?|odp|pdf|docx?|rtf|txt|odt|xlsx?|csv|ods|jpe?g|png|webp|gif|svg|bmp|tiff?|avif|heic|mp4|mov|webm|avi|mkv|m4v|wmv|mp3|wav|m4a|aac|ogg|eml|msg|zip|rar|7z)$/i;

const uploadDecks = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 * 1024, files: 20 }, // 3 GB a file
  fileFilter(_req, file, cb) {
    if (UPLOADABLE.test(file.originalname)) return cb(null, true);
    cb(new Error(`File type not allowed: ${path.extname(file.originalname) || file.originalname}`));
  },
});

/**
 * READ IS PUBLIC.
 *
 * Browsing, searching and downloading need no sign-in, so /ppt can be handed
 * to anyone. Signed links are therefore an expiry mechanism, not an access
 * control: anyone can mint one.
 *
 * WRITES STAY BEHIND ADMIN AUTH. An unauthenticated upload endpoint on a
 * public URL is how a site ends up hosting other people's malware, and an
 * unauthenticated delete would let a stranger empty the library.
 */
router.get('/file', ppt.streamFile);
router.get('/zip', ppt.streamFolderZip);
router.get('/list', ppt.listDirectory);
router.get('/search', ppt.searchLibrary);
router.get('/browse', ppt.browseByCategory);
router.get('/stats', ppt.libraryStats);
// The share audit is admin-only: it names decks and who sent them.
router.get('/shares', protect, ppt.listShares);
router.post('/link', ppt.createLink);

/**
 * In-browser preview of Office files. The status call starts the conversion
 * and says when it is done; the preview call streams the finished PDF inline.
 * Both are authorised by the same signed link token as /file.
 */
router.get('/preview-status', preview.previewStatus);
router.get('/preview', preview.streamPreview);

router.post('/folder', protect, ppt.createFolder);
router.delete('/item', protect, ppt.deleteItem);

router.post('/delete-many', protect, ppt.deleteMany);
router.post('/rename', protect, ppt.renameItem);

/**
 * Zip import. The archive is streamed to a temp file first, then unpacked
 * entry by entry — see importZip for the path, bomb and symlink checks.
 * The temp file is removed either way.
 */
const zipUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => {
      const tmp = path.join(os.tmpdir(), 'ppt-zip-import');
      fs.mkdirSync(tmp, { recursive: true });
      cb(null, tmp);
    },
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/[^\w.-]/g, '_')}`),
  }),
  limits: { fileSize: 25 * 1024 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = /\.zip$/i.test(file.originalname) || file.mimetype === 'application/zip';
    if (!ok) return cb(new Error('Only .zip archives can be imported'));
    cb(null, true);
  },
});

router.post('/import-zip', protect, (req, res) => {
  zipUpload.single('archive')(req, res, (err: any) => {
    if (err) {
      const tooBig = err.code === 'LIMIT_FILE_SIZE';
      return res.status(tooBig ? 413 : 400).json({
        success: false,
        error: tooBig ? 'That archive is over the 25 GB upload limit' : err.message,
      });
    }
    return ppt.importZip(req as any, res);
  });
});

router.post('/upload', protect, async (req, res) => {
  // Check the cap before multer writes a single byte: the request's
  // Content-Length tells us how big the upload is, so a breach is refused up
  // front rather than written to disk and then cleaned up.
  const incoming = parseInt(String(req.headers['content-length'] || '0'), 10) || 0;
  const gate = await ppt.checkQuota(incoming);
  if (!gate.ok) {
    return res.status(413).json({ success: false, error: gate.error, quota: gate.quota });
  }

  uploadDecks.array('files', 20)(req, res, (err: any) => {
    if (err) {
      const tooBig = err.code === 'LIMIT_FILE_SIZE';
      return res.status(tooBig ? 413 : 400).json({
        success: false,
        error: tooBig ? 'That file is over the 3 GB limit' : err.message,
      });
    }
    return ppt.confirmUpload(req as any, res);
  });
});

export default router;
