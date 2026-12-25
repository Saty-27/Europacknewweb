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
Object.defineProperty(exports, "__esModule", { value: true });
exports.backfillJobSlugs = backfillJobSlugs;
const Job_1 = __importStar(require("../models/Job"));
/**
 * Give every existing job a slug.
 *
 * Jobs predate the /careers/<slug> pages, so roles already in the database have
 * no slug and the pre-validate hook only fires when a document is saved. This
 * runs once at startup so a deploy backfills production without anyone having
 * to run a script by hand. It is a no-op on every subsequent boot.
 */
async function backfillJobSlugs() {
    try {
        const missing = await Job_1.default.find({
            $or: [{ slug: { $exists: false } }, { slug: null }, { slug: '' }],
        });
        if (missing.length === 0)
            return;
        const taken = new Set((await Job_1.default.find({ slug: { $nin: [null, ''] } }).select('slug')).map((j) => j.slug));
        for (const job of missing) {
            const base = (0, Job_1.slugifyJobTitle)(job.title);
            let candidate = base;
            let n = 2;
            while (taken.has(candidate))
                candidate = `${base}-${n++}`;
            taken.add(candidate);
            // updateOne rather than save(), so this cannot trip validation on a legacy
            // row that is missing some other required field.
            await Job_1.default.updateOne({ _id: job._id }, { $set: { slug: candidate } });
            console.log(`[jobs] slug backfilled: "${job.title}" -> /careers/${candidate}`);
        }
        console.log(`[jobs] ${missing.length} slug(s) backfilled`);
    }
    catch (err) {
        // Never let a migration stop the server booting.
        console.error('[jobs] slug backfill failed', err);
    }
}
