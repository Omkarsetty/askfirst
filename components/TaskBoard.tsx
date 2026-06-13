"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import TaskCard from "./TaskCard";

export default function TaskBoard() {
  const { tasks, filter } = useSelector((s: RootState) => s.tasks);

  const filtered = tasks.filter((t) => {
    if (filter === "Pending") return t.status === "pending";
    if (filter === "Done") return t.status === "done";
    return true;
  });

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        No care tasks yet. Add your first task.
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        No tasks match this filter.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filtered.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
