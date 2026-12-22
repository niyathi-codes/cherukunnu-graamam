import { contactGroups, formatPhone } from './services';

describe('services content', () => {
  it('formats landlines and mobiles for reading', () => {
    expect(formatPhone('04972860244')).toBe('0497 286 0244');
    expect(formatPhone('9497980854')).toBe('94979 80854');
    expect(formatPhone('112')).toBe('112');
  });

  it('stores every number as digits only, ready for tel: links', () => {
    const phones = contactGroups.flatMap((g) => g.contacts.flatMap((c) => c.phones));
    expect(phones.length).toBeGreaterThan(10);
    for (const phone of phones) expect(phone).toMatch(/^\d{3,11}$/);
  });

  it('has Malayalam for every name', () => {
    for (const group of contactGroups) {
      for (const contact of group.contacts) expect(contact.name.ml).toMatch(/[\u0D00-\u0D7F]/);
    }
  });
});
