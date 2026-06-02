import { Router } from "express";
import { upload } from "../middleware/upload.middleware.ts";
import { uploadProfileImage } from "../controller/upload.controller.ts";
import { authMiddleware } from "../middleware/auth.middleware.ts";

const router = Router();

router.post(
  "/profile-image",
  authMiddleware,
  upload.single("image"),
  uploadProfileImage
);

export default router;