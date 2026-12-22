import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { festivals, landmarks } from '../content/village';
import { I18n, tx } from '../core/i18n';
import { ui } from '../core/ui-text';
import { CallButton } from '../shared/call-button';

const text = {
  lead: tx(
    'A temple, a church, a mosque and a hospital that people from far away know by name.',
    'ദൂരെയുള്ളവർക്കു പോലും പേരറിയാവുന്ന ക്ഷേത്രവും പള്ളിയും മസ്ജിദും ആശുപത്രിയും.',
  ),
  festivals: tx('Festivals', 'ഉത്സവങ്ങൾ'),
  note: tx(
    'Festival dates follow the Malayalam calendar, so the English dates move a little each year.',
    'ഉത്സവ തീയതികൾ മലയാള മാസപ്രകാരമാണ്; ഇംഗ്ലീഷ് തീയതികൾ ഓരോ വർഷവും അല്പം മാറും.',
  ),
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CallButton],
  template: `
    <header class="page-head wrap">
      <h1>{{ i18n.t(ui.nav.places) }}</h1>
      <p class="page-head__lead">{{ i18n.t(text.lead) }}</p>
    </header>

    <div class="wrap places">
      @for (place of landmarks; track place.id) {
        <article class="place" [id]="place.id">
          <p class="card__kind">{{ i18n.t(place.kind) }}</p>
          <h2>{{ i18n.t(place.name) }}</h2>
          <div class="prose">
            @for (p of place.paragraphs; track $index) {
              <p>{{ i18n.t(p) }}</p>
            }
          </div>
          @if (place.phone) {
            <app-call-button [phone]="place.phone" />
          }
        </article>
      }
    </div>

    <section class="band">
      <div class="wrap">
        <h2 class="section__title">{{ i18n.t(text.festivals) }}</h2>
        <ol class="festivals festivals--full">
          @for (fest of festivals; track fest.name.en) {
            <li class="festival">
              <p class="festival__when">{{ i18n.t(fest.when) }}</p>
              <h3>{{ i18n.t(fest.name) }}</h3>
              <p class="festival__where">{{ i18n.t(fest.where) }}</p>
              <p>{{ i18n.t(fest.about) }}</p>
            </li>
          }
        </ol>
        <p class="muted">{{ i18n.t(text.note) }}</p>
      </div>
    </section>
  `,
})
export default class PlacesPage {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly text = text;
  protected readonly landmarks = landmarks;
  protected readonly festivals = festivals;
}
