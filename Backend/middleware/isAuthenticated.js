import jwt from "jsonwebtoken";
import { User } from "../models/usermodel.js";

export const isAuthenticated = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization token is missing or Invalid",
      });
    }

    const token = authHeader.split(" ")[1];

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 🔥 DEBUG LINE
      console.log("DECODED TOKEN:", decoded);

    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({
          success: false,
          message: "The token has expired",
        });
      }

      return res.status(401).json({
        success: false,
        message: "Access token is invalid",
      });
    }

    // 🔥 SAFE USER ID EXTRACT
    const userId = decoded.id || decoded._id;

    // 🔥 DEBUG
    console.log("USER ID FROM TOKEN:", userId);

    const user = await User.findById(userId);

    if (!user) {
      console.log("❌ USER NOT FOUND IN DB");
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("✅ USER FOUND:", user.email);

    req.user = user;
    req.id = user._id;

    next();
  } catch (error) {
    console.log("❌ AUTH ERROR:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({
      message: "Access denied : admins only",
    });
  }
};