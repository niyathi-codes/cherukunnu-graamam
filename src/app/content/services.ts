import { Text, tx } from '../core/i18n';

export interface Contact {
  name: Text;
  note?: Text;
  /** Digits only, ready for a tel: link. */
  phones: string[];
}

export interface ContactGroup {
  id: string;
  title: Text;
  urgent?: boolean;
  contacts: Contact[];
}

/**
 * Only official or verified numbers go here.
 * Sources: Kerala Police site, St. Martin de Porres Hospital site,
 * Kerala government helpline lists, and the panchayat office number
 * from the first version of this site.
 */
export const contactGroups: ContactGroup[] = [
  {
    id: 'emergency',
    title: tx('Emergency', 'അടിയന്തരം'),
    urgent: true,
    contacts: [
      {
        name: tx('Any emergency', 'ഏത് അടിയന്തര ഘട്ടത്തിലും'),
        note: tx('Police, fire and ambulance', 'പോലീസ്, ഫയർ, ആംബുലൻസ്'),
        phones: ['112'],
      },
      { name: tx('Ambulance', 'ആംബുലൻസ്'), phones: ['108'] },
      { name: tx('Fire and rescue', 'ഫയർ ആൻഡ് റെസ്ക്യൂ'), phones: ['101'] },
      { name: tx('Police', 'പോലീസ്'), phones: ['100'] },
      {
        name: tx('Women helpline (Mitra)', 'വനിതാ ഹെൽപ്‌ലൈൻ (മിത്ര)'),
        note: tx('24 hours', '24 മണിക്കൂറും'),
        phones: ['181'],
      },
      { name: tx('Child helpline', 'ചൈൽഡ് ഹെൽപ്‌ലൈൻ'), phones: ['1098'] },
      { name: tx('Cyber crime', 'സൈബർ കുറ്റകൃത്യം'), phones: ['1930'] },
    ],
  },
  {
    id: 'local',
    title: tx('In and around Cherukunnu', 'ചെറുകുന്നിലും പരിസരത്തും'),
    contacts: [
      {
        name: tx('Kannapuram Police Station', 'കണ്ണപുരം പോലീസ് സ്റ്റേഷൻ'),
        note: tx('Covers Cherukunnu', 'ചെറുകുന്ന് ഈ സ്റ്റേഷന്റെ പരിധിയിൽ'),
        phones: ['04972860244', '9497980854'],
      },
      {
        name: tx('St. Martin de Porres (Mission) Hospital', 'സെന്റ് മാർട്ടിൻ ഡി പോറസ് (മിഷൻ) ആശുപത്രി'),
        note: tx('Emergency numbers, any time', 'അടിയന്തര നമ്പറുകൾ, ഏതു സമയത്തും'),
        phones: ['04972860223', '04972860373', '04972860271'],
      },
      {
        name: tx('Cherukunnu Grama Panchayat office', 'ചെറുകുന്ന് ഗ്രാമപഞ്ചായത്ത് ഓഫീസ്'),
        phones: ['04972860238'],
      },
      {
        name: tx('Sree Annapoorneswari Temple office', 'ശ്രീ അന്നപൂർണേശ്വരി ക്ഷേത്രം ഓഫീസ്'),
        phones: ['04972862603'],
      },
    ],
  },
  {
    id: 'utilities',
    title: tx('Power, water and disasters', 'വൈദ്യുതി, വെള്ളം, ദുരന്തം'),
    contacts: [
      {
        name: tx('KSEB: power cuts and complaints', 'കെ.എസ്.ഇ.ബി: വൈദ്യുതി തകരാർ, പരാതികൾ'),
        phones: ['1912'],
      },
      {
        name: tx('KSEB: accidents and emergencies', 'കെ.എസ്.ഇ.ബി: അപകടം, അടിയന്തരം'),
        phones: ['9496010101'],
      },
      { name: tx('Kerala Water Authority', 'കേരള വാട്ടർ അതോറിറ്റി'), phones: ['1916'] },
      {
        name: tx('District disaster control room', 'ജില്ലാ ദുരന്ത നിവാരണ കൺട്രോൾ റൂം'),
        note: tx('Floods, landslides, heavy rain', 'വെള്ളപ്പൊക്കം, മണ്ണിടിച്ചിൽ, കനത്ത മഴ'),
        phones: ['1077'],
      },
    ],
  },
];

