import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

import { PublicHeader } from "@/components/layouts/public-header"
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb"
import { PageHeader } from "@/components/shared/page-header"
import { SiteFooter } from "@/components/shared/site-footer"
import { getSystemDisplayName } from "@/features/settings/settings-ui"
import type { PublicSystemSettings } from "@/features/settings/types"

export function PublicPageShell({
  children,
  description,
  icon,
  settings,
  title,
}: {
  children: ReactNode
  description: string
  icon: LucideIcon
  settings?: PublicSystemSettings | null
  title: string
}) {
  const systemName = getSystemDisplayName(settings)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader systemName={systemName} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="space-y-5">
          <AppBreadcrumb
            items={[
              { href: "/", label: "Trang chủ" },
              { label: title },
            ]}
          />
          <PageHeader description={description} icon={icon} title={title} />
          {children}
        </div>
      </main>
      <SiteFooter settings={settings} />
    </div>
  )
}
