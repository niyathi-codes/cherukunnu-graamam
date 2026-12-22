import { Text, tx } from '../core/i18n';

export type PostKind = 'request' | 'offer';

export interface Category {
  id: string;
  label: Text;
}

export const categories: Category[] = [
  { id: 'repairs', label: tx('Repairs and electrical', 'അറ്റകുറ്റപ്പണി, ഇലക്ട്രിക്കൽ') },
  { id: 'transport', label: tx('Transport', 'യാത്ര, വാഹനം') },
  { id: 'health', label: tx('Health and medicine', 'ആരോഗ്യം, മരുന്ന്') },
  { id: 'home', label: tx('Home help and care', 'വീട്ടുജോലി, പരിചരണം') },
  { id: 'food', label: tx('Food and groceries', 'ഭക്ഷണം, പലചരക്ക്') },
  { id: 'farming', label: tx('Farming and fishing', 'കൃഷി, മീൻപിടുത്തം') },
  { id: 'lost-found', label: tx('Lost and found', 'നഷ്ടപ്പെട്ടതും കിട്ടിയതും') },
  { id: 'other', label: tx('Something else', 'മറ്റുള്ളവ') },
];

export const categoryLabel = (id: string): Text =>
  categories.find((c) => c.id === id)?.label ?? categories[categories.length - 1].label;

