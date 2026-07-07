import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import type { LoginResponse } from "@/types/auth";
import { API_BASE_URL, readApiResponse } from "./api";

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        identifier: { label: "Email hoáº·c sá»‘ Ä‘iá»‡n thoáº¡i", type: "text" },
        password: { label: "Máº­t kháº©u", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials.password) {
          return null;
        }

        const response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            identifier: credentials.identifier,
            password: credentials.password,
          }),
        });

        if (!response.ok) {
          return null;
        }

        const data = await readApiResponse<LoginResponse>(response);

        return {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
          role: data.user.role,
          avatarUrl: data.user.avatarUrl,
          isVip: data.user.isVip,
          permissions: data.user.permissions,
          accessToken: data.accessToken,
        };
      },
    }),
    ...(googleClientId && googleClientSecret
      ? [
          GoogleProvider({
            clientId: googleClientId,
            clientSecret: googleClientSecret,
          }),
        ]
      : []),
  ],
  callbacks: {
    async signIn({ account, user }) {
      if (account?.provider !== "google") return true;

      if (!account.id_token) {
        return "/login?error=google";
      }

      const response = await fetch(`${API_BASE_URL}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: account.id_token }),
      });


      if (!response.ok) {
        const errorData = await response.json();
        if (errorData?.code === "GOOGLE_LINK_NOT_ALLOWED") {
          return "/login?error=google&error_code=google_link_not_allowed";
        }
        return "/login?error=google";
      }

      const data = await readApiResponse<LoginResponse>(response);
      user.id = data.user.id;
      user.name = data.user.name;
      user.email = data.user.email;
      user.role = data.user.role;
      user.avatarUrl = data.user.avatarUrl;
      user.isVip = data.user.isVip;
      user.permissions = data.user.permissions;
      user.accessToken = data.accessToken;

      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.avatarUrl = user.avatarUrl;
        token.isVip = user.isVip;
        token.permissions = user.permissions;
        token.accessToken = user.accessToken;
      }

      return token;
    },
    session({ session, token }) {
      if (token.id && token.role) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.avatarUrl = token.avatarUrl;
        session.user.image = token.avatarUrl ?? session.user.image;
        session.user.isVip = Boolean(token.isVip);
        session.user.permissions = token.permissions ?? [];
        session.accessToken = token.accessToken;
      }

      return session;
    },
    redirect({ url, baseUrl }) {
      if (url.startsWith("/")) {
        return `${baseUrl}${url}`;
      }

      if (url.startsWith(baseUrl)) {
        return url;
      }

      return baseUrl;
    },
  },
};

export function getAuthSession() {
  return getServerSession(authOptions);
}
