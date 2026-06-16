import type { ReactNode } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function PolicyCard({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="leading-7 text-muted-foreground">
        {children}
      </CardContent>
    </Card>
  )
}
