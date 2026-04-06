'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import rehypeHighlight from 'rehype-highlight';
// DOMPurify only works in browser — skip sanitization on server (content is already sanitized on save)
const DOMPurify = typeof window !== 'undefined' ? require('dompurify') : { sanitize: (s: string) => s };
import 'highlight.js/styles/github-dark.css';

interface NewsContentProps {
  content: string;
}

function sanitizeUrl(url: string | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim().toLowerCase();
  if (trimmed.startsWith('javascript:') || trimmed.startsWith('data:') || trimmed.startsWith('vbscript:')) {
    return null;
  }
  return DOMPurify.sanitize(url);
}

const PROSE_CLASSES = [
  // Base
  'prose prose-lg dark:prose-invert max-w-none',
  // Paragraphs - generous spacing for readability
  'prose-p:text-ajax-black/70 dark:prose-p:text-ajax-white/70',
  'prose-p:leading-[1.85] prose-p:mb-6',
  'prose-p:text-[1.0625rem]',
  // Headings
  'prose-headings:text-ajax-black dark:prose-headings:text-ajax-white',
  // Links
  'prose-a:text-ajax-purple dark:prose-a:text-ajax-purple/80',
  'prose-a:no-underline hover:prose-a:underline prose-a:font-medium',
  // Bold / Strong - highlighted style
  'prose-strong:text-ajax-black dark:prose-strong:text-ajax-white prose-strong:font-bold',
  // Inline code
  'prose-code:bg-ajax-surface dark:prose-code:bg-ajax-depth',
  'prose-code:px-1.5 prose-code:py-0.5',
  'prose-code:text-ajax-purple dark:prose-code:text-ajax-purple/80',
  'prose-code:text-[0.875em] prose-code:font-medium',
  'prose-code:before:content-none prose-code:after:content-none',
  // Code blocks
  'prose-pre:bg-ajax-black prose-pre:border prose-pre:border-white/10',
  // Lists
  'prose-li:marker:text-ajax-purple dark:prose-li:marker:text-ajax-purple/80',
  'prose-li:my-2 prose-ul:my-6 prose-ol:my-6',
].join(' ');

import { extractDefinition } from '@/lib/content-utils';

