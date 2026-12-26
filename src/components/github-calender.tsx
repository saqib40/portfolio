'use client';
import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { Activity } from 'react-github-calendar';

const GitHubCalendar = dynamic(() => import('react-github-calendar'), {
  ssr: false,
  loading: () => <div className="h-[159px] w-full" />,
});

function GithubCalender() {
  const [totalCount, setTotalCount] = useState(0);

  const processContributions = useCallback((contributions: Activity[]) => {
    // Hack to calculate total count after rendering
    setTimeout(() => {
      const total = contributions
        .map((el) => el.count)
        .reduce((acc, curr) => acc + curr, 0);

      setTotalCount(total);
    }, 0);

    return contributions.slice(91, 365);
  }, []);

  return (
    <div className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 p-3.5 overflow-x-auto font-mono">
      <GitHubCalendar
        username="saqib40"
        transformData={processContributions}
        totalCount={totalCount}
        fontSize={11}
      />
    </div>
  );
}

export default GithubCalender;
