import path from 'path';
import { defineStackbitConfig } from '@stackbit/types';
import { SanityContentSource } from '@stackbit/cms-sanity';
import { allModelExtensions } from './.stackbit/models';

export default defineStackbitConfig({
    stackbitVersion: '~0.7.0',
    nodeVersion: '20',
    import: {
        type: 'sanity',
        contentFile: 'sanity-export/export.tar.gz',
        sanityStudioPath: 'studio',
        deployStudio: true,
        deployGraphql: false,
        projectIdEnvVar: 'SANITY_PROJECT_ID',
        datasetEnvVar: 'SANITY_DATASET',
        tokenEnvVar: 'SANITY_TOKEN'
    },
    ssgName: 'custom',
    devCommand: 'node_modules/.bin/astro dev --port {PORT} --hostname 127.0.0.1',
    experimental: {
        ssg: {
            name: 'Astro',
            logPatterns: {
                up: ['is ready', 'astro']
            },
            directRoutes: {
                'socket.io': 'socket.io'
            },
            passthrough: ['/vite-hmr/**']
        }
    },
    contentSources: [
        new SanityContentSource({
            rootPath: __dirname,
            studioPath: path.join(__dirname, 'studio'),
            studioUrl: '',
            projectId: process.env.SANITY_PROJECT_ID!,
            token: process.env.SANITY_TOKEN!,
            dataset: process.env.SANITY_DATASET || 'production'
        })
    ],
modelExtensions: [
    // 1. page models, og:
    ...allModelExtensions,

    // marking Sanity document types that should be treated as pages.
    // nb: use the *actual* Sanity schema names here.
    { name: 'Page', type: 'page', urlPath: '/{slug}' },
    { name: 'Post', type: 'page', urlPath: '/blog/{slug}' }
  ],

  
  // (2. optional) Connect page models to page URLs. To allow content editors to navigate editable pages, either specify the urlPath for each page model if a page URL can be derived statically or implement the siteMap function in your stackbit.config.ts to fully customize the URLs.
  // if urlPath is enough (and matches how Astro routes pages), delete this later.
  /*
  siteMap: ({ documents, models }) => {
    const pageModels = models.filter((m) => m.type === 'page');

    return documents
      .filter((d) => pageModels.some((m) => m.name === d.modelName))
      .map((document) => {
        const urlModel = (() => {
          switch (document.modelName) {
            case 'Page':
              return 'otherPage';
            case 'Post':
              return 'otherBlog';
            default:
              return null;
          }
        })();

        if (!urlModel) return null;

        return {
          stableId: document.id,
          urlPath: `/${urlModel}/${document.id}`,
          document,
          isHomePage: false
        } as SiteMapEntry;
      })
      .filter(Boolean) as SiteMapEntry[];
  }
  */
});
