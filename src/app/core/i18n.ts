import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export type Lang = 'ml' | 'en';

/** A piece of text in both languages. */
export interface Text {
  en: string;
  ml: string;
}

const STORAGE_KEY = 'cherukunnu.lang';

function readSaved(): Lang | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'ml' ? saved : null;
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly document = inject(DOCUMENT);

  /** Malayalam first: most people who use the site live in the village. */
  readonly lang = signal<Lang>(readSaved() ?? 'ml');

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.document.documentElement.lang = lang;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Private mode: the choice just won't be remembered.
      }
    });
  }

  t(text: Text): string {
    return text[this.lang()];
  }

  toggle(): void {
    this.lang.update((lang) => (lang === 'ml' ? 'en' : 'ml'));
  }
}

/** Shorthand for writing content: tx('English', 'മലയാളം'). */
export const tx = (en: string, ml: string): Text => ({ en, ml });
