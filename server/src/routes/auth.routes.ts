import { Router } from "express";
import { signup, login} from "../controller/auth.controller.ts";
import {  authMiddleware } from "../middleware/auth.middleware.ts";
import {authorize} from "../middleware/role.middleware.ts";
import { authLimiter } from "../middleware/rateLimit.middleware.ts";

const router = Router();

router.post("/signup", signup);

router.post("/login",authLimiter,login);

router.get("/profile",authMiddleware,(req, res) => {
    res.json({
      message:
        "Profile fetched successfully",
      user: (req as any).user,
    });
  }
);

router.get("/admin",authMiddleware,authorize(["admin"]),(req, res) => {
    res.json({
      message: "Welcome admin",
    });
  }
);


export default router;