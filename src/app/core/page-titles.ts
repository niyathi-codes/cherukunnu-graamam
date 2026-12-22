import { Injectable, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18n, Text } from './i18n';
import { ui } from './ui-text';

/** Sets the tab title from the route's `data.title`, in the current language. */
@Injectable()
export class PageTitles extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly i18n = inject(I18n);
  private readonly current = signal<Text | null>(null);

  constructor() {
    super();
    effect(() => {
      const page = this.current();
      const village = this.i18n.t(ui.village);
      this.title.setTitle(page ? `${this.i18n.t(page)} | ${village}` : village);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    this.current.set((route.data['title'] as Text | undefined) ?? null);
  }
}
