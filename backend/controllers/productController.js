const asyncHandler = require('../middleware/asyncHandler');
const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');
const APIFeatures = require('../utils/apiFeatures');

// @desc    Get all products (search, filter, sort, paginate)
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const countFeatures = new APIFeatures(Product.find(), req.query).search().filter();
  const total = await countFeatures.query.clone().countDocuments();

  const features = new APIFeatures(Product.find(), req.query).search().filter().sort().paginate();
  const products = await features.query;

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 12;

  res.json({
    success: true,
    count: products.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    products,
  });
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true }).limit(8);
  res.json({ success: true, products });
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json({ success: true, product });
});

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { name, brand, description, price, discountPrice, category, subCategory, sizes, colors, stock, tags, isFeatured } = req.body;

  let images = [];
  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'shopstream/products' },
          (error, result) => (error ? reject(error) : resolve(result))
        );
        stream.end(file.buffer);
      });
      images.push({ url: uploadResult.secure_url, publicId: uploadResult.public_id });
    }
  }

  const product = await Product.create({
    name,
    brand,
    description,
    price,
    discountPrice: discountPrice || undefined,
    category,
    subCategory,
    sizes: sizes ? (Array.isArray(sizes) ? sizes : sizes.split(',')) : [],
    colors: colors ? (Array.isArray(colors) ? colors : colors.split(',')) : [],
    stock,
    tags: tags ? (Array.isArray(tags) ? tags : tags.split(',')) : [],
    isFeatured: isFeatured === 'true' || isFeatured === true,
    images,
  });

  res.status(201).json({ success: true, product });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const fields = ['name', 'brand', 'description', 'price', 'discountPrice', 'category', 'subCategory', 'stock', 'isFeatured'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) product[f] = req.body[f];
  });
  if (req.body.sizes) product.sizes = Array.isArray(req.body.sizes) ? req.body.sizes : req.body.sizes.split(',');
  if (req.body.colors) product.colors = Array.isArray(req.body.colors) ? req.body.colors : req.body.colors.split(',');
  if (req.body.tags) product.tags = Array.isArray(req.body.tags) ? req.body.tags : req.body.tags.split(',');

  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'shopstream/products' },
          (error, result) => (error ? reject(error) : resolve(result))
        );
        stream.end(file.buffer);
      });
      product.images.push({ url: uploadResult.secure_url, publicId: uploadResult.public_id });
    }
  }

  const updated = await product.save();
  res.json({ success: true, product: updated });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  for (const img of product.images) {
    if (img.publicId) await cloudinary.uploader.destroy(img.publicId).catch(() => {});
  }

  await product.deleteOne();
  res.json({ success: true, message: 'Product removed' });
});

// @desc    Add a review
// @route   POST /api/products/:id/reviews
// @access  Private
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.find((r) => r.user.toString() === req.user._id.toString());
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  const review = { user: req.user._id, name: req.user.name, rating: Number(rating), comment };
  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  product.rating = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;

  await product.save();
  res.status(201).json({ success: true, message: 'Review added' });
});

module.exports = {
  getProducts,
  getFeaturedProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
};
