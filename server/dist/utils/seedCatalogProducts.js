"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCatalogProducts = seedCatalogProducts;
const Product_1 = __importDefault(require("../models/Product"));
const catalogSeed_json_1 = __importDefault(require("../data/catalogSeed.json"));
/**
 * Mirrors the client's productsData.ts catalog into this collection so the
 * admin panel has something to list and edit.
 *
 * Two properties this must keep:
 *
 *  - **It never overwrites an edit.** Rows are upserted with $setOnInsert, so
 *    a product the admin has renamed or deactivated stays as they left it
 *    across every restart. Without that, each deploy would silently undo
 *    their work.
 *
 *  - **It is not the source of truth.** The pages still render from the file
 *    and treat these rows as an overlay, so an empty or unreachable database
 *    leaves the catalogue, its SEO pages and the sitemap exactly as they are.
 *    That is why this is allowed to fail quietly.
 */
async function seedCatalogProducts() {
    try {
        const rows = catalogSeed_json_1.default;
        if (!Array.isArray(rows) || rows.length === 0)
            return;
        const ops = rows.map((r) => ({
            updateOne: {
                filter: { slug: r.slug },
                update: { $setOnInsert: r },
                upsert: true,
            },
        }));
        const res = await Product_1.default.bulkWrite(ops, { ordered: false });
        const added = res.upsertedCount || 0;
        if (added > 0) {
            console.log(`Catalog seed: ${added} product(s) added, ${rows.length - added} already present.`);
        }
    }
    catch (err) {
        // Never block boot: the site does not depend on these rows existing.
        console.error('Catalog seed skipped:', err.message);
    }
}
