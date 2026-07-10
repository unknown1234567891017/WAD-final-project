const express = require('express');
const router = express.Router();
const { placeOrder, getMyOrders, getOrderById, updateOrderStatus, getAllOrders } = require('../controllers/order.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.post('/',           protect, authorize('customer'), placeOrder);
router.get('/my',          protect, authorize('customer'), getMyOrders);
router.get('/',            protect, authorize('admin'), getAllOrders);
router.get('/:id',         protect, getOrderById);
router.put('/:id/status',  protect, authorize('seller', 'admin'), updateOrderStatus);

module.exports = router;
