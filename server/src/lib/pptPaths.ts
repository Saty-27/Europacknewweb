import fs from 'fs';
import path from 'path';

/**
 * Where the presentation library lives, and the one function that turns a
 * client-supplied relative path into an absolute one safely.
 *
 * These sit in their own module rather than in pptController so that the
 * preview converter can use them without the two controllers importing each
 * other.
 */
export const PPT_ROOT = path.resolve(
  process.env.PPT_ROOT || path.join(__dirname, '../../ppt-library')
);

/**
 * The root resolved through any symlinks. Compared against separately so that
 * pointing PPT_ROOT at a symlink (a mounted volume, /var on macOS) still works
 * while real escapes are still caught.
 */
const REAL_ROOT = (() => {
  try {
    return fs.realpathSync(PPT_ROOT);
  } catch {
    return PPT_ROOT;
  }
})();

/**
 * Resolve a client-supplied relative path against PPT_ROOT, refusing anything
 * that escapes it. Checks the real path too, so a symlink inside the library
 * cannot be used to read the rest of the filesystem.
 */
export function safeResolve(rel: string = ''): string {
  const cleaned = String(rel).replace(/^[/\\]+/, '');
  const target = path.resolve(PPT_ROOT, cleaned);
  const within = (base: string, p: string) => {
    const r = path.relative(base, p);
    return r === '' || (!r.startsWith('..') && !path.isAbsolute(r));
  };
  if (!within(PPT_ROOT, target)) throw new Error('Path escapes the library root');
  if (fs.existsSync(target) && !within(REAL_ROOT, fs.realpathSync(target))) {
    throw new Error('Path escapes the library root');
  }
  return target;
}
