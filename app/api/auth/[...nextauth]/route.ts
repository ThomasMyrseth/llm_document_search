// app/api/auth/[...nextauth]/route.ts

import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { NextAuthOptions } from "next-auth";
import { Account, Profile, User } from "next-auth";

// Define your NextAuth options
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  callbacks: {
    async signIn({
      user,
      account,
      profile,
    }: {
      user: User;
      account: Account | null;
      profile?: Profile;
    }) {
      const emailDomain = user.email?.split("@")[1];
      if (emailDomain === "company.com") {
        return true; // Allow sign-in if the domain matches
      } else {
        return false; // Reject users from other domains
      }
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };