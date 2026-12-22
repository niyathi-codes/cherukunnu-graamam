import { TestBed } from '@angular/core/testing';
import { I18n, tx } from './i18n';

describe('I18n', () => {
  beforeEach(() => localStorage.clear());

  it('starts in Malayalam', () => {
    const i18n = TestBed.inject(I18n);
    expect(i18n.lang()).toBe('ml');
    expect(i18n.t(tx('Hill', 'കുന്ന്'))).toBe('കുന്ന്');
  });

  it('switches language and remembers it', () => {
    const i18n = TestBed.inject(I18n);
    i18n.toggle();
    TestBed.tick();
    expect(i18n.t(tx('Hill', 'കുന്ന്'))).toBe('Hill');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('cherukunnu.lang')).toBe('en');
  });
});
