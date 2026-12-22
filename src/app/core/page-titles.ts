import { DOCUMENT, Injectable, Injector, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import type { PageMeta } from '../app.routes';
import { basePath, I18n, Lang, pathFor } from './i18n';
import { ui } from './ui-text';

export const SITE_URL = 'https://cherukunnu-graamam.vercel.app';
const SHARE_IMAGE = `${SITE_URL}/images/gallery-18.jpg`;
const LOCALE: Record<Lang, string> = { ml: 'ml_IN', en: 'en_IN' };

/**
 * Keeps the page head in step with the route and language: title, description,
 * canonical address, the address of the same page in the other language
 * (hreflang), and link preview tags. Runs while pages are prebuilt too, so the
 * static HTML carries all of it.
 */
@Injectable()
export class PageTitles extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  /**
   * The router needs this title strategy, and I18n needs the router, so I18n
   * is fetched on first use instead of at construction (avoids a DI cycle).
   */
  private readonly injector = inject(Injector);
  private get i18n(): I18n {
    return this.injector.get(I18n);
  }
  private readonly page = signal<{ meta: PageMeta | null; path: string; indexable: boolean }>({
    meta: null,
    path: '/',
    indexable: true,
  });

  constructor() {
    super();
    effect(() => {
      const { meta, path, indexable } = this.page();
      const lang = this.i18n.lang();
      const village = this.i18n.t(ui.village);
      const title = meta ? `${this.i18n.t(meta.title)} | ${village}` : village;
      const description = meta ? this.i18n.t(meta.description) : '';
      const url = SITE_URL + pathFor(lang, path);

      this.title.setTitle(title);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ name: 'robots', content: indexable ? 'index, follow' : 'noindex' });
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ property: 'og:url', content: url });
      this.meta.updateTag({ property: 'og:image', content: SHARE_IMAGE });
      this.meta.updateTag({ property: 'og:type', content: 'website' });
      this.meta.updateTag({ property: 'og:locale', content: LOCALE[lang] });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

      this.setLink('canonical', url);
      this.setLink('alternate', SITE_URL + pathFor('ml', path), 'ml');
      this.setLink('alternate', SITE_URL + pathFor('en', path), 'en');
      this.setLink('alternate', SITE_URL + pathFor('ml', path), 'x-default');
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const path = basePath(snapshot.url.split(/[?#]/)[0]);
    const notFound = route.routeConfig?.path === '**';
    const admin = path.startsWith('/admin');
    this.page.set({
      meta: (route.data as Partial<PageMeta>).title ? (route.data as PageMeta) : null,
      path,
      indexable: !notFound && !admin,
    });
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const head = this.document.head;
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let link = head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
