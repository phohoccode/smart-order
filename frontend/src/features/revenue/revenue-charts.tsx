'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EmptyState } from '@/components/shared/empty-state';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getLabel, orderStatusLabel, paymentMethodLabel } from '@/constants/labels';
import { formatCurrency } from './summary-cards';
import type { CountPoint, RevenuePoint, TopProduct } from './types';

const palette = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#7c3aed', '#0891b2'];

function hasChartData<T extends { [key: string]: unknown }>(data: T[], key: keyof T) {
  return data.some((item) => Number(item[key] ?? 0) > 0);
}

export function RevenueLineChart({
  data,
  title = 'Xu hướng doanh thu',
}: {
  data: RevenuePoint[];
  title?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {hasChartData(data, 'revenue') ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ left: 8, right: 16, top: 12 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `${Number(value) / 1000}k`} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyState
            title="Chưa có dữ liệu doanh thu"
            description="Các đơn hoàn tất hoặc đã thanh toán sẽ hiển thị tại đây."
          />
        )}
      </CardContent>
    </Card>
  );
}

export function TopProductChart({
  data,
  title = 'Sản phẩm bán chạy',
}: {
  data: TopProduct[];
  title?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {hasChartData(data, 'quantity') ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ left: 8, right: 16, top: 12 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="productName" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value, name) =>
                    name === 'revenue'
                      ? formatCurrency(Number(value))
                      : Number(value).toLocaleString('vi-VN')
                  }
                />
                <Bar dataKey="quantity" fill="#16a34a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyState
            title="Chưa có sản phẩm bán ra"
            description="Sản phẩm đã bán sẽ hiển thị sau khi có đơn đã thanh toán hoặc hoàn tất."
          />
        )}
      </CardContent>
    </Card>
  );
}

export function PaymentMethodChart({ data }: { data: CountPoint[] }) {
  const visible = data
    .filter((item) => item.count > 0)
    .map((item) => ({
      ...item,
      label: getLabel(paymentMethodLabel, item.key, item.label),
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Phương thức thanh toán</CardTitle>
      </CardHeader>
      <CardContent>
        {visible.length ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={visible} dataKey="count" nameKey="label" outerRadius={105} label>
                  {visible.map((entry, index) => (
                    <Cell key={entry.key} fill={palette[index % palette.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => Number(value).toLocaleString('vi-VN')} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyState
            title="Chưa có dữ liệu phương thức thanh toán"
            description="Phương thức thanh toán của đơn hàng sẽ hiển thị tại đây."
          />
        )}
      </CardContent>
    </Card>
  );
}

export function OrderStatusBars({ data }: { data: CountPoint[] }) {
  const visible = data
    .filter((item) => item.count > 0)
    .map((item) => ({
      ...item,
      label: getLabel(orderStatusLabel, item.key, item.label),
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Trạng thái đơn hàng</CardTitle>
      </CardHeader>
      <CardContent>
        {visible.length ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={visible} margin={{ left: 8, right: 16, top: 12 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip formatter={(value) => Number(value).toLocaleString('vi-VN')} />
                <Bar dataKey="count" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <EmptyState
            title="Chưa có dữ liệu trạng thái đơn hàng"
            description="Đơn hàng trong khoảng thời gian đã chọn sẽ hiển thị tại đây."
          />
        )}
      </CardContent>
    </Card>
  );
}

