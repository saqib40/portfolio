import BookIcon from './icons/book-icon';
import { mediumPosts, type MediumPost } from '@/data/medium-posts';
import { ArrowUpRight } from 'lucide-react';

function BlogCard({ post }: { post: MediumPost }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/30 px-4 py-3 transition-all hover:border-zinc-300 hover:bg-zinc-50 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/70"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <BookIcon className="shrink-0 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors" />
        <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100 truncate">
          {post.title}
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="font-mono text-[11px] text-zinc-500 hidden sm:inline">
          {post.publishedDate}
        </span>
        <ArrowUpRight className="w-4 h-4 text-zinc-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
      </div>
    </a>
  );
}

function BlogSection() {
  return (
    <section className="flex flex-col gap-y-4 text-zinc-900 dark:text-zinc-100 w-full">
      <div className="space-y-1">
        <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-tight">
          Blogs
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          I write comedy sketches sometimes
        </p>
      </div>

      {mediumPosts.length > 0 ? (
        <div className="flex flex-col w-full gap-y-2.5">
          {mediumPosts.map((post, index) => (
            <BlogCard key={index} post={post} />
          ))}
          <a
            href="https://medium.com/@hussainsakib44"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors pt-1 text-xs font-mono underline decoration-zinc-300 dark:decoration-zinc-700 decoration-dotted underline-offset-4 w-fit"
          >
            View all posts on Medium →
          </a>
        </div>
      ) : (
        <div className="text-zinc-600 dark:text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg p-6 text-center text-sm">
          Coming soon—check my{' '}
          <a
            href="https://medium.com/@hussainsakib44"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Medium
          </a>{' '}
          for updates.
        </div>
      )}
    </section>
  );
}

export default BlogSection;
