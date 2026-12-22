import { Text, tx } from '../core/i18n';

export interface Fact {
  label: Text;
  value: Text;
}

/** Census 2011 figures and basic facts. */
export const facts: Fact[] = [
  { label: tx('Population (2011)', 'ജനസംഖ്യ (2011)'), value: tx('16,111', '16,111') },
  { label: tx('Area', 'വിസ്തീർണം'), value: tx('15.33 km²', '15.33 ച.കി.മീ.') },
  { label: tx('Literacy', 'സാക്ഷരത'), value: tx('95.4%', '95.4%') },
  { label: tx('PIN code', 'പിൻ കോഡ്'), value: tx('670301', '670301') },
];

export const intro: Text[] = [
  tx(
    'Cherukunnu is a village blessed with natural beauty: rivers, kaipad wetlands, small hills, paddy fields and coconut groves, all woven together. Historic Madayi, Azhikkal, Pazhayangadi, Valapattanam, Chirakkal and Perinchallur are close by.',
    'പ്രകൃതി ഭംഗികൊണ്ട് അനുഗ്രഹീതമായ ദേശമാണ് ചെറുകുന്ന്. പുഴകളും കൈപ്പാടും കുന്നുകളും നെൽവയലുകളും തെങ്ങിൻ തോപ്പുകളും ഇഴചേർന്നു നിൽക്കുന്ന പ്രദേശം. ചരിത്രമുറങ്ങുന്ന മാടായിയും അഴീക്കലും പഴയങ്ങാടിയും വളപട്ടണവും ചിറക്കലും പെരിഞ്ചല്ലൂരും അധികം അകലെയല്ല.',
  ),
  tx(
    'Goddesses who came here settled here, and the faiths that came with them were given equal place. Theyyams are still performed in the kavus. Handicrafts, farming, quarrying and river fishing make up the rest of the story.',
    'ഇവിടെയെത്തിയ ദേവിമാർ ഇവിടെ കുടികൊണ്ടു; അവർക്കൊപ്പം വന്ന മറ്റു മതങ്ങൾക്കും തുല്യ സ്ഥാനം ലഭിച്ചു. കാവുകളിൽ ഇന്നും തെയ്യങ്ങൾ കെട്ടിയാടുന്നു. കൈത്തൊഴിലും കൃഷിയും കല്ലുവെട്ടും പുഴയിലെ മീൻപിടുത്തവും ഈ നാടിന്റെ കഥ പൂർത്തിയാക്കുന്നു.',
  ),
];

export interface Section {
  title: Text;
  paragraphs: Text[];
}

export const history: Section[] = [
  {
    title: tx('Where the name comes from', 'പേരിന്റെ പിന്നിൽ'),
    paragraphs: [
      tx(
        'Cherukunnu means "little hill": cheru is little and kunnu is hill. About five small hills surround the place, and the name is believed to come from them.',
        '"ചെറു" എന്നാൽ ചെറിയത്, "കുന്ന്" എന്നാൽ കുന്ന്: ചെറിയ കുന്ന്. ഈ സ്ഥലത്തിനു ചുറ്റും അഞ്ചോളം ചെറിയ കുന്നുകളുണ്ട്. ഈ കുന്നുകളിൽ നിന്നാണ് പേര് വന്നതെന്ന് കരുതപ്പെടുന്നു.',
      ),
    ],
  },
  {
    title: tx('History', 'ചരിത്രം'),
    paragraphs: [
      tx(
        'Cherukunnu was under the Kolathiri rulers. Later, Tipu Sultan added the area to the Kingdom of Mysore. Under the British Raj it became part of Chirakkal Taluk in Malabar District of the Madras Presidency. Today it is a village in Kannur district, Kerala.',
        'കോലത്തിരി രാജാക്കന്മാരുടെ ഭരണത്തിൻ കീഴിലായിരുന്നു ചെറുകുന്ന്. പിന്നീട് ടിപ്പു സുൽത്താൻ ഈ പ്രദേശം മൈസൂർ രാജ്യത്തോട് ചേർത്തു. ബ്രിട്ടീഷ് ഭരണകാലത്ത് മദ്രാസ് പ്രസിഡൻസിയിലെ മലബാർ ജില്ലയിൽ ചിറക്കൽ താലൂക്കിന്റെ ഭാഗമായി. ഇന്ന് കേരളത്തിലെ കണ്ണൂർ ജില്ലയിലെ ഒരു ഗ്രാമമാണ്.',
      ),
    ],
  },
  {
    title: tx('Land and water', 'മണ്ണും വെള്ളവും'),
    paragraphs: [
      tx(
        'Most of the village is surrounded by backwater. The thuruths (small islands) of Ayiram Thengu and Mungam are known for their beauty.',
        'ഗ്രാമത്തിന്റെ ഭൂരിഭാഗവും കായലാൽ ചുറ്റപ്പെട്ടതാണ്. ആയിരം തെങ്ങ്, മുങ്ങം എന്നീ തുരുത്തുകൾ പ്രകൃതി ഭംഗിക്ക് പേരുകേട്ടവയാണ്.',
      ),
      tx(
        'Cherukunnu shares borders with Kannapuram to the south, Madayi to the north, Mattool to the west, and Ezhome and Pattuvam to the east.',
        'തെക്ക് കണ്ണപുരം, വടക്ക് മാടായി, പടിഞ്ഞാറ് മാട്ടൂൽ, കിഴക്ക് ഏഴോം, പട്ടുവം എന്നിവയാണ് അതിരുകൾ.',
      ),
    ],
  },
];

