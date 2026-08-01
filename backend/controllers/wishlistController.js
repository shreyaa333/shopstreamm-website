const asyncHandler = require('../middleware/asyncHandler');
const Wishlist = require('../models/Wishlist');

// @desc    Get wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = asyncHandler(async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');
  if (!wishlist) wishlist = { user: req.user._id, products: [] };
  res.json({ success: true, wishlist });
});

// @desc    Toggle product in wishlist
// @route   POST /api/wishlist/:productId
// @access  Private
const toggleWishlist = asyncHandler(async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user._id, products: [req.params.productId] });
  } else {
    const idx = wishlist.products.findIndex((p) => p.toString() === req.params.productId);
    if (idx > -1) {
      wishlist.products.splice(idx, 1);
    } else {
      wishlist.products.push(req.params.productId);
    }
    await wishlist.save();
  }
  const populated = await wishlist.populate('products');
  res.json({ success: true, wishlist: populated });
});

module.exports = { getWishlist, toggleWishlist };
