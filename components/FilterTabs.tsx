"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { setFilter } from "@/store/taskSlice";
import type { FilterType } from "@/types/task";

const filters: FilterType[] = ["All", "Pending", "Done"];

export default function FilterTabs() {
  const dispatch = useDispatch();
  const active = useSelector((s: RootState) => s.tasks.filter);

  return (
    <div className="inline-flex rounded-lg bg-gray-100 p-1" role="tablist" aria-label="Task filter">
      {filters.map((f) => (
        <button
          key={f}
          role="tab"
          aria-selected={active === f}
          onClick={() => dispatch(setFilter(f))}
          className={`px-4 py-1.5 rounded-md text-xs font-medium transition ${
            active === f
              ? "bg-white text-clinical-700 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
