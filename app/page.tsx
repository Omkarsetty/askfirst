"use client";

import Header from "@/components/Header";
import TaskForm from "@/components/TaskForm";
import TaskStats from "@/components/TaskStats";
import FilterTabs from "@/components/FilterTabs";
import TaskBoard from "@/components/TaskBoard";
import InterviewProof from "@/components/InterviewProof";
import ArchitectureNotes from "@/components/ArchitectureNotes";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_260px] gap-5">
          {/* Left panel */}
          <aside className="space-y-4">
            <TaskForm />
          </aside>

          {/* Center panel */}
          <section className="space-y-4">
            <TaskStats />
            <div className="flex items-center justify-between">
              <FilterTabs />
            </div>
            <TaskBoard />
          </section>

          {/* Right panel */}
          <aside className="space-y-4">
            <InterviewProof />
            <ArchitectureNotes />
          </aside>
        </div>
      </main>
    </div>
  );
}
