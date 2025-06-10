import NextAuth from "next-auth";

declare module "next-auth" {
    interface Session {
        accessToken?: string;
        idToken?: string;
        user: {
            id?: string;
            name?: string;
            email?: string;
            image?: string;
        };
    }

    interface JWT {
        accessToken?: string;
        idToken?: string;
    }
}
