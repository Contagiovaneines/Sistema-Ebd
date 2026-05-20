import {
  Bar,
  BarChart as ReBarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WeeklyMetric } from "../../types";

export function BarChart({ data, finance = false }: { data: WeeklyMetric[]; finance?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ReBarChart data={data}>
        <CartesianGrid stroke="#1c2333" strokeDasharray="4 4" />
        <XAxis dataKey="week" stroke="#64748b" tickLine={false} />
        <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
        <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1c2333", borderRadius: 8 }} />
        <Legend />
        {finance ? (
          <>
            <Bar dataKey="offering" name="Ofertas" fill="#60a5fa" radius={[8, 8, 0, 0]} />
            <Bar dataKey="tithe" name="Dízimos" fill="#22c55e" radius={[8, 8, 0, 0]} />
          </>
        ) : (
          <>
            <Bar dataKey="presences" name="Presenças" fill="#22c55e" radius={[8, 8, 0, 0]} />
            <Bar dataKey="absences" name="Faltas" fill="#ef4444" radius={[8, 8, 0, 0]} />
          </>
        )}
      </ReBarChart>
    </ResponsiveContainer>
  );
}
