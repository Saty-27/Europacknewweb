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
exports.slugifyJobTitle = slugifyJobTitle;
const mongoose_1 = __importStar(require("mongoose"));
const JobSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    // The public URL segment: /careers/<slug>. Generated from the title on first
    // save and then left alone, so renaming a role in the admin does not silently
    // break a live job URL that has already been shared or indexed.
    slug: { type: String, unique: true, index: true },
    department: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, required: true, default: 'Full-Time' },
    experience: { type: String, required: true },
    description: { type: String, required: true },
    fullDescription: { type: String, required: true },
    requirements: { type: [String], default: [] },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
}, {
    timestamps: true
});
/** "Site Supervisor (Mumbai)" -> "site-supervisor-mumbai" */
function slugifyJobTitle(title) {
    return String(title)
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80) || 'job';
}
// Fill the slug on create, and on an update that cleared it. A collision gets a
// numeric suffix rather than failing the save, because two roles can legitimately
// share a title.
// Mongoose accepts a promise-returning hook, so there is no next() callback to
// type here.
JobSchema.pre('validate', async function () {
    const doc = this;
    if (doc.slug)
        return;
    const base = slugifyJobTitle(doc.title);
    let candidate = base;
    let n = 2;
    const Model = mongoose_1.default.model('Job');
    // eslint-disable-next-line no-await-in-loop
    while (await Model.exists({ slug: candidate, _id: { $ne: doc._id } })) {
        candidate = `${base}-${n++}`;
    }
    doc.slug = candidate;
});
exports.default = mongoose_1.default.model('Job', JobSchema);
