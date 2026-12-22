import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { PostKind } from '../content/help-board';

export interface Post {
  id: string;
  kind: PostKind;
  category: string;
  title: string;
  details: string;
  area: string;
  name: string;
  phone: string;
  createdAt: string;
}

export type NewPost = Omit<Post, 'id' | 'createdAt'> & { consent: true; website?: string };

/**
 * `closed`: the backend isn't switched on yet (no /api on this host).
 * `later`: the page is being prebuilt; posts are live data, so the browser
 * fetches them once the page opens.
 */
export type BoardState =
  { status: 'open'; posts: Post[] } | { status: 'closed' } | { status: 'later' };

@Injectable({ providedIn: 'root' })
export class HelpBoardApi {
  private readonly http = inject(HttpClient);
  private readonly prebuilding = isPlatformServer(inject(PLATFORM_ID));

  list(kind: PostKind): Observable<BoardState> {
    if (this.prebuilding) return of<BoardState>({ status: 'later' });
    return this.http.get<{ posts: Post[] }>('/api/posts', { params: { kind } }).pipe(
      map(({ posts }): BoardState => ({ status: 'open', posts })),
      catchError((error: HttpErrorResponse) =>
        // 404, or an HTML page instead of JSON (status 200), both mean no backend yet.
        error.status === 404 || error.status === 200
          ? of<BoardState>({ status: 'closed' })
          : throwError(() => error),
      ),
    );
  }

  create(post: NewPost): Observable<void> {
    return this.http.post<void>('/api/posts', post);
  }
}
