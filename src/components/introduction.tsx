import Image from 'next/image';
import React from 'react';
import { FileText, GithubIcon, Linkedin, Mail } from 'lucide-react';

function Introduction() {
  return (
    <div className="flex justify-between items-center gap-6 w-full">
      <div className="flex flex-col gap-y-3">
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 leading-none">
          Saqib Hussain
        </h1>
        <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-md">
          Cloud &amp; systems engineer in Bengaluru. Building dev tools, local AI
          apps, and writing jokes.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <a
            href="/portfolio/saqib-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-zinc-900 dark:text-zinc-100 underline decoration-zinc-400/70 dark:decoration-zinc-600 underline-offset-4 hover:decoration-zinc-900 dark:hover:decoration-zinc-100 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </a>
          <a
            href="https://github.com/saqib40"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sakib-hussain01/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>
          <a
            href="mailto:hussainsakib44@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
        </div>
      </div>
      <div className="shrink-0">
        <Image
          src="https://avatars.githubusercontent.com/u/69750296?v=4"
          alt="Saqib's Photo"
          height={140}
          width={140}
          className="object-cover rounded-full ring-1 ring-zinc-200 dark:ring-zinc-800 w-24 h-24 md:w-32 md:h-32"
        />
      </div>
    </div>
  );
}

export default Introduction;
