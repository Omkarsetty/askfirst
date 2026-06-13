"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "@/store/taskSlice";
import type { Task } from "@/types/task";

export default function TaskForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Medium");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Task title is required.");
      return;
    }
    dispatch(addTask({ title: trimmed, priority }));
    setTitle("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-clinical-100 p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-clinical-800 uppercase tracking-wide mb-4">
        New Task
      </h2>

      <label htmlFor="task-title" className="block text-xs font-medium text-gray-600 mb-1">
        Task title
      </label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(e) => { setTitle(e.target.value); setError(""); }}
        placeholder="e.g. Review patient vitals"
        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinical-300 focus:border-clinical-400 transition"
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}

      <label htmlFor="task-priority" className="block text-xs font-medium text-gray-600 mt-3 mb-1">
        Priority
      </label>
      <select
        id="task-priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value as Task["priority"])}
        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-clinical-300 transition"
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button
        type="submit"
        className="mt-4 w-full py-2.5 rounded-lg bg-clinical-600 text-white text-sm font-medium hover:bg-clinical-700 focus:outline-none focus:ring-2 focus:ring-clinical-400 focus:ring-offset-2 transition"
      >
        Add Task
      </button>

      <p className="text-[11px] text-gray-400 mt-3 text-center">
        Your tasks are stored safely in this browser.
      </p>
    </form>
  );
}
