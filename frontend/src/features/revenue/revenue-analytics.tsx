"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { appToast } from "@/lib/toast";
import { getRevenueSeriesClient } from "./api";
import { RevenueLineChart } from "./revenue-charts";
import type { RevenuePoint, RevenueRange } from "./types";

type Granularity = "daily" | "weekly" | "monthly" | "yearly";

const chartTitles: Record<Granularity, string> = {
  daily: "Doanh thu theo ngày",
  weekly: "Doanh thu theo tuần",
  monthly: "Doanh thu theo tháng",
  yearly: "Doanh thu theo năm",
};

export function RevenueAnalytics({
  daily,
  range,
}: {
  daily: RevenuePoint[];
  range: RevenueRange;
}) {
  const { data: session } = useSession();
  const [granularity, setGranularity] = useState<Granularity>("daily");
  const [series, setSeries] = useState<Partial<Record<Granularity, RevenuePoint[]>>>(
    { daily },
  );
  const [isLoading, setIsLoading] = useState(false);

  async function changeGranularity(nextValue: string) {
    const next = nextValue as Granularity;
    setGranularity(next);

    if (next === "daily" || series[next]) return;

    if (!session?.accessToken) {
      appToast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
      return;
    }

    setIsLoading(true);
    try {
      const data = await getRevenueSeriesClient(
        next,
        range,
        session.accessToken,
      );
      setSeries((current) => ({ ...current, [next]: data }));
    } catch {
      appToast.error("Không thể tải dữ liệu biểu đồ.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Tabs onValueChange={changeGranularity} value={granularity}>
      <TabsList>
        <TabsTrigger value="daily">Hàng ngày</TabsTrigger>
        <TabsTrigger value="weekly">Hàng tuần</TabsTrigger>
        <TabsTrigger value="monthly">Hàng tháng</TabsTrigger>
        <TabsTrigger value="yearly">Theo năm</TabsTrigger>
      </TabsList>
      {(Object.keys(chartTitles) as Granularity[]).map((value) => (
        <TabsContent className="mt-4" key={value} value={value}>
          {isLoading && granularity === value ? (
            <Card>
              <CardContent className="flex h-80 items-center justify-center text-sm text-muted-foreground">
                <Loader2 className="mr-2 size-4 animate-spin" />
                Đang tải dữ liệu biểu đồ...
              </CardContent>
            </Card>
          ) : (
            <RevenueLineChart
              data={series[value] ?? []}
              title={chartTitles[value]}
            />
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