export interface Landmark {
  id: string;
  name: Text;
  kind: Text;
  paragraphs: Text[];
  phone?: string;
}

export const landmarks: Landmark[] = [
  {
    id: 'annapoorneswari',
    name: tx('Sree Annapoorneswari Temple', 'ശ്രീ അന്നപൂർണേശ്വരി ക്ഷേത്രം'),
    kind: tx('Temple', 'ക്ഷേത്രം'),
    paragraphs: [
      tx(
        'Here Lord Krishna sits alongside Sree Annapoorneswari, the goddess who gives food. Legend says the goddess came to this shrine when it lay under the sea, and that Lord Parashurama raised it. The temple is under the Malabar Devaswom Board.',
        'ഇവിടെ ശ്രീകൃഷ്ണനോടൊപ്പം അന്നദാതാവായ ശ്രീ അന്നപൂർണേശ്വരി കുടികൊള്ളുന്നു. കടലിനടിയിലായിരുന്ന ഈ ക്ഷേത്രത്തിലേക്ക് ദേവി എത്തിയെന്നും പരശുരാമൻ ക്ഷേത്രം ഉയർത്തിയെന്നുമാണ് ഐതിഹ്യം. മലബാർ ദേവസ്വം ബോർഡിന്റെ കീഴിലാണ് ക്ഷേത്രം.',
      ),
      tx(
        'The big festival, Vishu Vilakku, starts on the first of Medam (mid-April) and runs for seven days, with fireworks, an elephant procession and Thidambu Nritham. A large chira (temple pond) sits beside the temple.',
        'മേടം ഒന്നിന് തുടങ്ങി ഏഴു ദിവസം നീളുന്ന വിഷു വിളക്കാണ് പ്രധാന ഉത്സവം. വെടിക്കെട്ടും ആനയെഴുന്നള്ളത്തും തിടമ്പുനൃത്തവും ഉണ്ടാകും. ക്ഷേത്രത്തിനരികിൽ വലിയൊരു ചിറയുമുണ്ട്.',
      ),
    ],
    phone: '04972862603',
  },
  {
    id: 'thavam-church',
    name: tx('Thavam Church', 'താവം പള്ളി'),
    kind: tx('Church', 'പള്ളി'),
    paragraphs: [
      tx(
        'A well-known Roman Catholic church of North Malabar and a heritage place for the community, showing how long Christians have lived in the region. It is under the Diocese of Kannur, at Thavam between Cherukunnu and Pazhayangadi.',
        'വടക്കേ മലബാറിലെ പ്രശസ്തമായ റോമൻ കത്തോലിക്കാ ദേവാലയം. ഈ പ്രദേശത്തെ ക്രൈസ്തവ സാന്നിധ്യത്തിന്റെ പഴക്കം വിളിച്ചോതുന്ന പൈതൃക കേന്ദ്രം. കണ്ണൂർ രൂപതയുടെ കീഴിൽ, ചെറുകുന്നിനും പഴയങ്ങാടിക്കും ഇടയിൽ താവത്താണ് പള്ളി.',
      ),
      tx(
        'Other Catholic churches in Cherukunnu are at Kattakulam, Paadiyil Ferry and Kavinisseri (Christhukunnu).',
        'കാട്ടക്കുളം, പാടിയിൽ കടവ്, കവിണിശ്ശേരി (ക്രിസ്തുകുന്ന്) എന്നിവിടങ്ങളിലും കത്തോലിക്കാ പള്ളികളുണ്ട്.',
      ),
    ],
  },
  {
    id: 'oliyankara',
    name: tx('Oliyankara Juma Masjid', 'ഒളിയങ്കര ജുമാ മസ്ജിദ്'),
    kind: tx('Mosque', 'മസ്ജിദ്'),
    paragraphs: [
      tx(
        'An important mosque of North Malabar at Pallichal, near Cherukunnu town, with the dargah of Hazrath Valiyullahi (RA). The sufi grave here is visited by people of all faiths.',
        'ചെറുകുന്ന് ടൗണിനടുത്ത് പള്ളിച്ചാലിലുള്ള വടക്കേ മലബാറിലെ പ്രധാന മസ്ജിദ്. ഹസ്രത്ത് വലിയുല്ലാഹി (റ) യുടെ ദർഗ ഇവിടെയാണ്. എല്ലാ മതസ്ഥരും ഈ സൂഫി കബറിടം സന്ദർശിക്കാനെത്തുന്നു.',
      ),
    ],
  },
  {
    id: 'mission-hospital',
    name: tx('Mission Hospital (St. Martin de Porres)', 'മിഷൻ ആശുപത്രി (സെന്റ് മാർട്ടിൻ ഡി പോറസ്)'),
    kind: tx('Hospital', 'ആശുപത്രി'),
    paragraphs: [
      tx(
        'Known locally as the Mission Hospital. It grew from a small dispensary into a multi-specialty hospital with 24-hour casualty. Its leprosy department treats patients free of cost, and the Canossian College of Nursing is attached to it.',
        'നാട്ടുകാർക്ക് മിഷൻ ആശുപത്രി. ചെറിയൊരു ഡിസ്പെൻസറിയായി തുടങ്ങി ഇന്ന് 24 മണിക്കൂർ കാഷ്വാലിറ്റിയുള്ള മൾട്ടി സ്പെഷ്യാലിറ്റി ആശുപത്രി. കുഷ്ഠരോഗ വിഭാഗത്തിൽ സൗജന്യ ചികിത്സ ലഭിക്കും. കനോഷ്യൻ കോളേജ് ഓഫ് നഴ്സിംഗും ഇതോടനുബന്ധിച്ചുണ്ട്.',
      ),
    ],
    phone: '04972860223',
  },
];

