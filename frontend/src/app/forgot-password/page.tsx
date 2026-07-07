import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { getPublicSettings } from "@/features/settings/api";
import { getSystemDisplayName } from "@/features/settings/settings-ui";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  canonical: "/forgot-password",
  title: "Quên mật khẩu",
  description: "Yêu cầu liên kết đặt lại mật khẩu SmartOrder.",
});

export default async function ForgotPasswordPage() {
  const settings = await getPublicSettings().catch(() => null);
  const systemName = getSystemDisplayName(settings);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,var(--accent)_0%,var(--background)_55%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center justify-center">
        <ForgotPasswordForm systemName={systemName} />
      </div>
    </main>
  );
}
