import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { getPublicSettings } from "@/features/settings/api";
import { getSystemDisplayName } from "@/features/settings/settings-ui";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  canonical: "/reset-password",
  title: "Đặt lại mật khẩu",
  description: "Đặt mật khẩu mới cho tài khoản SmartOrder.",
});

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const [settings, params] = await Promise.all([
    getPublicSettings().catch(() => null),
    searchParams,
  ]);
  const systemName = getSystemDisplayName(settings);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,var(--accent)_0%,var(--background)_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
        <ResetPasswordForm systemName={systemName} token={params.token} />
      </div>
    </main>
  );
}
