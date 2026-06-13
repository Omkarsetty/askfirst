import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Task, FilterType } from "@/types/task";

interface TaskState {
  tasks: Task[];
  filter: FilterType;
}

const initialState: TaskState = {
  tasks: [],
  filter: "All",
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<{ title: string; priority: Task["priority"] }>) {
      state.tasks.unshift({
        id: crypto.randomUUID(),
        title: action.payload.title,
        priority: action.payload.priority,
        status: "pending",
        createdAt: Date.now(),
      });
    },
    toggleTaskStatus(state, action: PayloadAction<string>) {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.status = task.status === "pending" ? "done" : "pending";
    },
    setFilter(state, action: PayloadAction<FilterType>) {
      state.filter = action.payload;
    },
    clearCompleted(state) {
      state.tasks = state.tasks.filter((t) => t.status !== "done");
    },
  },
});

export const { addTask, toggleTaskStatus, setFilter, clearCompleted } = taskSlice.actions;
export default taskSlice.reducer;
