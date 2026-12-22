import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { photos } from '../content/gallery';
import { I18n, tx } from '../core/i18n';
import { ui } from '../core/ui-text';
import { Icon } from '../shared/icon';

const text = {
  lead: tx(
    'Water, fields and everyday life around Cherukunnu.',
    'ചെറുകുന്നിലെ വെള്ളവും വയലും ദൈനംദിന ജീവിതവും.',
  ),
  open: tx('Open photo', 'ചിത്രം തുറക്കുക'),
  prev: tx('Previous photo', 'മുമ്പത്തെ ചിത്രം'),
  next: tx('Next photo', 'അടുത്ത ചിത്രം'),
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    <header class="page-head wrap">
      <h1>{{ i18n.t(ui.nav.gallery) }}</h1>
      <p class="page-head__lead">{{ i18n.t(text.lead) }}</p>
    </header>

    <ul class="wrap gallery">
      @for (photo of photos; track photo.file; let i = $index) {
        <li [id]="photo.file">
          <button
            type="button"
            class="gallery__item"
            (click)="show(i)"
            [attr.aria-label]="i18n.t(text.open) + ': ' + i18n.t(photo.caption)"
          >
            <img
              [src]="'images/thumbs/' + photo.file"
              alt=""
              loading="lazy"
              width="640"
              height="360"
            />
          </button>
          <p class="gallery__caption">{{ i18n.t(photo.caption) }}</p>
        </li>
      }
    </ul>

    <dialog #viewer class="viewer" (close)="current.set(null)" (click)="onBackdrop($event)">
      @if (photo(); as p) {
        <figure>
          <img [src]="'images/' + p.file" [alt]="i18n.t(p.caption)" />
          <figcaption>
            {{ i18n.t(p.caption) }} · {{ current()! + 1 }}/{{ photos.length }}
          </figcaption>
        </figure>
        <button
          type="button"
          class="viewer__btn viewer__btn--prev"
          (click)="step(-1)"
          [attr.aria-label]="i18n.t(text.prev)"
        >
          <app-icon name="prev" />
        </button>
        <button
          type="button"
          class="viewer__btn viewer__btn--next"
          (click)="step(1)"
          [attr.aria-label]="i18n.t(text.next)"
        >
          <app-icon name="next" />
        </button>
        <button
          type="button"
          class="viewer__btn viewer__btn--close"
          (click)="viewer.close()"
          [attr.aria-label]="i18n.t(ui.close)"
        >
          <app-icon name="close" />
        </button>
      }
    </dialog>
  `,
})
export default class GalleryPage {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly text = text;
  protected readonly photos = photos;
  protected readonly current = signal<number | null>(null);
  protected readonly photo = computed(() => {
    const i = this.current();
    return i === null ? null : photos[i];
  });
  private readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');

  /** Opening /gallery#gallery-17.jpg shows that photo straight away. */
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  constructor() {
    effect(() => {
      const i = photos.findIndex((p) => p.file === this.fragment());
      if (i >= 0) queueMicrotask(() => this.show(i));
    });
  }

  protected show(i: number): void {
    this.current.set(i);
    const dialog = this.viewer().nativeElement;
    if (!dialog.open) dialog.showModal();
  }

  protected step(by: number): void {
    const i = this.current();
    if (i !== null) this.current.set((i + by + photos.length) % photos.length);
  }

  protected onKey(event: KeyboardEvent): void {
    if (this.current() === null) return;
    if (event.key === 'ArrowLeft') this.step(-1);
    if (event.key === 'ArrowRight') this.step(1);
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.viewer().nativeElement) this.viewer().nativeElement.close();
  }
}
