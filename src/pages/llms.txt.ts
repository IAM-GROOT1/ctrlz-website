import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { faq } from '../data/faq';
import { site } from '../data/site';
import { version } from '../lib/releases';

/**
 * A plain-text summary for tools that read llms.txt. Google Search does not use
 * it. Generated from the same data as the pages, so it cannot drift from them.
 */
export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  const link = (title: string, path: string, note: string) =>
    `- [${title}](${new URL(path, site.url).href}): ${note}`;

  const lines = [
    `# ${site.name} for Windows`,
    '',
    `> ${site.description}`,
    '',
    '"CTRL+Z" here is the app at ctrlz.download, not the undo keyboard shortcut it is named after.',
    '',
    ...(version ? [`- Latest version: ${version.version} (${version.publishedLabel})`] : []),
    '- Platforms: Windows 10 (1809 or newer) and Windows 11',
    `- Price and licence: free, ${site.appLicenseName}`,
    `- Source code: ${site.repo}`,
    '',
    '## Guides',
    '',
    ...guides.map((guide) => link(guide.data.title, `/guides/${guide.id}`, guide.data.description)),
    '',
    '## Pages',
    '',
    link('Download', '/download', 'installer and portable builds, with SHA-256 checksums'),
    link('Docs', '/docs', 'how scanning, installing, and browser backup and restore work'),
    link('Changelog', '/changelog', 'release notes'),
    link("What's coming", '/roadmap', 'what has shipped and what is planned'),
    link('Privacy', '/privacy', 'network requests and what is stored on the PC'),
    link('Support', '/support', 'support the project on Ko-fi, or help for free'),
    '',
    '## Questions and answers',
    '',
    ...faq.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
  ];

  return new Response(`${lines.join('\n').trimEnd()}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
