const express = require('express');
const router = express.Router();
const {
  createProduct, getAllProducts, getProductById,
  updateProduct, deleteProduct, addReview, getMyProducts,
} = require('../controllers/product.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

router.get('/',           getAllProducts);
router.get('/my',         protect, authorize('seller'), getMyProducts);
router.get('/:id',        getProductById);
router.post('/',          protect, authorize('seller'), upload.single('image'), createProduct);
router.put('/:id',        protect, authorize('seller', 'admin'), upload.single('image'), updateProduct);
router.delete('/:id',     protect, authorize('seller', 'admin'), deleteProduct);
router.post('/:id/review',protect, authorize('customer'), addReview);

module.exports = router;
