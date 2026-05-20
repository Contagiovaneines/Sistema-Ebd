import { Coins, HandCoins, WalletCards } from "lucide-react";
import { BarChart } from "../../components/charts/BarChart";
import { StatCard } from "../../components/ui/StatCard";
import { rooms, roomFinance, weeklyMetrics } from "../../lib/demoData";
import { currency } from "../../lib/format";

export default function Finance() {
  const totals = rooms.reduce(
    (acc, room) => {
      const finance = roomFinance(room.id);
      return { offering: acc.offering + finance.offering, tithe: acc.tithe + finance.tithe };
    },
    { offering: 0, tithe: 0 },
  );
  const total = totals.offering + totals.tithe;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Finanças</h1>
        <p className="text-sm text-[#94a3b8]">Ofertas e dízimos registrados nas chamadas.</p>
      </div>
      <section className="grid gap-3 md:grid-cols-3">
        <StatCard title="Total ofertas" value={currency(totals.offering)} icon={<HandCoins size={20} />} tone="blue" />
        <StatCard title="Total dízimos" value={currency(totals.tithe)} icon={<WalletCards size={20} />} tone="green" />
        <StatCard title="Total geral" value={currency(total)} icon={<Coins size={20} />} />
      </section>
      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <h2 className="mb-4 text-lg font-extrabold">Por mês</h2>
        <BarChart data={weeklyMetrics} finance />
      </section>
      <section className="rounded-xl border border-[#1c2333] bg-[#0d1117]/95 p-4">
        <h2 className="mb-4 text-lg font-extrabold">Participação por sala</h2>
        <div className="space-y-4">
          {rooms.map((room) => {
            const value = roomFinance(room.id).offering + roomFinance(room.id).tithe;
            return (
              <div key={room.id}>
                <div className="mb-2 flex justify-between text-sm font-bold"><span>{room.name}</span><span>{currency(value)}</span></div>
                <div className="h-3 overflow-hidden rounded-full bg-[#07090f]"><div className="h-full rounded-full" style={{ width: `${(value / total) * 100}%`, backgroundColor: room.color }} /></div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
