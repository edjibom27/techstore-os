"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SalesDataPoint } from "@/lib/types";
import { formatGHSCompact } from "@/lib/utils";

interface ChartTooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 shadow-lg">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="font-data mt-1 text-sm font-semibold text-foreground">
        {formatGHSCompact(payload[0]?.value ?? 0)}
      </p>
      <p className="font-data text-xs text-success">
        Profit {formatGHSCompact(payload[1]?.value ?? 0)}
      </p>
    </div>
  );
}

export function SalesChart({ data }: { data: SalesDataPoint[] }) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2547D0" stopOpacity={0.16} />
              <stop offset="100%" stopColor="#2547D0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#E4E7EC" strokeDasharray="0" />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#98A2B3", fontSize: 12 }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#98A2B3", fontSize: 12 }}
            tickFormatter={(v) => formatGHSCompact(v)}
            width={70}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#D0D5DD", strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="#2547D0"
            strokeWidth={2.25}
            fill="url(#salesFill)"
            dot={false}
            activeDot={{ r: 4, fill: "#2547D0", strokeWidth: 2, stroke: "#fff" }}
          />
          <Area
            type="monotone"
            dataKey="profit"
            stroke="#12B76A"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            fill="none"
            dot={false}
            activeDot={{ r: 3, fill: "#12B76A", strokeWidth: 2, stroke: "#fff" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