export const administration: { label: Text; value: Text }[] = [
  { label: tx('District', 'ജില്ല'), value: tx('Kannur', 'കണ്ണൂർ') },
  { label: tx('Taluk', 'താലൂക്ക്'), value: tx('Kannur', 'കണ്ണൂർ') },
  { label: tx('Block', 'ബ്ലോക്ക്'), value: tx('Taliparamba', 'തളിപ്പറമ്പ്') },
  { label: tx('Assembly constituency', 'നിയമസഭാ മണ്ഡലം'), value: tx('Kalliasseri', 'കല്യാശ്ശേരി') },
  { label: tx('Police station', 'പോലീസ് സ്റ്റേഷൻ'), value: tx('Kannapuram', 'കണ്ണപുരം') },
  { label: tx('Post office', 'പോസ്റ്റ് ഓഫീസ്'), value: tx('Cherukunnu, 670301', 'ചെറുകുന്ന്, 670301') },
  { label: tx('Phone code', 'എസ്.ടി.ഡി കോഡ്'), value: tx('0497', '0497') },
];

export const schools: Text[] = [
  tx('Govt. Vocational Higher Secondary School', 'ഗവ. വൊക്കേഷണൽ ഹയർ സെക്കൻഡറി സ്കൂൾ'),
  tx('Govt. Higher Secondary School', 'ഗവ. ഹയർ സെക്കൻഡറി സ്കൂൾ'),
  tx('Govt. Welfare Higher Secondary School', 'ഗവ. വെൽഫെയർ ഹയർ സെക്കൻഡറി സ്കൂൾ'),
  tx('Govt. LP School, Cherukunnu', 'ഗവ. എൽ.പി. സ്കൂൾ, ചെറുകുന്ന്'),
  tx('Othayammadam UP School', 'ഒതയമ്മാടം യു.പി. സ്കൂൾ'),
  tx('Thavam Devi Vilasam LP School', 'താവം ദേവീവിലാസം എൽ.പി. സ്കൂൾ'),
  tx('Bakkitha Canossa English Medium School', 'ബക്കിത്ത കനോസ ഇംഗ്ലീഷ് മീഡിയം സ്കൂൾ'),
  tx('Muslim LP School, Pallichal', 'മുസ്ലിം എൽ.പി. സ്കൂൾ, പള്ളിച്ചാൽ'),
  tx('Bright English School', 'ബ്രൈറ്റ് ഇംഗ്ലീഷ് സ്കൂൾ'),
  tx('ADLP School, Pallikkara', 'എ.ഡി.എൽ.പി. സ്കൂൾ, പള്ളിക്കര'),
];

export const colleges: Text[] = [
  tx('Canossa College of Nursing', 'കനോസ കോളേജ് ഓഫ് നഴ്സിംഗ്'),
  tx('Co-operative Arts & Science College', 'കോ-ഓപ്പറേറ്റീവ് ആർട്സ് & സയൻസ് കോളേജ്'),
  tx('Akshara College', 'അക്ഷര കോളേജ്'),
  tx('Society College', 'സൊസൈറ്റി കോളേജ്'),
  tx('Govt. Commercial Institute', 'ഗവ. കൊമേഴ്സ്യൽ ഇൻസ്റ്റിറ്റ്യൂട്ട്'),
  tx('MES College', 'എം.ഇ.എസ്. കോളേജ്'),
];

/** Formats a stored number for reading: 04972860244 → 0497 286 0244. */
export function formatPhone(phone: string): string {
  if (phone.length === 11 && phone.startsWith('0')) {
    return `${phone.slice(0, 4)} ${phone.slice(4, 7)} ${phone.slice(7)}`;
  }
  if (phone.length === 10) {
    return `${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  return phone;
}
