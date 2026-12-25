"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PPT_ROOT = void 0;
exports.safeResolve = safeResolve;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
/**
 * Where the presentation library lives, and the one function that turns a
 * client-supplied relative path into an absolute one safely.
 *
 * These sit in their own module rather than in pptController so that the
 * preview converter can use them without the two controllers importing each
 * other.
 */
exports.PPT_ROOT = path_1.default.resolve(process.env.PPT_ROOT || path_1.default.join(__dirname, '../../ppt-library'));
/**
 * The root resolved through any symlinks. Compared against separately so that
 * pointing PPT_ROOT at a symlink (a mounted volume, /var on macOS) still works
 * while real escapes are still caught.
 */
const REAL_ROOT = (() => {
    try {
        return fs_1.default.realpathSync(exports.PPT_ROOT);
    }
    catch {
        return exports.PPT_ROOT;
    }
})();
/**
 * Resolve a client-supplied relative path against PPT_ROOT, refusing anything
 * that escapes it. Checks the real path too, so a symlink inside the library
 * cannot be used to read the rest of the filesystem.
 */
function safeResolve(rel = '') {
    const cleaned = String(rel).replace(/^[/\\]+/, '');
    const target = path_1.default.resolve(exports.PPT_ROOT, cleaned);
    const within = (base, p) => {
        const r = path_1.default.relative(base, p);
        return r === '' || (!r.startsWith('..') && !path_1.default.isAbsolute(r));
    };
    if (!within(exports.PPT_ROOT, target))
        throw new Error('Path escapes the library root');
    if (fs_1.default.existsSync(target) && !within(REAL_ROOT, fs_1.default.realpathSync(target))) {
        throw new Error('Path escapes the library root');
    }
    return target;
}
