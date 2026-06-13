export default function ArchitectureNotes() {
  const items = [
    { name: "TaskForm", desc: "Handles title, priority inputs, and validation." },
    { name: "TaskStats", desc: "Shows computed task counts from Redux state." },
    { name: "FilterTabs", desc: "Controls the current filter (All / Pending / Done)." },
    { name: "TaskBoard", desc: "Displays the filtered task list with empty states." },
    { name: "TaskCard", desc: "Renders one task and handles status toggle." },
    { name: "Redux taskSlice", desc: "Stores tasks, filter, and reducer actions." },
    { name: "Persistence layer", desc: "redux-persist saves Redux state to localStorage." },
  ];

  return (
    <section className="bg-white rounded-xl border border-clinical-100 p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-clinical-800 uppercase tracking-wide mb-3">
        How the app is structured
      </h2>
      <dl className="space-y-2">
        {items.map((i) => (
          <div key={i.name}>
            <dt className="text-xs font-semibold text-gray-700">{i.name}</dt>
            <dd className="text-[11px] text-gray-500">{i.desc}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
