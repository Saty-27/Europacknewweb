"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAIImage = exports.uploadMultipleImages = exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getProductBySlug = exports.getProducts = void 0;
const Product_1 = __importDefault(require("../models/Product"));
const node_cache_1 = __importDefault(require("node-cache"));
const productCache = new node_cache_1.default({ stdTTL: 300 }); // Cache for 5 minutes
const getProducts = async (req, res) => {
    try {
        const cachedProducts = productCache.get('all_products');
        if (cachedProducts) {
            return res.status(200).json({ success: true, data: cachedProducts, cached: true });
        }
        const products = await Product_1.default.find().sort({ order: 1, createdAt: -1 }).lean();
        productCache.set('all_products', products);
        res.status(200).json({ success: true, data: products });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getProducts = getProducts;
const getProductBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const cachedProduct = productCache.get(`product_${slug}`);
        if (cachedProduct) {
            return res.status(200).json({ success: true, data: cachedProduct, cached: true });
        }
        const product = await Product_1.default.findOne({ slug }).lean();
        if (!product)
            return res.status(404).json({ success: false, error: 'Product not found' });
        productCache.set(`product_${slug}`, product);
        res.status(200).json({ success: true, data: product });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getProductBySlug = getProductBySlug;
const createProduct = async (req, res) => {
    try {
        const productData = req.body;
        if (!productData.slug && productData.title) {
            productData.slug = productData.title
                .toLowerCase()
                .trim()
                .replace(/[^\w\s-]/g, '')
                .replace(/[\s_-]+/g, '-')
                .replace(/^-+|-+$/g, '');
        }
        const product = await Product_1.default.create(productData);
        productCache.flushAll(); // Clear all cache on new product
        res.status(201).json({ success: true, data: product });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.createProduct = createProduct;
const updateProduct = async (req, res) => {
    try {
        const productData = req.body;
        if (!productData.slug && productData.title) {
            productData.slug = productData.title
                .toLowerCase()
                .trim()
                .replace(/[^\w\s-]/g, '')
                .replace(/[\s_-]+/g, '-')
                .replace(/^-+|-+$/g, '');
        }
        // A catalogue row's slug is its identity: it is how the overlay finds the
        // matching product in productsData.ts, and how the startup seeder decides
        // the row already exists. Renaming it would quietly do two bad things at
        // once — the edits would stop reaching the page, and the seeder would
        // insert a fresh row under the original slug on the next restart, leaving
        // two rows for one product. Other fields stay fully editable.
        const existing = await Product_1.default.findById(req.params.id).lean();
        if (existing && existing.source === 'catalog' && productData.slug && productData.slug !== existing.slug) {
            return res.status(400).json({
                success: false,
                error: 'The web address of a catalogue product cannot be changed here — it is what links this record to its page. Everything else can be edited.',
            });
        }
        const product = await Product_1.default.findByIdAndUpdate(req.params.id, productData, { new: true, runValidators: true });
        if (!product)
            return res.status(404).json({ success: false, error: 'Product not found' });
        productCache.flushAll(); // Clear cache on update
        res.status(200).json({ success: true, data: product });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.updateProduct = updateProduct;
const deleteProduct = async (req, res) => {
    try {
        const existing = await Product_1.default.findById(req.params.id);
        if (!existing)
            return res.status(404).json({ success: false, error: 'Product not found' });
        // A catalogue row is RETIRED, not destroyed.
        //
        // Two reasons. Destroying it would not stick: the startup seeder upserts
        // the catalogue from the file, so the row — and the product — would
        // silently reappear on the next restart. And the product's page is
        // generated from the file regardless, so deleting the row could never
        // have removed the page; it would only have thrown away the admin's
        // edits. Retiring drops it from the catalogue listing and the sitemap
        // and deindexes its page, while the URL keeps answering for anyone
        // holding a link.
        if (existing.source === 'catalog') {
            existing.active = false;
            await existing.save();
            productCache.flushAll();
            return res.status(200).json({
                success: true,
                retired: true,
                message: 'Product retired: hidden from the catalogue and the sitemap, and deindexed. Its page still opens for anyone holding the link.',
                data: existing,
            });
        }
        await Product_1.default.findByIdAndDelete(req.params.id);
        productCache.flushAll(); // Clear cache on delete
        res.status(200).json({ success: true, data: {} });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.deleteProduct = deleteProduct;
const uploadMultipleImages = async (req, res) => {
    try {
        if (!req.files || !Array.isArray(req.files)) {
            return res.status(400).json({ success: false, error: 'No files uploaded' });
        }
        const files = req.files;
        const uploadedPaths = files.map(file => {
            return file.path.replace(/\\/g, '/').replace(/^.*uploads\//, 'uploads/');
        });
        res.status(200).json({ success: true, data: uploadedPaths });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.uploadMultipleImages = uploadMultipleImages;
const generateAIImage = async (req, res) => {
    try {
        const { prompt, productName } = req.body;
        if (!prompt)
            return res.status(400).json({ success: false, error: 'Prompt is required' });
        console.log(`[AI] Generating image for: ${productName}`);
        // Mock response for now
        res.status(200).json({
            success: true,
            url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop', // Stock pallet image
            message: 'AI image generated (Demo Mode)'
        });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.generateAIImage = generateAIImage;
