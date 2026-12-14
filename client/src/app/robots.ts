import { MetadataRoute } from 'next'

/**
 * AI assistants are treated as first-class readers here, not tolerated ones.
 *
 * The `*` rule below already allowed them, but "already allowed by accident" is
 * fragile: one blanket Disallow added later by somebody tidying up would cut the
 * site out of ChatGPT, Claude, Gemini and Perplexity without anybody noticing,
 * because there is no report that tells you it happened. Naming each crawler
 * makes the intent explicit and makes an accidental block obvious in review.
 *
 * Worth being clear about what this does and does not buy. Letting a crawler in
 * is necessary for an assistant to cite the site and does nothing on its own to
 * make it do so. What actually gets a page cited is the same thing that gets it
 * ranked: specific, checkable facts stated plainly in text — "300 micron
 * UV-stabilised film, shrunk at 165-230 °C", not "high-quality shrink wrapping".
 * The work that matters is in the pages, not in this file.
 *
 * Google-Extended is the one to watch: it governs whether content may be used
 * in Gemini and AI Overviews, and it is NOT covered by the Googlebot rule.
 */
const AI_CRAWLERS = [
  'GPTBot',            // OpenAI — ChatGPT training
  'OAI-SearchBot',     // OpenAI — ChatGPT search results
  'ChatGPT-User',      // OpenAI — a user asking ChatGPT to open a page
  'ClaudeBot',         // Anthropic — Claude
  'Claude-User',       // Anthropic — a user asking Claude to open a page
  'Claude-SearchBot',  // Anthropic — Claude search
  'anthropic-ai',      // Anthropic — legacy agent string
  'Google-Extended',   // Google — Gemini and AI Overviews
  'PerplexityBot',     // Perplexity
  'Perplexity-User',   // Perplexity — a user-initiated fetch
  'Applebot-Extended', // Apple Intelligence
  'Bingbot',           // Microsoft — also feeds Copilot
  'Amazonbot',
  'meta-externalagent', // Meta AI
  'cohere-ai',
  'YouBot',
]

export default function robots(): MetadataRoute.Robots {
  // /ppt is an internal file library. Keeping crawlers out matters for
  // bandwidth as much as privacy: an indexed 2 GB deck invites bots to
  // download it on a VPS that is also serving other sites.
  const disallow = ['/admin/', '/ppt', '/ppt/']

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      // The same access, stated per crawler so it cannot be removed by accident.
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/', disallow })),
    ],
    sitemap: 'https://europackindia.com/sitemap.xml',
    host: 'https://europackindia.com',
  }
}
