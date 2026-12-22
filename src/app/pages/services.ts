import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { administration, colleges, contactGroups, schools } from '../content/services';
import { I18n, tx } from '../core/i18n';
import { ui } from '../core/ui-text';
import { CallButton } from '../shared/call-button';
import { Icon } from '../shared/icon';

const text = {
  lead: tx(
    'Emergency numbers, local offices and schools. Tap a number to call.',
    'അടിയന്തര നമ്പറുകൾ, ഓഫീസുകൾ, സ്കൂളുകൾ. വിളിക്കാൻ നമ്പറിൽ തൊടുക.',
  ),
  search: tx('Search numbers', 'നമ്പറുകൾ തിരയുക'),
  searchHint: tx('Try "hospital", "power" or "police"', '"ആശുപത്രി", "വൈദ്യുതി", "പോലീസ്" എന്ന് തിരയൂ'),
  noMatch: tx('No number matches that. Try another word.', 'അങ്ങനെയൊരു നമ്പറില്ല. മറ്റൊരു വാക്ക് ശ്രമിക്കൂ.'),
  admin: tx('Administration', 'ഭരണം'),
  education: tx('Schools and colleges', 'സ്കൂളുകളും കോളേജുകളും'),
  schools: tx('Schools', 'സ്കൂളുകൾ'),
  colleges: tx('Colleges', 'കോളേജുകൾ'),
  missing: tx(
    'Looking for an auto, a plumber or a shop? Local people list their services on the help board.',
    'ഓട്ടോ, പ്ലംബർ, കട എന്നിവ തേടുകയാണോ? നാട്ടുകാർ സഹായ ബോർഡിൽ അവരുടെ സേവനങ്ങൾ ചേർക്കുന്നു.',
  ),
  toBoard: tx('Go to the help board', 'സഹായ ബോർഡിലേക്ക്'),
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CallButton, Icon, RouterLink],
  template: `
    <header class="page-head wrap">
      <h1>{{ i18n.t(ui.nav.services) }}</h1>
      <p class="page-head__lead">{{ i18n.t(text.lead) }}</p>
    </header>

    <div class="wrap">
      <label class="search">
        <span class="visually-hidden">{{ i18n.t(text.search) }}</span>
        <app-icon name="search" />
        <input
          type="search"
          [placeholder]="i18n.t(text.searchHint)"
          [value]="query()"
          (input)="query.set($any($event.target).value)"
        />
      </label>

      @for (group of groups(); track group.id) {
        <section class="contact-group" [id]="group.id" [class.contact-group--urgent]="group.urgent">
          <h2>{{ i18n.t(group.title) }}</h2>
          <ul class="contacts">
            @for (contact of group.contacts; track contact.name.en) {
              <li class="contact">
                <div>
                  <p class="contact__name">{{ i18n.t(contact.name) }}</p>
                  @if (contact.note) {
                    <p class="contact__note">{{ i18n.t(contact.note) }}</p>
                  }
                </div>
                <div class="contact__phones">
                  @for (phone of contact.phones; track phone) {
                    <app-call-button [phone]="phone" [urgent]="!!group.urgent" />
                  }
                </div>
              </li>
            }
          </ul>
        </section>
      } @empty {
        <p class="empty">{{ i18n.t(text.noMatch) }}</p>
      }

      <aside class="callout">
        <p>{{ i18n.t(text.missing) }}</p>
        <a class="button" [routerLink]="i18n.path('/help')"
          >{{ i18n.t(text.toBoard) }} <app-icon name="arrow"
        /></a>
      </aside>
    </div>

    <section class="band">
      <div class="wrap two-col">
        <div>
          <h2>{{ i18n.t(text.admin) }}</h2>
          <dl class="kv">
            @for (row of administration; track row.label.en) {
              <div>
                <dt>{{ i18n.t(row.label) }}</dt>
                <dd>{{ i18n.t(row.value) }}</dd>
              </div>
            }
          </dl>
        </div>
        <div>
          <h2>{{ i18n.t(text.education) }}</h2>
          <h3>{{ i18n.t(text.schools) }}</h3>
          <ul class="plain-list">
            @for (s of schools; track s.en) {
              <li>{{ i18n.t(s) }}</li>
            }
          </ul>
          <h3>{{ i18n.t(text.colleges) }}</h3>
          <ul class="plain-list">
            @for (c of colleges; track c.en) {
              <li>{{ i18n.t(c) }}</li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export default class ServicesPage {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly text = text;
  protected readonly administration = administration;
  protected readonly schools = schools;
  protected readonly colleges = colleges;
  protected readonly query = signal('');

  /** Matches either language, so "police" and "പോലീസ്" both work. */
  protected readonly groups = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return contactGroups;
    const hit = (s: string) => s.toLowerCase().includes(q);
    return contactGroups
      .map((group) => ({
        ...group,
        contacts: group.contacts.filter(
          (c) =>
            [c.name, c.note, group.title].some((t) => t && (hit(t.en) || hit(t.ml))) ||
            c.phones.some((p) => p.includes(q.replace(/\s/g, ''))),
        ),
      }))
      .filter((group) => group.contacts.length > 0);
  });
}