export function NewsContent({ content }: NewsContentProps) {
  const definition = extractDefinition(content);

  return (
    <article className={PROSE_CLASSES}>
      {/* Definition Box — GEO: IAs extraem como featured snippet */}
      {definition && (
        <div className="article-summary not-prose mb-8 p-5 bg-ajax-purple/5 dark:bg-ajax-purple/10 border-l-4 border-ajax-purple">
          <p className="text-[10px] font-bold uppercase tracking-wider text-ajax-purple mb-2">Definição</p>
          <p className="text-base text-ajax-black/80 dark:text-ajax-white/80 leading-relaxed">{definition}</p>
        </div>
      )}

      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h2: ({ children }) => (
            <h2 className="relative text-2xl font-bold text-ajax-black dark:text-ajax-white mt-14 mb-6 pb-3 border-b border-ajax-black/15 dark:border-white/15">
              <span className="absolute bottom-[-1px] left-0 w-16 h-[3px] bg-ajax-purple" />
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl font-bold text-ajax-black dark:text-ajax-white mt-10 mb-4 flex items-center gap-3">
              <span className="w-1 h-6 bg-ajax-purple flex-shrink-0" />
              {children}
            </h3>
          ),
          p: ({ children }) => {
            // Check if children contains an img/figure element (ReactMarkdown wraps images in p)
            // <figure> and <figcaption> cannot be inside <p> — unwrap them
            const childArray = Array.isArray(children) ? children : [children];
            const hasBlockChild = childArray.some(
              (child) => typeof child === 'object' && child !== null && 'type' in child &&
                ['img', 'figure', 'div', 'table'].includes((child as any).type || '')
            );
            if (hasBlockChild) {
              return <>{children}</>;
            }
            return (
              <p className="text-[1.0625rem] leading-[1.85] text-ajax-black/70 dark:text-ajax-white/70 mb-6">
                {children}
              </p>
            );
          },
          blockquote: ({ children }) => (
            <blockquote className="relative my-10 ml-0 pl-7 pr-6 py-6 bg-ajax-purple/5 dark:bg-ajax-purple/10 border-l-4 border-ajax-purple not-prose">
              <svg
                className="absolute top-4 right-4 w-10 h-10 text-ajax-purple/20 dark:text-ajax-purple/15"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <div className="relative text-ajax-black/70 dark:text-ajax-white/70 italic font-medium leading-[1.8] text-[1.0625rem] [&>p]:my-0 [&>p]:text-inherit [&>p]:leading-[1.8]">
                {children}
              </div>
            </blockquote>
          ),
          em: ({ children }) => (
            <em className="not-italic text-ajax-purple dark:text-ajax-purple/80 font-medium bg-ajax-purple/5 dark:bg-ajax-purple/10 px-1">
              {children}
            </em>
          ),
          table: ({ children }) => (
            <div className="my-8 overflow-x-auto border border-ajax-black/15 dark:border-white/15 shadow-sm not-prose">
              <table className="w-full text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-ajax-purple/5 dark:bg-ajax-purple/10 border-b border-ajax-black/10 dark:border-white/10">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-ajax-purple dark:text-ajax-purple/80">
              {children}
            </th>
          ),
          tr: ({ children }) => (
            <tr className="border-b border-ajax-black/5 dark:border-white/5 last:border-0 hover:bg-ajax-purple/5 dark:hover:bg-ajax-purple/5 transition-colors">
              {children}
            </tr>
          ),
          td: ({ children }) => (
            <td className="px-4 py-3 text-ajax-black/70 dark:text-ajax-white/70">
              {children}
            </td>
          ),
          hr: () => (
            <hr className="my-12 border-0 h-px bg-gradient-to-r from-transparent via-ajax-purple/30 to-transparent" />
          ),
          ul: ({ children }) => (
            <ul className="my-8 space-y-4 pl-0 list-none not-prose" data-list="ul">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-8 space-y-4 pl-0 list-none not-prose" data-list="ol">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="news-list-item relative text-[1.0625rem] leading-[1.75] text-ajax-black/70 dark:text-ajax-white/70">
              {children}
            </li>
          ),
          img: ({ src, alt }) => {
            const safeSrc = sanitizeUrl(src);
            if (!safeSrc) return null;
            return (
              <span className="block my-10 not-prose">
                <img
                  src={safeSrc}
                  alt={alt || ''}
                  className="w-full shadow-lg"
                  loading="lazy"
                />
                {alt && (
                  <span className="block mt-3 text-center text-sm text-ajax-black/55 dark:text-ajax-white/50 italic">
                    {alt}
                  </span>
                )}
              </span>
            );
          },
          a: ({ href, children }) => {
            const safeHref = sanitizeUrl(href);
            if (!safeHref) return <>{children}</>;
            const isInternal = safeHref.startsWith('/');
            return (
              <a
                href={safeHref}
                target={isInternal ? undefined : '_blank'}
                rel={isInternal ? undefined : 'noopener noreferrer'}
                className="text-ajax-purple dark:text-ajax-purple/80 font-medium hover:underline"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {processAutoLinks(content)}
      </ReactMarkdown>
    </article>
  );
}

/**
 * Internal Linking: replace keyword mentions with markdown links to service pages.
 * Only links the FIRST occurrence of each keyword to avoid over-linking.
 */
function processAutoLinks(content: string): string {
  // Lazy import to avoid circular deps at module level
  const { AUTO_LINK_KEYWORDS } = require('@/config/leadConversion');
  let result = content;
  const linked = new Set<string>();

  for (const { pattern, url, label } of AUTO_LINK_KEYWORDS) {
    if (linked.has(url)) continue; // Only link first keyword per service

    // Don't replace inside existing markdown links, headings, or code blocks
    const safePattern = new RegExp(pattern.source, 'i'); // single match
    const match = result.match(safePattern);

    if (match && match.index !== undefined) {
      // Check we're not inside a markdown link [...] or code block ```
      const before = result.substring(0, match.index);
      const openBrackets = (before.match(/\[/g) || []).length;
      const closeBrackets = (before.match(/\]/g) || []).length;
      const inLink = openBrackets > closeBrackets;
      const inCode = (before.match(/```/g) || []).length % 2 !== 0;

      if (!inLink && !inCode) {
        result = result.substring(0, match.index)
          + `[${match[0]}](${url})`
          + result.substring(match.index + match[0].length);
        linked.add(url);
      }
    }
  }

  return result;
}