export const helpText = {
  title: tx('Help board', 'സഹായ ബോർഡ്'),
  lead: tx(
    'Need something done, or can you help others? Post it here. Neighbours see it and call you directly.',
    'എന്തെങ്കിലും ആവശ്യമുണ്ടോ, അതോ മറ്റുള്ളവരെ സഹായിക്കാൻ കഴിയുമോ? ഇവിടെ പോസ്റ്റ് ചെയ്യൂ. അയൽക്കാർ കണ്ട് നിങ്ങളെ നേരിട്ട് വിളിക്കും.',
  ),
  tabs: {
    request: tx('People need', 'ആവശ്യങ്ങൾ'),
    offer: tx('Local services', 'നാട്ടിലെ സേവനങ്ങൾ'),
  },
  allCategories: tx('All', 'എല്ലാം'),
  empty: {
    request: tx('No requests right now.', 'ഇപ്പോൾ ആവശ്യങ്ങളൊന്നുമില്ല.'),
    offer: tx(
      'No services listed yet. Be the first.',
      'സേവനങ്ങളൊന്നും ഇതുവരെ ചേർത്തിട്ടില്ല. ആദ്യത്തേത് നിങ്ങളുടേതാകട്ടെ.',
    ),
  },
  opening: tx(
    'The help board is opening soon. You can already see how it works below.',
    'സഹായ ബോർഡ് ഉടൻ തുറക്കും. എങ്ങനെ പ്രവർത്തിക്കുമെന്ന് താഴെ കാണാം.',
  ),
  loadError: tx(
    'Could not load posts. Check your connection and try again.',
    'പോസ്റ്റുകൾ ലോഡ് ചെയ്യാനായില്ല. കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.',
  ),
  retry: tx('Try again', 'വീണ്ടും ശ്രമിക്കുക'),
  form: {
    title: {
      request: tx('Ask for help', 'സഹായം ചോദിക്കുക'),
      offer: tx('List your service', 'നിങ്ങളുടെ സേവനം ചേർക്കുക'),
    },
    kind: tx('I want to', 'എനിക്ക് വേണ്ടത്'),
    category: tx('Category', 'വിഭാഗം'),
    heading: {
      request: tx('What do you need?', 'എന്താണ് ആവശ്യം?'),
      offer: tx('What do you offer?', 'എന്ത് സേവനമാണ് നൽകുന്നത്?'),
    },
    headingHint: {
      request: tx(
        'For example: Electrician needed for a wiring fault',
        'ഉദാ: വയറിംഗ് തകരാറിന് ഇലക്ട്രീഷ്യനെ വേണം',
      ),
      offer: tx('For example: Auto-rickshaw, Cherukunnu stand', 'ഉദാ: ഓട്ടോറിക്ഷ, ചെറുകുന്ന് സ്റ്റാൻഡ്'),
    },
    details: tx('Details', 'വിശദാംശങ്ങൾ'),
    area: tx('Place or ward', 'സ്ഥലം അല്ലെങ്കിൽ വാർഡ്'),
    areaHint: tx('For example: Thavam, Pallichal, Kavinisseri', 'ഉദാ: താവം, പള്ളിച്ചാൽ, കവിണിശ്ശേരി'),
    name: tx('Your name', 'നിങ്ങളുടെ പേര്'),
    phone: tx('Phone number', 'ഫോൺ നമ്പർ'),
    phoneHint: tx(
      '10-digit mobile number. It will be shown on your post.',
      '10 അക്ക മൊബൈൽ നമ്പർ. ഇത് പോസ്റ്റിൽ കാണിക്കും.',
    ),
    consent: tx(
      'I agree that my name and phone number are shown publicly with this post.',
      'എന്റെ പേരും ഫോൺ നമ്പറും ഈ പോസ്റ്റിനൊപ്പം എല്ലാവർക്കും കാണാമെന്ന് ഞാൻ സമ്മതിക്കുന്നു.',
    ),
    submit: tx('Send for review', 'പരിശോധനയ്ക്ക് അയയ്ക്കുക'),
    sending: tx('Sending…', 'അയയ്ക്കുന്നു…'),
    sent: tx(
      'Thanks. Your post will appear once a volunteer checks it, usually within a day.',
      'നന്ദി. ഒരു വളണ്ടിയർ പരിശോധിച്ച ശേഷം, സാധാരണ ഒരു ദിവസത്തിനകം, പോസ്റ്റ് കാണാം.',
    ),
    another: tx('Post another', 'മറ്റൊന്ന് പോസ്റ്റ് ചെയ്യുക'),
    tooMany: tx(
      'You have posted 3 times today. Please try again tomorrow.',
      'ഇന്ന് 3 തവണ പോസ്റ്റ് ചെയ്തു. നാളെ വീണ്ടും ശ്രമിക്കുക.',
    ),
    failed: tx('Could not send your post. Please try again.', 'പോസ്റ്റ് അയയ്ക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.'),
    closed: tx('Posting opens with the help board.', 'സഹായ ബോർഡ് തുറക്കുമ്പോൾ പോസ്റ്റ് ചെയ്യാം.'),
    required: tx('Please fill this in.', 'ഇത് പൂരിപ്പിക്കുക.'),
    badPhone: tx('Enter a 10-digit mobile number.', '10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.'),
    needConsent: tx('Please tick this to post.', 'പോസ്റ്റ് ചെയ്യാൻ ഇത് ടിക്ക് ചെയ്യുക.'),
  },
  rules: {
    title: tx('How it works', 'എങ്ങനെ പ്രവർത്തിക്കുന്നു'),
    items: [
      tx(
        'Every post is checked by a volunteer before it appears.',
        'ഓരോ പോസ്റ്റും ഒരു വളണ്ടിയർ പരിശോധിച്ച ശേഷമേ കാണിക്കൂ.',
      ),
      tx(
        'Posts disappear after 30 days, or sooner if you ask.',
        '30 ദിവസത്തിനു ശേഷം പോസ്റ്റുകൾ മാറും; നിങ്ങൾ ആവശ്യപ്പെട്ടാൽ നേരത്തെയും.',
      ),
      tx('Never pay anyone in advance through the board.', 'ബോർഡ് വഴി ആർക്കും മുൻകൂർ പണം നൽകരുത്.'),
      tx('In an emergency, call 112, not the board.', 'അടിയന്തര ഘട്ടത്തിൽ ബോർഡല്ല, 112 വിളിക്കുക.'),
    ],
  },
  posted: tx('Posted', 'പോസ്റ്റ് ചെയ്തത്'),
};
