import { Routes } from '@angular/router';
import { Text, tx } from './core/i18n';
import { ui } from './core/ui-text';

/** What search engines and link previews show for each page. */
export interface PageMeta {
  title: Text;
  description: Text;
}

const meta = (title: Text, description: Text): { data: PageMeta } => ({
  data: { title, description },
});

/** The pages, shared by the Malayalam (/…) and English (/en/…) addresses. */
const pages: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home'),
    ...meta(
      ui.tagline,
      tx(
        'Cherukunnu village portal, Kannur: emergency and local phone numbers, a help board for neighbours, and the history, places and festivals of the village.',
        'ചെറുകുന്ന് ഗ്രാമ പോർട്ടൽ, കണ്ണൂർ: അടിയന്തര, പ്രാദേശിക ഫോൺ നമ്പറുകൾ, അയൽക്കാർക്കുള്ള സഹായ ബോർഡ്, ഗ്രാമത്തിന്റെ ചരിത്രം, സ്ഥലങ്ങൾ, ഉത്സവങ്ങൾ.',
      ),
    ),
  },
  {
    path: 'help',
    loadComponent: () => import('./help-board/help-board-page'),
    ...meta(
      ui.nav.help,
      tx(
        'Ask neighbours in Cherukunnu for help, or list your local service: repairs, transport, home help and more. Every post is checked by a volunteer.',
        'ചെറുകുന്നിലെ അയൽക്കാരോട് സഹായം ചോദിക്കാം, അല്ലെങ്കിൽ നിങ്ങളുടെ സേവനം ചേർക്കാം: റിപ്പയർ, യാത്ര, വീട്ടുജോലി തുടങ്ങിയവ. ഓരോ പോസ്റ്റും വളണ്ടിയർ പരിശോധിക്കുന്നു.',
      ),
    ),
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services'),
    ...meta(
      ui.nav.services,
      tx(
        'Phone numbers for Cherukunnu: emergency 112, Mission Hospital, Kannapuram police, the panchayat office, KSEB and more. Tap to call.',
        'ചെറുകുന്നിലെ ഫോൺ നമ്പറുകൾ: അടിയന്തരം 112, മിഷൻ ആശുപത്രി, കണ്ണപുരം പോലീസ്, പഞ്ചായത്ത് ഓഫീസ്, കെ.എസ്.ഇ.ബി. തുടങ്ങിയവ.',
      ),
    ),
  },
  {
    path: 'history',
    loadComponent: () => import('./pages/history'),
    ...meta(
      ui.nav.history,
      tx(
        'The history and culture of Cherukunnu: the meaning of the name, Kolathiri to British rule, the backwaters and thuruths, and its temple, church and mosque.',
        'ചെറുകുന്നിന്റെ ചരിത്രവും സംസ്കാരവും: പേരിന്റെ അർത്ഥം, കോലത്തിരി മുതൽ ബ്രിട്ടീഷ് ഭരണം വരെ, കായലും തുരുത്തുകളും, ക്ഷേത്രവും പള്ളിയും മസ്ജിദും.',
      ),
    ),
  },
  {
    path: 'places',
    loadComponent: () => import('./pages/places'),
    ...meta(
      ui.nav.places,
      tx(
        'Places and festivals in Cherukunnu: Sree Annapoorneswari Temple and Vishu Vilakku, Thavam Church, Oliyankara Juma Masjid, Mission Hospital and the theyyam season.',
        'ചെറുകുന്നിലെ സ്ഥലങ്ങളും ഉത്സവങ്ങളും: ശ്രീ അന്നപൂർണേശ്വരി ക്ഷേത്രവും വിഷു വിളക്കും, താവം പള്ളി, ഒളിയങ്കര ജുമാ മസ്ജിദ്, മിഷൻ ആശുപത്രി, തെയ്യക്കാലം.',
      ),
    ),
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery'),
    ...meta(
      ui.nav.gallery,
      tx(
        'Photos of Cherukunnu: the backwaters, thuruths, kaipad fields and everyday village life.',
        'ചെറുകുന്നിന്റെ ചിത്രങ്ങൾ: കായൽ, തുരുത്തുകൾ, കൈപ്പാട് നിലങ്ങൾ, ഗ്രാമജീവിതം.',
      ),
    ),
  },
  {
    path: 'getting-here',
    loadComponent: () => import('./pages/getting-here'),
    ...meta(
      ui.nav.gettingHere,
      tx(
        'How to reach Cherukunnu by train, road or air: Kannapuram station, buses from Kannur, and Kannur International Airport.',
        'ചെറുകുന്നിൽ എങ്ങനെ എത്താം: കണ്ണപുരം സ്റ്റേഷൻ, കണ്ണൂരിൽ നിന്നുള്ള ബസുകൾ, കണ്ണൂർ അന്താരാഷ്ട്ര വിമാനത്താവളം.',
      ),
    ),
  },
  // An old address from the previous version of the site.
  { path: 'map', redirectTo: 'getting-here' },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found'),
    ...meta(
      tx('Page not found', 'പേജ് കണ്ടെത്തിയില്ല'),
      tx('This page does not exist.', 'ഈ പേജ് നിലവിലില്ല.'),
    ),
  },
];

export const routes: Routes = [
  {
    path: 'admin',
    loadComponent: () => import('./help-board/admin-page'),
    ...meta(tx('Review posts', 'പോസ്റ്റുകൾ പരിശോധിക്കുക'), tx('For volunteers.', 'വളണ്ടിയർമാർക്ക്.')),
  },
  { path: 'en', children: pages },
  { path: '', children: pages },
];
