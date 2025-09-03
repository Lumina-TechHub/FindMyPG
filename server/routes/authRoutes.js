const express=require('express')
const router=express.Router()
const { register, login, me, logout, deleteAccount, updateAccount, sendOtp, verifyOtp } = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', requireAuth, logout);
router.get('/me', requireAuth, me);
router.delete('/me', requireAuth, deleteAccount);
router.patch('/me/:id', requireAuth, updateAccount);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
module.exports = router;
