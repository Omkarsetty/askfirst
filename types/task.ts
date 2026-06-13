export interface Task {
  id: string;
  title: string;
  priority: "Low" | "Medium" | "High";
  status: "pending" | "done";
  createdAt: number;
}

export type FilterType = "All" | "Pending" | "Done";
