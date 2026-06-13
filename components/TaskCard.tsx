"use client";

import { useDispatch } from "react-redux";
import { toggleTaskStatus } from "@/store/taskSlice";
import type { Task } from "@/types/task";

const priorityStyles: Record<Task["priority"], string> = {
  Low: "bg-blue-50 text-blue-700 border-blue-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  High: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function TaskCard({ task }: { task: Task }) {
  const dispatch = useDispatch();
  const isDone = task.status === "done";

  return (
    <div className={`rounded-lg border p-3 flex items-start justify-between gap-3 transition ${isDone ? "bg-gray-50 border-gray-200 opacity-70" : "bg-white border-clinical-100"}`}>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${isDone ? "line-through text-gray-400" : "text-gray-800"}`}>
          {task.title}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
          <span className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded border ${priorityStyles[task.priority]}`}>
            {task.priority}
          </span>
          <span className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded border ${isDone ? "bg-green-50 text-green-600 border-green-200" : "bg-yellow-50 text-yellow-700 border-yellow-200"}`}>
            {isDone ? "Done" : "Pending"}
          </span>
          <span className="text-[10px] text-gray-400">
            {new Date(task.createdAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>
      <button
        onClick={() => dispatch(toggleTaskStatus(task.id))}
        aria-label={isDone ? "Reopen task" : "Mark task done"}
        className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-1 ${
          isDone
            ? "bg-lavender-100 text-lavender-400 hover:bg-lavender-200 focus:ring-lavender-300"
            : "bg-green-100 text-green-700 hover:bg-green-200 focus:ring-green-300"
        }`}
      >
        {isDone ? "Reopen" : "Mark done"}
      </button>
    </div>
  );
}
