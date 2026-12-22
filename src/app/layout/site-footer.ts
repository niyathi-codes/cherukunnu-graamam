import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../core/i18n';
import { ui } from '../core/ui-text';
import { HillsMark } from '../shared/hills-mark';
import { navLinks } from './site-header';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, HillsMark],
  template: `
    <footer class="site-footer">
      <div class="kasavu" aria-hidden="true"></div>
      <div class="wrap site-footer__inner">
        <div class="site-footer__about">
          <app-hills-mark />
          <p>{{ i18n.t(ui.footer.about) }}</p>
          <a class="site-footer__sos" href="tel:112">{{ i18n.t(ui.footer.emergency) }}</a>
        </div>
        <ul class="site-footer__links">
          @for (link of links; track link.path) {
            <li>
              <a [routerLink]="i18n.path(link.path)">{{ i18n.t(link.label) }}</a>
            </li>
          }
        </ul>
        <p class="site-footer__note">{{ i18n.t(ui.footer.numbersNote) }}</p>
        <p class="site-footer__copy">© {{ year }} {{ i18n.t(ui.village) }}</p>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly links = navLinks;
  protected readonly year = new Date().getFullYear();
}
