const express = require('express');
const router = express.Router();
const { getAllUsers, toggleUserApproval, deleteUser, getSalesReport } = require('../controllers/admin.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

router.use(protect, authorize('admin')); // All admin routes protected

router.get('/users',              getAllUsers);
router.put('/users/:id/approve',  toggleUserApproval);
router.delete('/users/:id',       deleteUser);
router.get('/reports',            getSalesReport);

module.exports = router;
