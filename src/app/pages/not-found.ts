import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n, tx } from '../core/i18n';

const text = {
  title: tx('This page does not exist', 'ഈ പേജ് നിലവിലില്ല'),
  body: tx(
    'The link may be old. Start again from the home page.',
    'ലിങ്ക് പഴയതായിരിക്കാം. ഹോം പേജിൽ നിന്ന് വീണ്ടും തുടങ്ങൂ.',
  ),
  home: tx('Go to the home page', 'ഹോം പേജിലേക്ക്'),
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="page-head wrap not-found">
      <h1>{{ i18n.t(text.title) }}</h1>
      <p class="page-head__lead">{{ i18n.t(text.body) }}</p>
      <a class="button" [routerLink]="i18n.path('/')">{{ i18n.t(text.home) }}</a>
    </section>
  `,
})
export default class NotFoundPage {
  protected readonly i18n = inject(I18n);
  protected readonly text = text;
}
