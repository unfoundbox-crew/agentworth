// Swaps ./content.generated.json for a per-page payload in the production
// client bundle. See the comment in the virtual module below.
//
// Only the client build is changed: the SSR bundle (used by
// scripts/prerender.mjs to render every route) and `vite dev` keep importing
// the full generated file.
import path from 'node:path';

const VIRTUAL = '\0agentworth:route-content';

export default function routeContent() {
  let clientBuild = false;
  return {
    name: 'agentworth-route-content',
    enforce: 'pre',
    configResolved(config) {
      clientBuild = config.command === 'build' && !config.build.ssr;
    },
    resolveId(source, importer) {
      if (!clientBuild || !importer) return null;
      if (source === './content.generated.json' && path.basename(importer) === 'content.ts') {
        return VIRTUAL;
      }
      return null;
    },
    load(id) {
      if (id !== VIRTUAL) return null;
      return `// Set by the /page-data/*.js script that scripts/prerender.mjs adds to
// every page: only the content that page's route renders. The site has no
// client-side router, so a page never needs another route's content to hydrate.
if (!window.__AW_CONTENT__) {
  throw new Error('__AW_CONTENT__ missing: this page was not written by scripts/prerender.mjs');
}
export default window.__AW_CONTENT__;
`;
    },
  };
}
