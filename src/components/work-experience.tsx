import { Briefcase } from 'lucide-react';
import { experiences } from '@/data';

function WorkExperience() {
  return (
    <section className="flex flex-col gap-y-4 text-zinc-900 dark:text-zinc-100 w-full">
      <div className="space-y-1">
        <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-tight">
          Work Experience
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          All my professional experiences as a software engineer
        </p>
      </div>
      <div className="space-y-3">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 px-4 py-4"
          >
            <div className="flex items-start gap-3">
              <Briefcase className="w-4 h-4 mt-1 shrink-0 text-zinc-400" />
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="font-medium text-[15px] tracking-tight text-zinc-950 dark:text-zinc-50">
                    {exp.company}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500">
                    {exp.location}
                  </p>
                </div>
                {exp.roles.map((role) => (
                  <div
                    key={role.position}
                    className="flex flex-wrap items-baseline justify-between gap-x-2"
                  >
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {role.position}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-500">
                      {role.startDate} – {role.endDate}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <ul className="list-disc list-outside pl-5 space-y-1.5 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              {exp.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 font-mono text-[11px]">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded px-1.5 py-0.5 bg-zinc-100/80 dark:bg-zinc-900/90 text-zinc-600 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WorkExperience;
