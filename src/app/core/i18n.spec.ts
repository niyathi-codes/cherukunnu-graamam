import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Component } from '@angular/core';
import { basePath, I18n, langOf, pathFor, tx } from './i18n';

@Component({ template: '' })
class Blank {}

describe('language from the address', () => {
  it('reads the language from the path', () => {
    expect(langOf('/')).toBe('ml');
    expect(langOf('/history')).toBe('ml');
    expect(langOf('/en')).toBe('en');
    expect(langOf('/en/history')).toBe('en');
    expect(langOf('/en#top')).toBe('en');
    expect(langOf('/entry')).toBe('ml');
  });

  it('adds and removes the English prefix', () => {
    expect(pathFor('en', '/')).toBe('/en');
    expect(pathFor('en', '/places#thavam-church')).toBe('/en/places#thavam-church');
    expect(pathFor('ml', '/en/places')).toBe('/places');
    expect(basePath('/en')).toBe('/');
  });
});

describe('I18n', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'en',
            children: [
              { path: '', component: Blank },
              { path: 'history', component: Blank },
            ],
          },
          {
            path: '',
            children: [
              { path: '', component: Blank },
              { path: 'history', component: Blank },
            ],
          },
          { path: 'admin', component: Blank },
        ]),
      ],
    }),
  );

  it('starts in Malayalam and follows the address', async () => {
    const i18n = TestBed.inject(I18n);
    const router = TestBed.inject(Router);
    expect(i18n.t(tx('Hill', 'കുന്ന്'))).toBe('കുന്ന്');

    await router.navigateByUrl('/en/history');
    TestBed.tick();
    expect(i18n.lang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(i18n.path('/places')).toBe('/en/places');
  });

  it('switches by moving to the same page in the other language', async () => {
    const i18n = TestBed.inject(I18n);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/history');
    i18n.switchTo('en');
    await TestBed.inject(Router).navigated;
    await new Promise((r) => setTimeout(r));
    expect(router.url).toBe('/en/history');
  });

  it('flips in place on pages without a language prefix', async () => {
    const i18n = TestBed.inject(I18n);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/admin');
    i18n.switchTo('en');
    expect(router.url).toBe('/admin');
    expect(i18n.lang()).toBe('en');
  });
});
