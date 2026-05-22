import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";

import { db } from "../db/index.ts";
import {
  users,
  refreshTokens
} from "../db/index.ts";

export const signupService = async (
  data: {
    name: string;
    email: string;
    password: string;
    role?: "admin" | "hr" | "manager" | "employee" | undefined;
  }
) => {
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, data.email));

  if (existing.length > 0) {
    throw new Error("User already exists");
  }

  const hashedPassword =
    await bcrypt.hash(data.password, 10);

  const created = await db
    .insert(users)
    .values({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role ?? "employee",
    })
    .returning();

  return {
    message: "Signup successful",
    user: created[0],
  };
};

export const loginService = async (
  data: {
    email: string;
    password: string;
  }
) => {
  const found = await db
    .select()
    .from(users)
    .where(eq(users.email, data.email));

  const user = found[0];

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const valid =
    await bcrypt.compare(
      data.password,
      user.password
    );

  if (!valid) {
    throw new Error("Invalid credentials");
  }

  const accessToken = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET!,
    {
      expiresIn: "15m",
    }
  );

  const refreshToken = jwt.sign(
    {
      userId: user.id,
    },
    process.env.REFRESH_SECRET!,
    {
      expiresIn: "7d",
    }
  );

  await db.insert(refreshTokens).values({
    userId: user.id,
    token: refreshToken,
  });

  return {
    message: "Login successful",
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};