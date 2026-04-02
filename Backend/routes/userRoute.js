import express from 'express';

import {
  login,
  register,
  reVerify,
  verify,
  logout,
  forgotPassword,
  verifyOtp,
  changePassword,
  alluser,        // ✅ make sure exact same name in controller
  getUserById,
  updateUser
} from '../controllers/userController.js';

import { isAdmin, isAuthenticated } from '../middleware/isAuthenticated.js';
import { singleUpload } from '../middleware/multer.js';

const router = express.Router();

// AUTH ROUTES
router.post('/register', register);
router.post('/verify', verify);
router.post('/reverify', reVerify);
router.post('/login', login);
router.post('/logout', isAuthenticated, logout);

// PASSWORD ROUTES
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp/:email', verifyOtp);
router.post('/change-password/:email', changePassword);

// USER ROUTES
router.get('/all-user', isAuthenticated, isAdmin, alluser); // ✅ fixed naming consistency
router.get('/get-user/:userId', getUserById);

// UPDATE PROFILE (WITH IMAGE UPLOAD)
router.put('/update/:id', isAuthenticated, singleUpload, updateUser);

export default router;