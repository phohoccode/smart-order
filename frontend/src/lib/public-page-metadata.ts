import type { Metadata } from "next"

import { getPublicSettings } from "@/features/settings/api"
import { getSystemDisplayName } from "@/features/settings/settings-ui"
import { buildMetadata, defaultSeoDescription } from "@/lib/seo"

export async function getPublicPageMetadata({
  canonical,
  description,
  title,
}: {
  canonical: string
  description: string
  title: string
}): Promise<Metadata> {
  const settings = await getPublicSettings().catch(() => null)
  const systemName = getSystemDisplayName(settings)

  return buildMetadata({
    canonical,
    description: description || settings?.storeDescription?.trim() || defaultSeoDescription,
    title: `${title} | ${systemName}`,
  })
}
