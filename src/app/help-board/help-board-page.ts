import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { categories, categoryLabel, helpText, PostKind } from '../content/help-board';
import { I18n } from '../core/i18n';
import { CallButton } from '../shared/call-button';
import { HelpBoardApi, NewPost } from './help-board.api';

type SendState = 'idle' | 'sending' | 'sent' | 'failed' | 'limited';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, CallButton, DatePipe],
  template: `
    <header class="page-head wrap">
      <h1>{{ i18n.t(t.title) }}</h1>
      <p class="page-head__lead">{{ i18n.t(t.lead) }}</p>
    </header>

    <div class="wrap board">
      <div class="board__list">
        <div class="tabs" role="tablist">
          @for (k of kinds; track k) {
            <button
              type="button"
              role="tab"
              class="tabs__tab"
              [id]="k === 'offer' ? 'offers' : 'requests'"
              [attr.aria-selected]="kind() === k"
              (click)="kind.set(k)"
            >
              {{ i18n.t(t.tabs[k]) }}
            </button>
          }
        </div>

        <div class="chips" role="group">
          <button
            type="button"
            class="chip"
            [attr.aria-pressed]="category() === null"
            (click)="category.set(null)"
          >
            {{ i18n.t(t.allCategories) }}
          </button>
          @for (c of categories; track c.id) {
            <button
              type="button"
              class="chip"
              [attr.aria-pressed]="category() === c.id"
              (click)="category.set(c.id)"
            >
              {{ i18n.t(c.label) }}
            </button>
          }
        </div>

        @if (board.isLoading() || board.value()?.status === 'later') {
          <p class="empty" aria-live="polite">…</p>
        } @else if (board.error()) {
          <div class="empty">
            <p>{{ i18n.t(t.loadError) }}</p>
            <button type="button" class="button button--quiet" (click)="board.reload()">
              {{ i18n.t(t.retry) }}
            </button>
          </div>
        } @else if (closed()) {
          <p class="notice">{{ i18n.t(t.opening) }}</p>
        } @else {
          <ul class="posts">
            @for (post of posts(); track post.id) {
              <li class="post">
                <p class="card__kind">{{ i18n.t(label(post.category)) }} · {{ post.area }}</p>
                <h2 class="post__title">{{ post.title }}</h2>
                <p class="post__details">{{ post.details }}</p>
                <div class="post__foot">
                  <span class="muted"
                    >{{ post.name }} · {{ i18n.t(t.posted) }}
                    {{ post.createdAt | date: 'd MMM' }}</span
                  >
                  <app-call-button [phone]="post.phone" />
                </div>
              </li>
            } @empty {
              <li class="empty">{{ i18n.t(t.empty[kind()]) }}</li>
            }
          </ul>
        }

        <aside class="rules">
          <h2>{{ i18n.t(t.rules.title) }}</h2>
          <ul>
            @for (rule of t.rules.items; track rule.en) {
              <li>{{ i18n.t(rule) }}</li>
            }
          </ul>
        </aside>
      </div>

      <section class="board__form" aria-labelledby="post-form">
        <h2 id="post-form">{{ i18n.t(t.form.title[form.controls.kind.value]) }}</h2>

        @if (sendState() === 'sent') {
          <div class="notice notice--ok" role="status">
            <p>{{ i18n.t(t.form.sent) }}</p>
            <button type="button" class="button button--quiet" (click)="reset()">
              {{ i18n.t(t.form.another) }}
            </button>
          </div>
        } @else {
          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <fieldset class="segmented">
              <legend>{{ i18n.t(t.form.kind) }}</legend>
              @for (k of kinds; track k) {
                <label
                  ><input type="radio" formControlName="kind" [value]="k" />
                  {{ i18n.t(t.form.title[k]) }}</label
                >
              }
            </fieldset>

            <label class="field">
              <span>{{ i18n.t(t.form.category) }}</span>
              <select formControlName="category">
                @for (c of categories; track c.id) {
                  <option [value]="c.id">{{ i18n.t(c.label) }}</option>
                }
              </select>
            </label>

            <label class="field">
              <span>{{ i18n.t(t.form.heading[form.controls.kind.value]) }}</span>
              <input
                formControlName="title"
                maxlength="80"
                [placeholder]="i18n.t(t.form.headingHint[form.controls.kind.value])"
                [attr.aria-invalid]="showError('title')"
              />
              @if (showError('title')) {
                <small class="field__error">{{ i18n.t(t.form.required) }}</small>
              }
            </label>

            <label class="field">
              <span>{{ i18n.t(t.form.details) }}</span>
              <textarea formControlName="details" rows="4" maxlength="500"></textarea>
            </label>

            <label class="field">
              <span>{{ i18n.t(t.form.area) }}</span>
              <input
                formControlName="area"
                maxlength="40"
                [placeholder]="i18n.t(t.form.areaHint)"
                [attr.aria-invalid]="showError('area')"
              />
              @if (showError('area')) {
                <small class="field__error">{{ i18n.t(t.form.required) }}</small>
              }
            </label>

            <div class="field-row">
              <label class="field">
                <span>{{ i18n.t(t.form.name) }}</span>
                <input
                  formControlName="name"
                  maxlength="40"
                  autocomplete="name"
                  [attr.aria-invalid]="showError('name')"
                />
                @if (showError('name')) {
                  <small class="field__error">{{ i18n.t(t.form.required) }}</small>
                }
              </label>
              <label class="field">
                <span>{{ i18n.t(t.form.phone) }}</span>
                <input
                  formControlName="phone"
                  inputmode="tel"
                  autocomplete="tel"
                  maxlength="14"
                  [attr.aria-invalid]="showError('phone')"
                  aria-describedby="phone-hint"
                />
                <small id="phone-hint" [class.field__error]="showError('phone')">
                  {{ i18n.t(showError('phone') ? t.form.badPhone : t.form.phoneHint) }}
                </small>
              </label>
            </div>

            <!-- Hidden from people; bots that fill every field get filtered out. -->
            <label class="visually-hidden" aria-hidden="true">
              Website <input formControlName="website" tabindex="-1" autocomplete="off" />
            </label>

            <label class="check">
              <input
                type="checkbox"
                formControlName="consent"
                [attr.aria-invalid]="showError('consent')"
              />
              <span>{{ i18n.t(t.form.consent) }}</span>
            </label>
            @if (showError('consent')) {
              <small class="field__error">{{ i18n.t(t.form.needConsent) }}</small>
            }

            @if (sendState() === 'failed' || sendState() === 'limited') {
              <p class="field__error" role="alert">
                {{ i18n.t(sendState() === 'limited' ? t.form.tooMany : t.form.failed) }}
              </p>
            }
            @if (closed()) {
              <p class="muted">{{ i18n.t(t.form.closed) }}</p>
            }
            <button type="submit" class="button" [disabled]="closed() || sendState() === 'sending'">
              {{ i18n.t(sendState() === 'sending' ? t.form.sending : t.form.submit) }}
            </button>
          </form>
        }
      </section>
    </div>
  `,
})
export default class HelpBoardPage {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(HelpBoardApi);
  protected readonly t = helpText;
  protected readonly categories = categories;
  protected readonly kinds: PostKind[] = ['request', 'offer'];
  protected readonly label = categoryLabel;

  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  protected readonly kind = signal<PostKind>(this.fragment() === 'offers' ? 'offer' : 'request');
  protected readonly category = signal<string | null>(null);

