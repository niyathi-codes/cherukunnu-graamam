import { Location } from '@angular/common';
import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export type Lang = 'ml' | 'en';

/** A piece of text in both languages. */
export interface Text {
  en: string;
  ml: string;
}

/**
 * Malayalam pages live at /…, English pages at /en/…, so each language has its
 * own address that search engines can find and link to. The address is the
 * single source of truth for the language.
 */
export const langOf = (url: string): Lang => (/^\/en(\/|$|[?#])/.test(url) ? 'en' : 'ml');

/** Strips the language prefix: /en/history → /history, /en → /. */
export const basePath = (url: string): string => url.replace(/^\/en(?=\/|$|[?#])/, '') || '/';

/** Adds the language prefix: /history → /en/history for English. */
export const pathFor = (lang: Lang, path: string): string => {
  const base = basePath(path);
  if (lang === 'ml') return base;
  return base === '/' ? '/en' : `/en${base}`;
};

/** Pages that only exist once, outside the language prefix. */
const UNPREFIXED = /^\/admin(\/|$|[?#])/;

@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);

  readonly lang = signal<Lang>(langOf(inject(Location).path()));

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        if (!UNPREFIXED.test(e.urlAfterRedirects)) this.lang.set(langOf(e.urlAfterRedirects));
      });

    effect(() => {
      this.document.documentElement.lang = this.lang();
    });
  }

  t(text: Text): string {
    return text[this.lang()];
  }

  /** A link to a page in the current language. */
  path(path: string): string {
    return pathFor(this.lang(), path);
  }

  /** The current page in the other language (or the given one). */
  urlIn(lang: Lang): string {
    const url = this.router.url;
    return UNPREFIXED.test(url) ? url : pathFor(lang, url);
  }

  /** Switches language: moves to the other address, or flips in place on /admin. */
  switchTo(lang: Lang): void {
    if (lang === this.lang()) return;
    if (UNPREFIXED.test(this.router.url)) {
      this.lang.set(lang);
    } else {
      void this.router.navigateByUrl(this.urlIn(lang));
    }
  }
}

/** Shorthand for writing content: tx('English', 'മലയാളം'). */
export const tx = (en: string, ml: string): Text => ({ en, ml });
