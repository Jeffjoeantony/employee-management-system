import type { Request, Response } from "express";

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
  res: Response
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
    res.status(400).json({
      message: error.message,
    });
  }
};

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const validated =
      loginSchema.parse(req.body);

    const result =
      await loginService(validated);

    res.status(200).json(result);

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};