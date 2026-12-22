import { Routes } from '@angular/router';
import { tx } from './core/i18n';
import { ui } from './core/ui-text';

/** Each route's `data.title` is translated by PageTitles. */
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home'), data: { title: ui.tagline } },
  { path: 'help', loadComponent: () => import('./help-board/help-board-page'), data: { title: ui.nav.help } },
  { path: 'services', loadComponent: () => import('./pages/services'), data: { title: ui.nav.services } },
  { path: 'history', loadComponent: () => import('./pages/history'), data: { title: ui.nav.history } },
  { path: 'places', loadComponent: () => import('./pages/places'), data: { title: ui.nav.places } },
  { path: 'gallery', loadComponent: () => import('./pages/gallery'), data: { title: ui.nav.gallery } },
  { path: 'getting-here', loadComponent: () => import('./pages/getting-here'), data: { title: ui.nav.gettingHere } },
  { path: 'admin', loadComponent: () => import('./help-board/admin-page'), data: { title: tx('Review posts', 'പോസ്റ്റുകൾ പരിശോധിക്കുക') } },
  // Old URLs from the previous version of the site.
  { path: 'map', redirectTo: 'getting-here' },
  { path: '**', loadComponent: () => import('./pages/not-found'), data: { title: tx('Page not found', 'പേജ് കണ്ടെത്തിയില്ല') } },
];
