import { Cell, Pie, PieChart as RePieChart, ResponsiveContainer, Tooltip } from "recharts";

export function PieChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <RePieChart>
        <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1c2333", borderRadius: 8 }} />
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} innerRadius={56} paddingAngle={4}>
          {data.map((item) => (
            <Cell key={item.name} fill={item.color} />
          ))}
        </Pie>
      </RePieChart>
    </ResponsiveContainer>
  );
}