export interface Festival {
  name: Text;
  where: Text;
  when: Text;
  about: Text;
}

export const festivals: Festival[] = [
  {
    name: tx('Vishu Vilakku', 'വിഷു വിളക്ക്'),
    where: tx('Sree Annapoorneswari Temple', 'ശ്രീ അന്നപൂർണേശ്വരി ക്ഷേത്രം'),
    when: tx('From 1 Medam, 7 days (mid-April)', 'മേടം 1 മുതൽ 7 ദിവസം (ഏപ്രിൽ പകുതി)'),
    about: tx(
      'Fireworks, an elephant procession and Thidambu Nritham. Thousands come on Vishu day.',
      'വെടിക്കെട്ട്, ആനയെഴുന്നള്ളത്ത്, തിടമ്പുനൃത്തം. വിഷു നാളിൽ ആയിരക്കണക്കിന് ഭക്തർ എത്തുന്നു.',
    ),
  },
  {
    name: tx('Theyyam (Kaliyattam)', 'തെയ്യം (കളിയാട്ടം)'),
    where: tx('Sree Keezhara Koolom Bhagavathy Temple', 'ശ്രീ കീഴറ കൂലോം ഭഗവതി ക്ഷേത്രം'),
    when: tx('2 to 7 Kumbham (February)', 'കുംഭം 2 മുതൽ 7 വരെ (ഫെബ്രുവരി)'),
    about: tx(
      'A full range of theyyams over six days. Kerala Tourism lists it in its theyyam calendar.',
      'ആറു ദിവസങ്ങളിലായി പലതരം തെയ്യങ്ങൾ. കേരള ടൂറിസത്തിന്റെ തെയ്യം കലണ്ടറിൽ ഈ ഉത്സവമുണ്ട്.',
    ),
  },
  {
    name: tx('Theyyam season in the kavus', 'കാവുകളിലെ തെയ്യക്കാലം'),
    where: tx('Family shrines across the village', 'ഗ്രാമത്തിലെ തറവാട് കാവുകൾ'),
    when: tx('Roughly October to May', 'ഏകദേശം ഒക്ടോബർ മുതൽ മേയ് വരെ'),
    about: tx(
      'Smaller kaliyattams with Gulikan, Chamundi, Vishnumoorthi and other theyyams. Dates change every year, so ask locally.',
      'ഗുളികൻ, ചാമുണ്ഡി, വിഷ്ണുമൂർത്തി തുടങ്ങിയ തെയ്യങ്ങളുള്ള ചെറിയ കളിയാട്ടങ്ങൾ. തീയതികൾ ഓരോ വർഷവും മാറും; നാട്ടുകാരോട് ചോദിക്കുക.',
    ),
  },
];
