import { Text, tx } from '../core/i18n';

export interface Route {
  mode: Text;
  icon: 'train' | 'bus' | 'plane';
  lines: Text[];
}

export const routes: Route[] = [
  {
    mode: tx('By train', 'ട്രെയിനിൽ'),
    icon: 'train',
    lines: [
      tx(
        'Kannapuram (KPQ) is the nearest station, to the south.',
        'ഏറ്റവും അടുത്ത സ്റ്റേഷൻ തെക്കുള്ള കണ്ണപുരം (KPQ).',
      ),
      tx(
        'Pazhayangadi is just to the north. Express trains stop at Kannur.',
        'വടക്ക് പഴയങ്ങാടി സ്റ്റേഷൻ. എക്സ്പ്രസ് ട്രെയിനുകൾക്ക് കണ്ണൂരിൽ സ്റ്റോപ്പുണ്ട്.',
      ),
    ],
  },
  {
    mode: tx('By road', 'റോഡ് മാർഗം'),
    icon: 'bus',
    lines: [
      tx(
        'Cherukunnu town is on the Valapattanam–Pappinisseri–Pazhayangadi road.',
        'വളപട്ടണം–പാപ്പിനിശ്ശേരി–പഴയങ്ങാടി റോഡിലാണ് ചെറുകുന്ന് ടൗൺ.',
      ),
      tx(
        'About 14 km from Kannur, 16 km from Taliparamba and 18 km from Payyannur.',
        'കണ്ണൂരിൽ നിന്ന് ഏകദേശം 14 കി.മീ., തളിപ്പറമ്പിൽ നിന്ന് 16 കി.മീ., പയ്യന്നൂരിൽ നിന്ന് 18 കി.മീ.',
      ),
    ],
  },
  {
    mode: tx('By air', 'വിമാനമാർഗം'),
    icon: 'plane',
    lines: [
      tx(
        'Kannur International Airport at Mattannur is the nearest airport.',
        'ഏറ്റവും അടുത്ത വിമാനത്താവളം മട്ടന്നൂരിലെ കണ്ണൂർ അന്താരാഷ്ട്ര വിമാനത്താവളം.',
      ),
    ],
  },
];

export const mapUrl =
  'https://maps.google.com/maps?q=Cherukunnu,+Kannur&t=&z=13&ie=UTF8&iwloc=&output=embed';
export const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Cherukunnu,+Kannur,+Kerala';
