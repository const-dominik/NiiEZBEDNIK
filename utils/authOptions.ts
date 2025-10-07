import type { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";

const clientId = process.env.GITHUB_ID;
const clientSecret = process.env.GITHUB_SECRET;
const admins = process.env.ADMINS;

if (!clientId || !clientSecret || !admins)
    throw new Error("Auth impossible, secretes not found");

const adminNicknames = admins.split(",");

export const authOptions: NextAuthOptions = {
    session: {
        strategy: "jwt",
    },
    providers: [
        GithubProvider({
            clientId: process.env.GITHUB_ID || "",
            clientSecret: process.env.GITHUB_SECRET || "",
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            const login = profile?.login;

            if (login) {
                user.isAdmin = adminNicknames.includes(login)
            }

            return true;
        },

        async jwt({ token, user }) {
            if (user) {
                token.user = user;
            }
            return token;
        },
        async session({ session, token }) {
            if (token.user) {
                session.user.isAdmin = token.user.isAdmin;
            }
            return session;
        },
    },
};
