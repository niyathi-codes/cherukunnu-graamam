import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * The site mark: the five little hills that gave Cherukunnu its name
 * ("cheru" little, "kunnu" hill), sitting on the backwater.
 */
@Component({
  selector: 'app-hills-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', class: 'hills-mark' },
  template: `
    <svg viewBox="0 0 48 40">
      <path
        fill="var(--paddy)"
        d="M2 28c4-7 7-9 10-9s5 3 7 5c2-5 5-9 9-9s7 4 9 9c2-2 4-4 6-4s2.5 3 3 8Z"
      />
      <path
        fill="var(--kayal)"
        d="M10 28c2.5-4 4.5-5.5 7-5.5s4 2 5.5 4c1.5-3 3.5-5 6-5s4.5 2.5 6 6.5Z"
        opacity=".85"
      />
      <path
        stroke="var(--kasavu)"
        stroke-width="2.2"
        stroke-linecap="round"
        fill="none"
        d="M3 32.5h42M8 37h32"
      />
    </svg>
  `,
})
export class HillsMark {}
