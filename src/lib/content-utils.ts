/**
 * Content utilities for extracting structured data from markdown.
 * These run on both server and client — NO "use client" directive.
 */

/**
 * Extract FAQ Q&A pairs from markdown content.
 * Looks for ## FAQ or ## Perguntas Frequentes sections with ### sub-headings.
 */
export function extractFAQFromMarkdown(content: string): Array<{ question: string; answer: string }> {
  const faqMatch = content.match(/##\s*(FAQ|Perguntas Frequentes|Dúvidas Frequentes)([\s\S]*?)(?=\n##\s[^#]|$)/i);
  if (!faqMatch) return [];

  const faqSection = faqMatch[2];
  const pairs: Array<{ question: string; answer: string }> = [];
  const qaParts = faqSection.split(/\n###\s+/).filter(Boolean);

  for (const part of qaParts) {
    const lines = part.trim().split('\n');
    const question = lines[0]?.replace(/\*\*/g, '').trim();
    const answer = lines.slice(1).join(' ').replace(/[#*`]/g, '').trim();
    if (question && answer) {
      pairs.push({ question, answer });
    }
  }
  return pairs;
}

/**
 * Detect if content starts with a definition pattern.
 * Returns the definition text for the DefinitionBox component.
 */
export function extractDefinition(content: string): string | null {
  const firstParagraph = content.split('\n\n')[0]?.trim();
  if (!firstParagraph) return null;

  const defMatch = firstParagraph.match(/^\*\*([^*]+)\*\*\s+(é|são|consiste|refere-se|trata-se|significa)/i);
  if (defMatch) {
    return firstParagraph.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
  }
  return null;
}
