import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import type { LoginResponse } from "@/types/auth";
import { API_BASE_URL, readApiResponse } from "./api";

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const ACCESS_TOKEN_REFRESH_BUFFER_MS = 60_000;

async function refreshAccessToken(token: {
  accessToken?: string;
  accessTokenExpiresAt?: string;
  authError?: string;
  refreshToken?: string;
}) {
  if (!token.refreshToken) {
    return { ...token, authError: "RefreshAccessTokenError" };
  }

  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: token.refreshToken }),
  });

  if (!response.ok) {
    return {
      ...token,
      accessToken: undefined,
      authError: "RefreshAccessTokenError",
    };
  }

  const data = await readApiResponse<LoginResponse>(response);

  return {
    ...token,
    accessToken: data.accessToken,
    accessTokenExpiresAt: data.accessTokenExpiresAt,
    authError: undefined,
    refreshToken: data.refreshToken,
  };
}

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
        identifier: { label: "Email hoặc số điện thoại", type: "text" },
        password: { label: "Mật khẩu", type: "password" },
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
          accessTokenExpiresAt: data.accessTokenExpiresAt,
          refreshToken: data.refreshToken,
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
        const errorData = (await response.json().catch(() => null)) as
          | Record<string, unknown>
          | null;
        const errorCode =
          getStringProperty(errorData, "code") ??
          getStringProperty(errorData, "errorCode");
        if (errorCode === "GOOGLE_LINK_NOT_ALLOWED") {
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
      user.accessTokenExpiresAt = data.accessTokenExpiresAt;
      user.refreshToken = data.refreshToken;

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.avatarUrl = user.avatarUrl;
        token.isVip = user.isVip;
        token.permissions = user.permissions;
        token.accessToken = user.accessToken;
        token.accessTokenExpiresAt = user.accessTokenExpiresAt;
        token.refreshToken = user.refreshToken;
      }

      const expiresAt = token.accessTokenExpiresAt
        ? new Date(token.accessTokenExpiresAt).getTime()
        : 0;

      if (expiresAt && Date.now() < expiresAt - ACCESS_TOKEN_REFRESH_BUFFER_MS) {
        return token;
      }

      return refreshAccessToken(token);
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
  events: {
    async signOut(message) {
      const token = "token" in message ? message.token : undefined;
      if (!token?.accessToken) return;

      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken: token.refreshToken }),
      }).catch(() => undefined);
    },
  },
};

export function getAuthSession() {
  return getServerSession(authOptions);
}

function getStringProperty(
  source: Record<string, unknown> | null,
  key: string,
) {
  const value = source?.[key];
  return typeof value === "string" ? value : null;
}
