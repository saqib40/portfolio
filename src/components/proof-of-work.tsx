import { IconNameType, projects } from '@/data';
import GithubLogoIcon from './icons/github-logo-icon';
import CoffeeIcon from './icons/coffee-icon';
import GithubCalender from './github-calender';
import { ExternalLink, LockKeyhole } from 'lucide-react';

function ProofOfWork() {
  return (
    <div className="flex flex-col gap-y-4 text-black dark:text-white w-full">
      <h2 className="font-bold text-2xl md:text-4xl tracking-tight">
        Proof of Work
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        A few things I have spent an unreasonable amount of time on
      </p>
      <GithubCalender />
      <ProofOfWorkList />
    </div>
  );
}

function getIconFromName(name?: IconNameType) {
  switch (name) {
    case 'github':
      return <GithubLogoIcon />;
    case 'video':
      return <CoffeeIcon />;
    default:
      return <></>;
  }
}

function ProofOfWorkList() {
  return (
    <div className="flex flex-col w-full gap-y-3">
      {projects.map((project) => {
          const icon = getIconFromName(project.icon);
          const content = (
            <>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  {icon}
                  <h3 className="font-bold">{project.name}</h3>
                </div>
                {project.href && (
                  <ExternalLink className="w-4 h-4 shrink-0 text-gray-400 transition-colors group-hover:text-black dark:group-hover:text-white" />
                )}
              </div>
              <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                {project.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-500">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                {project.private && (
                  <span className="flex items-center gap-1">
                    <LockKeyhole className="w-3 h-3" /> Private source
                  </span>
                )}
              </div>
              {project.linkLabel && (
                <span className="text-xs font-medium text-gray-600 underline decoration-dotted underline-offset-4 dark:text-gray-400">
                  {project.linkLabel}
                </span>
              )}
            </>
          );

          if (!project.href) {
          return (
            <div
              key={project.name}
              className="flex w-full flex-col gap-2 rounded-md border-2 border-zinc-100 px-3 py-3 dark:border-zinc-800"
            >
              {content}
            </div>
          );
          }

          return (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full flex-col gap-2 rounded-md border-2 border-zinc-100 px-3 py-3 transition-colors hover:border-zinc-200 hover:bg-gray-50 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/70"
            >
              {content}
            </a>
          );
        })}
    </div>
  );
}

export default ProofOfWork;
