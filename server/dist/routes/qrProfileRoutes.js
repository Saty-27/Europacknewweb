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
const express_1 = __importDefault(require("express"));
const qr = __importStar(require("../controllers/qrProfileController"));
const ppt = __importStar(require("../controllers/pptController"));
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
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
router.put('/:slug', auth_1.protect, qr.updateQrProfile);
exports.default = router;
