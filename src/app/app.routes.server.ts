import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Every page is built ahead of time as plain HTML, so search engines and link
 * previews see the full text. The volunteer page stays browser-only.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'admin', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
