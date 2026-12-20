
import express from "express";
import { rateLimit } from "express-rate-limit";
import {
  logoutUser
} from "../controllers/authController.js";
import {
  registerStudent,
  loginStudent,
  loginAdmin,
  getCurrentUser,
  changePassword
} from "../controllers/authController.js";
import {
  registerValidator,
  loginValidator
} from "../validators/authValidator.js";
import {
  forgotPassword,
  resetPassword
} from "../controllers/authController.js";
import {
  forgotPasswordValidator,
  resetPasswordValidator
} from "../validators/authValidator.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

// Limit repeated authentication attempts.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Please try again later."
  }
});
// Logout
router.post("/logout", protect, logoutUser);
// Student registration
router.post(
  "/register",
  authLimiter,
  registerValidator,
  registerStudent
);

// Student login
router.post(
  "/login",
  authLimiter,
  loginValidator,
  loginStudent
);

// Admin login
router.post(
  "/admin/login",
  authLimiter,
  loginValidator,
  loginAdmin
);

// Protected current-user route
router.get("/me", protect, getCurrentUser);
// Change password (student/admin)
router.put(
  "/change-password",
  protect,
  changePassword
);
// Forgot password
router.post(
  "/forgot-password",
  authLimiter,
  forgotPasswordValidator,
  forgotPassword
);

// Reset password
router.post(
  "/reset-password/:token",
  authLimiter,
  resetPasswordValidator,
  resetPassword
);

export default router;
