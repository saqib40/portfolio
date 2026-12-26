import { IProject, IconNameType, projects } from '@/data';
import GithubLogoIcon from './icons/github-logo-icon';
import CoffeeIcon from './icons/coffee-icon';
import GithubCalender from './github-calender';
import { ArrowUpRight, LockKeyhole, Play } from 'lucide-react';

function ProofOfWork() {
  return (
    <section className="flex flex-col gap-y-4 text-zinc-900 dark:text-zinc-100 w-full">
      <div className="space-y-1">
        <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-tight">
          Proof of Work
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          A few things I have spent an unreasonable amount of time on
        </p>
      </div>
      <GithubCalender />
      <ProofOfWorkList />
    </section>
  );
}

function getIconFromName(name?: IconNameType) {
  switch (name) {
    case 'github':
      return <GithubLogoIcon />;
    case 'video':
      return <CoffeeIcon />;
    default:
      return null;
  }
}

function ProjectCard({
  project,
  compact = false,
}: {
  project: IProject;
  compact?: boolean;
}) {
  const icon = getIconFromName(project.icon);
  const hasFooterLinks = project.demoHref || (!compact && project.linkLabel);

  return (
    <div className="group flex w-full flex-col gap-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 px-4 py-3.5 transition-all hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/70">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {icon}
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[15px] tracking-tight text-zinc-950 dark:text-zinc-50 hover:underline decoration-zinc-400 underline-offset-4"
            >
              {project.name}
            </a>
          ) : (
            <h3 className="font-medium text-[15px] tracking-tight text-zinc-950 dark:text-zinc-50">
              {project.name}
            </h3>
          )}
          {project.meta && (
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 px-1.5 py-0.5 rounded">
              {project.meta}
            </span>
          )}
        </div>
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name}`}
            className="text-zinc-400 transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        )}
      </div>
      <p className="text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
        {project.description}
      </p>
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded px-1.5 py-0.5 bg-zinc-100/80 dark:bg-zinc-900/90 text-zinc-600 dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
        {project.private && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-zinc-500">
            <LockKeyhole className="w-3 h-3" /> private
          </span>
        )}
      </div>
      {hasFooterLinks && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 font-mono text-[11px]">
          {project.demoHref && (
            <a
              href={project.demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-zinc-900 dark:text-zinc-100 underline decoration-zinc-400/70 dark:decoration-zinc-600 decoration-dotted underline-offset-4 hover:decoration-zinc-900 dark:hover:decoration-zinc-100 transition-colors"
            >
              <Play className="w-3 h-3 fill-current" />
              {project.demoLabel ?? 'Watch demo'}
            </a>
          )}
          {!compact && project.href && project.linkLabel && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 dark:text-zinc-400 underline decoration-zinc-300 dark:decoration-zinc-700 decoration-dotted underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {project.linkLabel}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function ProofOfWorkList() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <div className="flex flex-col w-full gap-y-5">
      <div className="flex flex-col w-full gap-y-3">
        {featured.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>

      {more.length > 0 && (
        <div className="flex flex-col w-full gap-y-2.5 pt-1">
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            Also shipped
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {more.map((project) => (
              <ProjectCard key={project.name} project={project} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProofOfWork;
