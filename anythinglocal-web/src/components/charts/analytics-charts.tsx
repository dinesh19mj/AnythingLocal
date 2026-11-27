"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function TrendAreaChart({
  data,
  dataKey,
  xKey = "name",
}: {
  data: Array<Record<string, string | number>>;
  dataKey: string;
  xKey?: string;
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="emeraldFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00B83F" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#00B83F" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.18} />
          <XAxis dataKey={xKey} tick={{ fontSize: 12 }} strokeOpacity={0.5} />
          <YAxis tick={{ fontSize: 12 }} strokeOpacity={0.5} />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid hsl(var(--border))",
              backgroundColor: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
              fontSize: "12px",
            }}
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke="#00B83F"
            strokeWidth={2.5}
            fill="url(#emeraldFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MetricBarChart({
  data,
  dataKey,
  xKey = "name",
}: {
  data: Array<Record<string, string | number>>;
  dataKey: string;
  xKey?: string;
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.18} />
          <XAxis dataKey={xKey} tick={{ fontSize: 12 }} strokeOpacity={0.5} />
          <YAxis tick={{ fontSize: 12 }} strokeOpacity={0.5} />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid hsl(var(--border))",
              backgroundColor: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
              fontSize: "12px",
            }}
          />
          <Bar dataKey={dataKey} fill="#20C957" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
