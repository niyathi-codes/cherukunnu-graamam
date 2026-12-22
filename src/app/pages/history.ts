import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { history, landmarks } from '../content/village';
import { I18n, tx } from '../core/i18n';
import { ui } from '../core/ui-text';
import { Icon } from '../shared/icon';

const text = {
  lead: tx(
    'Kolathiri kings, Tipu Sultan and the British all passed through. Temples, churches and a mosque stand side by side.',
    'കോലത്തിരിമാരും ടിപ്പുവും ബ്രിട്ടീഷുകാരും കടന്നുപോയ മണ്ണ്. ക്ഷേത്രവും പള്ളികളും മസ്ജിദും ഇവിടെ അടുത്തടുത്ത്.',
  ),
  knownFor: tx('Cherukunnu is known for', 'ചെറുകുന്നിന്റെ അടയാളങ്ങൾ'),
  places: tx('Visiting them: places and festivals', 'സന്ദർശിക്കാൻ: സ്ഥലങ്ങളും ഉത്സവങ്ങളും'),
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <header class="page-head wrap">
      <h1>{{ i18n.t(ui.nav.history) }}</h1>
      <p class="page-head__lead">{{ i18n.t(text.lead) }}</p>
    </header>

    <div class="wrap story">
      <figure class="story__figure">
        <img src="images/gallery-15.jpg" alt="" />
      </figure>
      <div class="prose">
        @for (section of history; track section.title.en) {
          <h2>{{ i18n.t(section.title) }}</h2>
          @for (p of section.paragraphs; track $index) {
            <p>{{ i18n.t(p) }}</p>
          }
        }

        <h2>{{ i18n.t(text.knownFor) }}</h2>
        <ul class="known-for">
          @for (place of landmarks; track place.id) {
            <li>
              <a [routerLink]="i18n.path('/places')" [fragment]="place.id">{{
                i18n.t(place.name)
              }}</a>
              <span>{{ i18n.t(place.kind) }}</span>
            </li>
          }
        </ul>
        <a class="text-link" [routerLink]="i18n.path('/places')"
          >{{ i18n.t(text.places) }} <app-icon name="arrow"
        /></a>
      </div>
    </div>
  `,
})
export default class HistoryPage {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly text = text;
  protected readonly history = history;
  protected readonly landmarks = landmarks;
}
