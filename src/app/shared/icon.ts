import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'phone'
  | 'alert'
  | 'hospital'
  | 'police'
  | 'office'
  | 'hand'
  | 'store'
  | 'train'
  | 'bus'
  | 'plane'
  | 'map'
  | 'arrow'
  | 'close'
  | 'menu'
  | 'search'
  | 'prev'
  | 'next';

/** Small stroke icons drawn for this site, 24×24, using currentColor. */
const PATHS: Record<IconName, string> = {
  phone:
    'M6.6 3.5h2.6l1.3 4-1.9 1.4a12 12 0 0 0 6.5 6.5l1.4-1.9 4 1.3v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z',
  alert: 'M12 3.5 2.8 19.5h18.4L12 3.5Zm0 6v4.5m0 2.8v.2',
  hospital: 'M4 20.5V6.5h16v14M9.5 20.5v-4h5v4M12 9v4.5M9.8 11.2h4.4M2.5 20.5h19',
  police:
    'M12 3 4.5 6v5.5c0 4.4 3.2 8 7.5 9.5 4.3-1.5 7.5-5.1 7.5-9.5V6L12 3Zm0 5.5 1.2 2.5 2.7.3-2 1.8.6 2.7L12 14.5l-2.5 1.3.6-2.7-2-1.8 2.7-.3L12 8.5Z',
  office: 'M3 9.5 12 4l9 5.5M5 9.5v9M9.7 9.5v9m4.6-9v9M19 9.5v9M2.5 20.5h19',
  hand: 'M7.5 12.5V6a1.5 1.5 0 0 1 3 0v5m0-6.5a1.5 1.5 0 0 1 3 0V11m0-5a1.5 1.5 0 0 1 3 0v6m0-3.5a1.5 1.5 0 0 1 3 0v5.5a7 7 0 0 1-7 7h-.8a6 6 0 0 1-4.6-2.2L4 15.5a1.6 1.6 0 0 1 2.4-2l1.1 1.2',
  store:
    'M4 9.5 5.5 4h13L20 9.5a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4 9.5Zm1 2.3v8.7h14v-8.7M10 20.5v-5h4v5',
  train:
    'M7 3.5h10a2 2 0 0 1 2 2v9.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 15V5.5a2 2 0 0 1 2-2ZM5 10.5h14M8.5 14h.1m6.8 0h.1M8 17.5 6 20.5m10-3 2 3',
  bus: 'M6 3.5h12a1.5 1.5 0 0 1 1.5 1.5v12.5H4.5V5A1.5 1.5 0 0 1 6 3.5ZM4.5 11h15M7.5 14.5h.1m8.8 0h.1M7 17.5v2.5m10-2.5v2.5',
  plane:
    'M10.5 13.5 3 11l1.5-1.5 7 .5 4.8-5a2.2 2.2 0 0 1 3.1 3.1l-5 4.8.5 7-1.5 1.5-2.5-7.5-3 3V19l-1.5 1.5L5 17.7 2.6 16.2 4 14.7h2l3-3',
  map: 'm9 4.5-5.5 2v13l5.5-2 6 2 5.5-2v-13l-5.5 2-6-2Zm0 0v13m6-11v13',
  arrow: 'M4.5 12h15m-6-6 6 6-6 6',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  search: 'M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
  prev: 'm14.5 5-7 7 7 7',
  next: 'm9.5 5 7 7-7 7',
};

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', class: 'icon' },
  template: `<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path [attr.d]="d()" />
  </svg>`,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected d = () => PATHS[this.name()];
}
