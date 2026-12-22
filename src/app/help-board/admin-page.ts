import { DatePipe } from '@angular/common';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { categoryLabel } from '../content/help-board';
import { I18n, tx } from '../core/i18n';
import { CallButton } from '../shared/call-button';
import { Post } from './help-board.api';

type Status = 'pending' | 'approved';
const KEY = 'cherukunnu.admin';

const text = {
  title: tx('Review posts', 'പോസ്റ്റുകൾ പരിശോധിക്കുക'),
  lead: tx(
    'For volunteers. Approve posts that are genuine; reject spam or anything unsafe.',
    'വളണ്ടിയർമാർക്ക്. യഥാർത്ഥ പോസ്റ്റുകൾ അംഗീകരിക്കുക; സ്പാമും അപകടകരമായവയും നിരസിക്കുക.',
  ),
  password: tx('Volunteer password', 'വളണ്ടിയർ പാസ്‌വേഡ്'),
  signIn: tx('Open', 'തുറക്കുക'),
  wrong: tx('That password is not right.', 'പാസ്‌വേഡ് തെറ്റാണ്.'),
  offline: tx(
    'The help board backend is not switched on yet.',
    'സഹായ ബോർഡ് ബാക്കെൻഡ് ഇതുവരെ ഓണാക്കിയിട്ടില്ല.',
  ),
  failed: tx('Something went wrong. Try again.', 'എന്തോ പിഴവ് പറ്റി. വീണ്ടും ശ്രമിക്കുക.'),
  pending: tx('Waiting', 'കാത്തിരിക്കുന്നവ'),
  approved: tx('Live', 'പ്രസിദ്ധീകരിച്ചവ'),
  approve: tx('Approve', 'അംഗീകരിക്കുക'),
  reject: tx('Reject', 'നിരസിക്കുക'),
  remove: tx('Take down', 'നീക്കം ചെയ്യുക'),
  none: tx('Nothing here.', 'ഇവിടെ ഒന്നുമില്ല.'),
  request: tx('Needs', 'ആവശ്യം'),
  offer: tx('Offers', 'സേവനം'),
  signOut: tx('Lock', 'ലോക്ക് ചെയ്യുക'),
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, CallButton],
  template: `
    <header class="page-head wrap">
      <h1>{{ i18n.t(text.title) }}</h1>
      <p class="page-head__lead">{{ i18n.t(text.lead) }}</p>
    </header>

    <div class="wrap admin">
      @if (!password()) {
        <form class="admin__login" (submit)="$event.preventDefault(); signIn(pw.value)">
          <label class="field">
            <span>{{ i18n.t(text.password) }}</span>
            <input #pw type="password" autocomplete="current-password" required />
          </label>
          <button class="button" type="submit">{{ i18n.t(text.signIn) }}</button>
          @if (error()) {
            <p class="field__error" role="alert">{{ i18n.t(error()!) }}</p>
          }
        </form>
      } @else {
        <div class="admin__bar">
          <div class="tabs" role="tablist">
            @for (s of statuses; track s) {
              <button
                type="button"
                role="tab"
                class="tabs__tab"
                [attr.aria-selected]="status() === s"
                (click)="show(s)"
              >
                {{ i18n.t(text[s]) }}
              </button>
            }
          </div>
          <button type="button" class="button button--quiet" (click)="signOut()">
            {{ i18n.t(text.signOut) }}
          </button>
        </div>

        @if (error()) {
          <p class="field__error" role="alert">{{ i18n.t(error()!) }}</p>
        }

        <ul class="posts">
          @for (post of posts(); track post.id) {
            <li class="post">
              <p class="card__kind">
                {{ i18n.t(text[post.kind]) }} · {{ i18n.t(label(post.category)) }} ·
                {{ post.area }} · {{ post.createdAt | date: 'd MMM, h:mm a' }}
              </p>
              <h2 class="post__title">{{ post.title }}</h2>
              <p class="post__details">{{ post.details }}</p>
              <div class="post__foot">
                <span class="muted">{{ post.name }}</span>
                <app-call-button [phone]="post.phone" />
              </div>
              <div class="admin__actions">
                @if (status() === 'pending') {
                  <button type="button" class="button" (click)="act(post.id, 'approve')">
                    {{ i18n.t(text.approve) }}
                  </button>
                  <button
                    type="button"
                    class="button button--quiet"
                    (click)="act(post.id, 'reject')"
                  >
                    {{ i18n.t(text.reject) }}
                  </button>
                } @else {
                  <button
                    type="button"
                    class="button button--quiet"
                    (click)="act(post.id, 'reject')"
                  >
                    {{ i18n.t(text.remove) }}
                  </button>
                }
              </div>
            </li>
          } @empty {
            <li class="empty">{{ i18n.t(text.none) }}</li>
          }
        </ul>
      }
    </div>
  `,
})
export default class AdminPage {
  protected readonly i18n = inject(I18n);
  private readonly http = inject(HttpClient);
  protected readonly text = text;
  protected readonly label = categoryLabel;
  protected readonly statuses: Status[] = ['pending', 'approved'];

  /** Kept only for this browser tab. */
  protected readonly password = signal(sessionStorage.getItem(KEY) ?? '');
  protected readonly status = signal<Status>('pending');
  protected readonly posts = signal<Post[]>([]);
  protected readonly error = signal<(typeof text)[keyof typeof text] | null>(null);

  constructor() {
    if (this.password()) this.load();
  }

  private get headers() {
    return new HttpHeaders({ authorization: `Bearer ${this.password()}` });
  }

  protected signIn(password: string): void {
    this.password.set(password);
    this.load();
  }

  protected signOut(): void {
    sessionStorage.removeItem(KEY);
    this.password.set('');
    this.posts.set([]);
  }

  protected show(status: Status): void {
    this.status.set(status);
    this.load();
  }

  private load(): void {
    this.error.set(null);
    this.http
      .get<{ posts: Post[] }>('/api/admin/posts', {
        headers: this.headers,
        params: { status: this.status() },
      })
      .subscribe({
        next: ({ posts }) => {
          sessionStorage.setItem(KEY, this.password());
          this.posts.set(posts);
        },
        error: (e: HttpErrorResponse) => this.fail(e),
      });
  }

  protected act(id: string, action: 'approve' | 'reject'): void {
    this.http.post('/api/admin/posts', { id, action }, { headers: this.headers }).subscribe({
      next: () => this.posts.update((posts) => posts.filter((p) => p.id !== id)),
      error: (e: HttpErrorResponse) => this.fail(e),
    });
  }

  private fail(e: HttpErrorResponse): void {
    if (e.status === 401) {
      this.signOut();
      this.error.set(text.wrong);
    } else {
      this.error.set(e.status === 404 || e.status === 200 ? text.offline : text.failed);
    }
  }
}
