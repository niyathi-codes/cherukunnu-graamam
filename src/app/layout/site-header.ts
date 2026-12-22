import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { I18n } from '../core/i18n';
import { ui } from '../core/ui-text';
import { HillsMark } from '../shared/hills-mark';
import { Icon } from '../shared/icon';

export const navLinks = [
  { path: '/', label: ui.nav.home, exact: true },
  { path: '/help', label: ui.nav.help, exact: false },
  { path: '/services', label: ui.nav.services, exact: false },
  { path: '/history', label: ui.nav.history, exact: false },
  { path: '/places', label: ui.nav.places, exact: false },
  { path: '/gallery', label: ui.nav.gallery, exact: false },
  { path: '/getting-here', label: ui.nav.gettingHere, exact: false },
];

@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, HillsMark, Icon],
  template: `
    <header class="site-header">
      <div class="site-header__inner wrap">
        <a [routerLink]="i18n.path('/')" class="brand">
          <app-hills-mark />
          <span class="brand__text">
            <span class="brand__name">{{ i18n.t(ui.village) }}</span>
            <span class="brand__tag">{{ i18n.t(ui.tagline) }}</span>
          </span>
        </a>

        <nav
          class="site-nav"
          [class.site-nav--open]="open()"
          id="site-nav"
          [attr.aria-label]="i18n.t(ui.menu)"
        >
          <ul>
            @for (link of links; track link.path) {
              <li>
                <a
                  [routerLink]="i18n.path(link.path)"
                  routerLinkActive="is-active"
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="{ exact: link.exact }"
                  >{{ i18n.t(link.label) }}</a
                >
              </li>
            }
          </ul>
        </nav>

        <div class="site-header__tools">
          <div
            class="lang-switch"
            role="group"
            [class.lang-switch--ml]="i18n.lang() === 'ml'"
            [attr.aria-label]="i18n.t(ui.language)"
          >
            <span class="lang-switch__knob" aria-hidden="true"></span>
            <a
              lang="en"
              hreflang="en"
              [href]="i18n.urlIn('en')"
              [attr.aria-current]="i18n.lang() === 'en' ? 'true' : null"
              (click)="$event.preventDefault(); i18n.switchTo('en')"
              >English</a
            >
            <a
              lang="ml"
              hreflang="ml"
              [href]="i18n.urlIn('ml')"
              [attr.aria-current]="i18n.lang() === 'ml' ? 'true' : null"
              (click)="$event.preventDefault(); i18n.switchTo('ml')"
              >മലയാളം</a
            >
          </div>
          <button
            type="button"
            class="menu-button"
            (click)="open.set(!open())"
            aria-controls="site-nav"
            [attr.aria-expanded]="open()"
          >
            <app-icon [name]="open() ? 'close' : 'menu'" />
            <span class="visually-hidden">{{ i18n.t(open() ? ui.close : ui.menu) }}</span>
          </button>
        </div>
      </div>
      <div class="kasavu" aria-hidden="true"></div>
    </header>
  `,
})
export class SiteHeader {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly links = navLinks;
  protected readonly open = signal(false);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
  }
}
