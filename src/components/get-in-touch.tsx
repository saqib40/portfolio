import React from 'react';
import { GithubIcon, Mail, Linkedin, FileText } from 'lucide-react';
import Link from 'next/link';

function GetInTouch() {
  return (
    <div className="flex flex-col gap-y-4 text-zinc-900 dark:text-zinc-100 w-full">
      <div className="text-center space-y-1">
        <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight">
          Get In Touch
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Open to Backend, Cloud, DevTools &amp; AI Engineering roles in
          Bengaluru or remote.
        </p>
      </div>
      <Footer />
    </div>
  );
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
  external?: boolean;
}

const socialLinks: SocialLink[] = [
  {
    icon: <FileText className="w-4 h-4" />,
    href: '/portfolio/saqib-resume.pdf',
    label: 'Resume',
    external: true,
  },
  {
    icon: <GithubIcon className="w-4 h-4" />,
    href: 'https://github.com/saqib40',
    label: 'GitHub',
    external: true,
  },
  {
    icon: <Mail className="w-4 h-4" />,
    href: 'mailto:hussainsakib44@gmail.com',
    label: 'Email',
  },
  {
    icon: <Linkedin className="w-4 h-4" />,
    href: 'https://www.linkedin.com/in/sakib-hussain01/',
    label: 'LinkedIn',
    external: true,
  },
];

function Footer() {
  return (
    <footer>
      <div className="flex justify-center space-x-5">
        {socialLinks.map((link, index) =>
          link.external ? (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 dark:hover:text-zinc-100 hover:text-zinc-900 transition-colors duration-200"
              aria-label={link.label}
              title={link.label}
            >
              {link.icon}
            </a>
          ) : (
            <Link
              key={index}
              href={link.href}
              className="text-zinc-400 dark:hover:text-zinc-100 hover:text-zinc-900 transition-colors duration-200"
              aria-label={link.label}
              title={link.label}
            >
              {link.icon}
            </Link>
          ),
        )}
      </div>
    </footer>
  );
}

export default GetInTouch;
