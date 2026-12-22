import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { formatPhone } from '../content/services';
import { I18n } from '../core/i18n';
import { ui } from '../core/ui-text';
import { Icon } from './icon';

@Component({
  selector: 'app-call-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <a
      class="call"
      [class.call--urgent]="urgent()"
      [href]="'tel:' + phone()"
      [attr.aria-label]="i18n.t(ui.call) + ' ' + label()"
    >
      <app-icon name="phone" />
      <span>{{ display() }}</span>
    </a>
  `,
})
export class CallButton {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  readonly phone = input.required<string>();
  readonly urgent = input(false);
  protected readonly display = computed(() => formatPhone(this.phone()));
  /** Spaced digits so screen readers read the number, not "two thousand…". */
  protected readonly label = computed(() => this.phone().split('').join(' '));
}
