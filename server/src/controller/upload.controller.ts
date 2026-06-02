import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.ts";
import { db, users } from "../db/index.ts";
import { eq } from "drizzle-orm";

// POST /api/upload/profile-image
export const uploadProfileImage = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided. Use field name: image",
      });
    }

    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Build publicly accessible URL
    const imageUrl = `/uploads/${req.file.filename}`;

    // Persist the profile image URL in the users table
    const updated = await db
      .update(users)
      .set({ profileImage: imageUrl, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        profileImage: users.profileImage,
      });

    if (updated.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully",
      data: updated[0],
    });
  } catch (error: any) {
    next(error);
  }
};