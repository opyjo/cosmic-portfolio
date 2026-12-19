import { ShieldCheck, Sparkles, BookOpenCheck } from "lucide-react";

const modules = [
  {
    title: "Creative Play",
    subtitle: "Guided storytelling & problem solving",
    progress: "86%",
    icon: Sparkles,
    tint: "bg-[#114B44]/10 text-[#114B44]",
    bar: "bg-[#114B44]",
  },
  {
    title: "Cyber Safety",
    subtitle: "Privacy, safe browsing & kindness",
    progress: "92%",
    icon: ShieldCheck,
    tint: "bg-[#B45309]/10 text-[#B45309]",
    bar: "bg-[#B45309]",
  },
  {
    title: "Smart Habits",
    subtitle: "Focus routines & curious thinking",
    progress: "74%",
    icon: BookOpenCheck,
    tint: "bg-[#335C67]/10 text-[#335C67]",
    bar: "bg-[#335C67]",
  },
];

export default function SmartTeacherPreview() {
  return (
    <div
      aria-label="Smart Teacher Platform interface preview"
      className="flex h-full w-full items-center justify-center bg-[#F4F2ED] p-5 sm:p-7"
    >
      <div className="w-full max-w-[94%] overflow-hidden rounded-xl border border-[#E2DFD8] bg-white shadow-[0_14px_34px_-18px_rgba(20,20,19,0.22)]">
        <div className="flex items-center justify-between border-b border-[#ECE9E2] px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#114B44]" />
            <span className="text-[11px] font-semibold tracking-tight text-[#171614] sm:text-xs">
              Smart Teacher
            </span>
          </div>
          <div className="hidden items-center gap-3 text-[10px] text-[#78716C] sm:flex">
            <span className="font-medium text-[#114B44]">Modules</span>
            <span>Activities</span>
            <span>Safety Guide</span>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#78716C]">
            Learning Tracks
          </p>
          <p className="mt-0.5 text-sm font-semibold tracking-tight text-[#171614] sm:text-[15px]">
            Fun learning, creativity &amp; cyber safety
          </p>

          <div className="mt-3.5 grid grid-cols-3 gap-2.5 sm:gap-3">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F6] p-2.5 sm:p-3"
                >
                  <div
                    className={`mb-2 inline-flex h-6 w-6 items-center justify-center rounded-md sm:h-7 sm:w-7 ${mod.tint}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <p className="text-[10px] font-semibold leading-tight text-[#171614] sm:text-[11px]">
                    {mod.title}
                  </p>
                  <p className="mt-1 hidden text-[9px] leading-snug text-[#6B6660] sm:block">
                    {mod.subtitle}
                  </p>
                  <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#E7E5E0]">
                    <div
                      className={`h-full rounded-full ${mod.bar}`}
                      style={{ width: mod.progress }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
