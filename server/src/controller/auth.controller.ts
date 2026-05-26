import type { Request, Response, NextFunction } from "express";

import {
  signupSchema,
  loginSchema
} from "../models/auth.models.ts";

import {
  signupService,
  loginService
} from "../services/auth.service.ts";

export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validated =
      signupSchema.parse(req.body);

    const result =
      await signupService({
        name: validated.name,
        email: validated.email,
        password: validated.password,
        role: validated.role,
      });

    res.status(201).json(result);

  } catch (error: any) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validated =
      loginSchema.parse(req.body);

    const result =
      await loginService(validated);

    res.status(200).json(result);

  } catch (error: any) {
    next(error);
  }
};