import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({

  // Google OAuth Configuration
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],

  // Session Configuration
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
  },

  // Custom Authentication Pages
  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },

  // Administrator Authorization
  callbacks: {
    async signIn({ user, account, profile }) {

      const adminEmail = process.env.ADMIN_EMAIL
        ?.trim()
        .toLowerCase();

      const loginEmail = user.email
        ?.trim()
        .toLowerCase();

      const isGoogle =
        account?.provider === "google";

      const isVerified =
        profile?.email_verified === true;

      const emailMatches = Boolean(
        adminEmail && loginEmail === adminEmail
      );

      const authorized =
        isGoogle && isVerified && emailMatches;

      // Development-only diagnostic logging
      if (process.env.NODE_ENV === "development") {
        console.log("");
        console.log("===== ADMIN LOGIN DEBUG =====");
        console.log("Admin configured:", !!adminEmail);
        console.log("Login email available:", !!loginEmail);
        console.log("Google provider:", isGoogle);
        console.log("Email verified:", isVerified);
        console.log("Email matches:", emailMatches);
        console.log("Access granted:", authorized);
        console.log("=============================");
        console.log("");
      }

      return authorized;
    },
  },
});