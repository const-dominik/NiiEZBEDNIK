import NextAuth from "next-auth";

declare module "next-auth" {
    interface Profile {
        login: string;
    }
    interface User {
        isAdmin: boolean;
    }

    interface Session {
        user: User;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        user: {
            isAdmin: boolean;
        };
    }
}
