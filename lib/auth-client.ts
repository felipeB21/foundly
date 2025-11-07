import { inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
export const { signIn, signUp, signOut, useSession, getSession } =
  createAuthClient({
    plugins: [
      inferAdditionalFields({
        user: {
          username: {
            type: "string",
          },
          publicEmail: {
            type: "string",
          },
          twitter: {
            type: "string",
          },
          linkedin: {
            type: "string",
          },
          displayUsername: {
            type: "string",
          },
        },
      }),
    ],
  });
