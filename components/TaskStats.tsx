"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

export default function TaskStats() {
  const tasks = useSelector((s: RootState) => s.tasks.tasks);
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  const done = tasks.filter((t) => t.status === "done").length;
  const high = tasks.filter((t) => t.priority === "High").length;

  const stats = [
    { label: "Total", value: total, color: "bg-clinical-50 text-clinical-700 border-clinical-200" },
    { label: "Pending", value: pending, color: "bg-amber-50 text-amber-700 border-amber-200" },
    { label: "Done", value: done, color: "bg-green-50 text-green-700 border-green-200" },
    { label: "High Priority", value: high, color: "bg-rose-50 text-rose-700 border-rose-200" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
      {stats.map((s) => (
        <div key={s.label} className={`rounded-lg border px-3 py-2 text-center ${s.color}`}>
          <p className="text-lg font-bold">{s.value}</p>
          <p className="text-[11px] font-medium">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