  protected readonly board = rxResource({
    params: () => this.kind(),
    stream: ({ params }) => this.api.list(params),
  });

  protected readonly closed = computed(() => this.board.value()?.status === 'closed');
  protected readonly posts = computed(() => {
    const state = this.board.value();
    if (state?.status !== 'open') return [];
    const category = this.category();
    return category ? state.posts.filter((p) => p.category === category) : state.posts;
  });

  protected readonly sendState = signal<SendState>('idle');
  private readonly submitted = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    kind: ['request' as PostKind],
    category: ['repairs'],
    title: ['', [Validators.required, Validators.maxLength(80)]],
    details: ['', Validators.maxLength(500)],
    area: ['', [Validators.required, Validators.maxLength(40)]],
    name: ['', [Validators.required, Validators.maxLength(40)]],
    phone: ['', [Validators.required, Validators.pattern(/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/)]],
    website: [''],
    consent: [false, Validators.requiredTrue],
  });

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected submit(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.closed()) return;
    const value = this.form.getRawValue();
    const post: NewPost = {
      ...value,
      title: value.title.trim(),
      details: value.details.trim(),
      area: value.area.trim(),
      name: value.name.trim(),
      phone: value.phone.replace(/\D/g, '').slice(-10),
      consent: true,
    };
    this.sendState.set('sending');
    this.api.create(post).subscribe({
      next: () => this.sendState.set('sent'),
      error: (e: { status?: number }) =>
        this.sendState.set(e.status === 429 ? 'limited' : 'failed'),
    });
  }

  protected reset(): void {
    this.form.reset();
    this.submitted.set(false);
    this.sendState.set('idle');
  }
}
