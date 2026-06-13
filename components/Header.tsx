"use client";

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-clinical-100 sticky top-0 z-30">
      <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-clinical-800 tracking-tight">
            Clary Care Tasks
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Mini clinical task workflow built with Next.js, Redux Toolkit, and localStorage.
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 border border-green-200 text-xs text-green-700 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Saved locally
        </span>
      </div>
    </header>
  );
}
