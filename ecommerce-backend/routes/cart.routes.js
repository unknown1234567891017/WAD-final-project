const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateCartItem, removeFromCart, clearCart } = require('../controllers/cart.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.use(protect, authorize('customer')); // All cart routes: customers only

router.get('/',                      getCart);
router.post('/add',                  addToCart);
router.put('/update',                updateCartItem);
router.delete('/remove/:productId',  removeFromCart);
router.delete('/clear',              clearCart);

module.exports = router;
