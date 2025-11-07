import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@prisma/client";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";

const prisma = new PrismaClient();

async function generateUniqueUsername(email: string) {
  const baseUsername = email.split("@")[0];
  let username = baseUsername;
  let exists = await prisma.user.findUnique({ where: { username } });

  while (exists) {
    const randomNum = Math.floor(Math.random() * 1000);
    username = `${baseUsername}${randomNum}`;
    exists = await prisma.user.findUnique({ where: { username } });
  }

  return username;
}

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
  user: {
    additionalFields: {
      username: {
        type: "string",
        input: true,
      },
      displayUsername: {
        type: "string",
      },
      publicEmail: {
        type: "string",
        input: true,
      },
      twitter: {
        type: "string",
        input: true,
      },
      linkedin: {
        type: "string",
        input: true,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user, ctx) => {
          const data: any = { ...user };

          if (!data.username && !data.displayUsername && data.email) {
            data.username = await generateUniqueUsername(data.email);
            data.displayUsername = data.username;
          }

          // Asegurar que publicEmail tenga el mismo valor que email
          if (!data.publicEmail && data.email) {
            data.publicEmail = data.email;
          }

          return { data };
        },
      },
    },
  },
  callbacks: {
    async session({
      session,
      user,
    }: {
      session: { user?: Record<string, unknown> };
      user: {
        id: string;
        username: string;
        displayUsername: string;
        publicEmail: string;
        twitter: string;
        linkedin: string;
      };
    }) {
      session.user = {
        ...session.user,
        id: user.id,
        username: user.username,
        displayUsername: user.displayUsername,
        publicEmail: user.publicEmail,
        twitter: user.twitter,
        linkedin: user.linkedin,
      };
      return session;
    },
  },
  plugins: [username(), nextCookies()],
});
