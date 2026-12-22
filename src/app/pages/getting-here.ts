import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { directionsUrl, mapUrl, routes } from '../content/getting-here';
import { I18n, tx } from '../core/i18n';
import { ui } from '../core/ui-text';
import { Icon } from '../shared/icon';

const text = {
  lead: tx(
    'By train, bus or air: how to reach Cherukunnu.',
    'ട്രെയിനിലോ ബസിലോ വിമാനത്തിലോ: ചെറുകുന്നിൽ എങ്ങനെ എത്താം.',
  ),
  directions: tx('Get directions in Google Maps', 'ഗൂഗിൾ മാപ്‌സിൽ വഴി കാണുക'),
  mapTitle: tx('Map of Cherukunnu', 'ചെറുകുന്നിന്റെ ഭൂപടം'),
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <header class="page-head wrap">
      <h1>{{ i18n.t(ui.nav.gettingHere) }}</h1>
      <p class="page-head__lead">{{ i18n.t(text.lead) }}</p>
    </header>

    <div class="wrap">
      <ul class="routes">
        @for (route of routes; track route.icon) {
          <li class="route">
            <app-icon [name]="route.icon" />
            <h2>{{ i18n.t(route.mode) }}</h2>
            @for (line of route.lines; track $index) {
              <p>{{ i18n.t(line) }}</p>
            }
          </li>
        }
      </ul>

      <div class="map">
        <iframe
          [src]="map"
          [title]="i18n.t(text.mapTitle)"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <a class="button" [href]="directionsUrl" target="_blank" rel="noopener">
        <app-icon name="map" /> {{ i18n.t(text.directions) }}
      </a>
    </div>
  `,
})
export default class GettingHerePage {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly text = text;
  protected readonly routes = routes;
  protected readonly directionsUrl = directionsUrl;
  // A fixed, known Google Maps embed URL, so trusting it is safe.
  protected readonly map = inject(DomSanitizer).bypassSecurityTrustResourceUrl(mapUrl);
}
