export type IconNameType = 'pull-request' | 'video' | 'github';

export interface IProject {
  name: string;
  description: string;
  href?: string;
  linkLabel?: string;
  tags: string[];
  icon?: IconNameType;
  private?: boolean;
}

export const projects: IProject[] = [
  {
    name: 'Nayaab',
    description:
      'A real-time social events app for discovering, hosting, and talking about local meetups in Bangalore.',
    href: 'https://nayaab.app/',
    linkLabel: 'Visit nayaab.app',
    tags: ['React Native', 'PostGIS', 'Socket.IO', 'AWS'],
    private: true,
  },
  {
    name: 'Doraemon',
    description:
      'A CI blast-radius tool that maps imports and runs only the tests affected by a change. Less waiting, more shipping.',
    href: 'https://doraemon.nayaab.app/',
    linkLabel: 'See it live',
    tags: ['TypeScript', 'Neo4j', 'GitHub Actions', 'ASTs'],
    private: true,
  },
  {
    name: 'Tiya',
    description:
      'A local, free LaTeX editor with live PDF preview and installers for Windows, macOS, and Linux.',
    href: 'https://github.com/saqib40/tiya',
    linkLabel: 'View source and downloads',
    tags: ['Tauri', 'Rust', 'React', 'LaTeX'],
    icon: 'github',
  },
  {
    name: 'Fanne Khan',
    description:
      'A local prompt-to-motion-video experiment built around structured generation and trusted render components.',
    href: 'https://github.com/saqib40/fanne-khan',
    linkLabel: 'Follow the experiment',
    tags: ['Remotion', 'Three.js', 'Local AI', 'TypeScript'],
    icon: 'github',
  },
];

interface WorkExperience {
  startDate: string;
  endDate: string;
  company: string;
  position: string;
}

export const experiences: WorkExperience[] = [
  {
    startDate: 'August 2026',
    endDate: 'Present',
    company: 'Waters Corporation',
    position: 'Associate Software Engineer - Cloud',
  },
  {
    startDate: 'July 2025',
    endDate: 'July 2026',
    company: 'Waters Corporation',
    position: 'Software Engineer Intern',
  }
];
