export default function InterviewProof() {
  const badges = [
    "Redux Toolkit slice",
    "Persistent localStorage state",
    "TypeScript task types",
    "Form validation",
    "Conditional rendering",
    "Filter logic",
    "Responsive layout",
    "Accessible labels",
    "Deploy-ready code",
  ];

  return (
    <section className="bg-white rounded-xl border border-clinical-100 p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-clinical-800 uppercase tracking-wide mb-3">
        What this demonstrates
      </h2>
      <div className="flex flex-wrap gap-1.5">
        {badges.map((b) => (
          <span key={b} className="px-2.5 py-1 rounded-md bg-lavender-50 border border-lavender-200 text-[11px] font-medium text-lavender-400">
            {b}
          </span>
        ))}
      </div>
    </section>
  );
}
