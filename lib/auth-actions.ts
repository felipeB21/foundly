"use server";

import { headers } from "next/headers";
import { auth } from "./auth";
import { redirect } from "next/navigation";

import { z } from "zod";
import { refresh } from "next/cache";

const nameSchema = z
  .string()
  .trim()
  .min(1, { message: "Name cannot be empty" })
  .max(50, { message: "Name must be 50 characters or less" })
  .regex(/^[\p{L}\p{M}\p{N}\s.'’-]+$/u, {
    message:
      "Name can only contain letters, numbers, spaces, and .'- characters",
  });

// Public email validation
const emailSchema = z
  .email()
  .trim()
  .min(1, { message: "Public email cannot be empty" });

// Username validation
const usernameSchema = z
  .string()
  .trim()
  .min(3, { message: "Username must be at least 3 characters" })
  .max(30, { message: "Username must be 30 characters or less" })
  .regex(/^[a-zA-Z0-9._-]+$/, {
    message:
      "Username can only contain letters, numbers, dots, underscores and hyphens",
  });

type UserUpdate = {
  name?: string;
  username?: string;
  publicEmail?: string;
  twitter?: string;
  linkedin?: string;
};
export const signInSocial = async (
  provider: "google" | "github",
  callbackURL: string
) => {
  const { url } = await auth.api.signInSocial({
    body: {
      provider,
      callbackURL,
    },
  });

  if (url) {
    redirect(url);
  }
};

export const signOut = async () => {
  await auth.api.signOut({ headers: await headers() });
  refresh();
  redirect("/");
};

export const changeUserSettings = async (data: UserUpdate) => {
  const body: Record<string, string> = {};

  if (data.name !== undefined) {
    const parsed = nameSchema.safeParse(data.name);
    if (!parsed.success)
      throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
    body.name = parsed.data;
  }

  if (data.username !== undefined) {
    const parsed = usernameSchema.safeParse(data.username);
    if (!parsed.success)
      throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
    const available = await auth.api.isUsernameAvailable({
      body: { username: parsed.data },
    });
    if (!available.available) throw new Error("Username is already taken");
    body.username = parsed.data;
  }

  if (data.publicEmail !== undefined) {
    const parsed = emailSchema.safeParse(data.publicEmail);
    if (!parsed.success)
      throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
    body.publicEmail = parsed.data;
  }

  if (data.twitter !== undefined) body.twitter = data.twitter;
  if (data.linkedin !== undefined) body.linkedin = data.linkedin;

  try {
    const result = await auth.api.updateUser({
      body,
      headers: await headers(),
    });
    if (!result) throw new Error("Update failed");
    return result;
  } catch (err: any) {
    if (err.message.includes("Username")) throw err;
    throw new Error("Failed to update settings. Try again later.");
  }
};

export const getSession = async () => {
  const result = await auth.api.getSession({ headers: await headers() });

  return result;
};
