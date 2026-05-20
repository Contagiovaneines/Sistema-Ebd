import {
  Area,
  AreaChart as ReAreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WeeklyMetric } from "../../types";

export function AreaChart({ data }: { data: WeeklyMetric[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <ReAreaChart data={data}>
        <defs>
          <linearGradient id="presence" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.65} />
            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#1c2333" strokeDasharray="4 4" />
        <XAxis dataKey="week" stroke="#64748b" tickLine={false} />
        <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
        <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1c2333", borderRadius: 8 }} />
        <Area type="monotone" dataKey="presences" stroke="#f59e0b" fill="url(#presence)" strokeWidth={3} />
      </ReAreaChart>
    </ResponsiveContainer>
  );
}

export function SparkAreaChart({ data, color = "#f59e0b" }: { data: WeeklyMetric[]; color?: string }) {
  const gradientId = `spark-${color.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ReAreaChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.55} />
            <stop offset="95%" stopColor={color} stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <Tooltip
          cursor={{ stroke: "#334155", strokeWidth: 1 }}
          contentStyle={{ background: "#0d1117", border: "1px solid #1c2333", borderRadius: 8 }}
          labelStyle={{ color: "#94a3b8" }}
        />
        <Area type="monotone" dataKey="presences" stroke={color} fill={`url(#${gradientId})`} strokeWidth={3} dot={false} activeDot={{ r: 4, fill: color, stroke: "#07090f", strokeWidth: 2 }} />
      </ReAreaChart>
    </ResponsiveContainer>
  );
}
