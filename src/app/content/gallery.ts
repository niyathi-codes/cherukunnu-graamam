import { Text, tx } from '../core/i18n';

export interface Photo {
  file: string;
  caption: Text;
}

const water = tx('Backwater', 'കായൽ');

export const photos: Photo[] = [
  { file: 'gallery-18.jpg', caption: tx('Out on the backwater by boat', 'തോണിയിൽ കായലിലൂടെ') },
  { file: 'gallery-17.jpg', caption: tx('A boat at sunset', 'സന്ധ്യയ്ക്ക് ഒരു തോണി') },
  {
    file: 'gallery-20.jpg',
    caption: tx('A shrine dressed with kuruthola', 'കുരുത്തോല അലങ്കാരമുള്ള കാവ്'),
  },
  { file: 'gallery-15.jpg', caption: tx('Thuruths in the backwater', 'കായലിലെ തുരുത്തുകൾ') },
  { file: 'gallery-19.jpg', caption: tx('A jetty on the water', 'കായലിലെ കടവ്') },
  { file: 'gallery-16.jpg', caption: tx('Boats tied at the bank', 'കരയിൽ കെട്ടിയിട്ട തോണികൾ') },
  { file: 'gallery-5.jpg', caption: tx('Walking along the bund', 'വരമ്പിലൂടെ ഒരു നടത്തം') },
  { file: 'gallery-1.jpg', caption: tx('Sunset through the trees', 'മരങ്ങൾക്കിടയിലൂടെ സൂര്യാസ്തമയം') },
  { file: 'gallery-3.jpg', caption: tx('Kaipad wetland', 'കൈപ്പാട് നിലം') },
  { file: 'gallery-4.jpg', caption: water },
  { file: 'gallery-6.jpg', caption: tx('A fishing basket on stilts', 'കാലുകളിൽ ഉയർത്തിയ മീൻകൊട്ട') },
  { file: 'gallery-9.jpg', caption: tx('Fishing nets drying', 'ഉണങ്ങാനിട്ട വലകൾ') },
  { file: 'gallery-14.jpg', caption: tx('A tiled house', 'ഓടിട്ട ഒരു വീട്') },
  { file: 'gallery-13.jpg', caption: tx('A banyan with a stone platform', 'തറകെട്ടിയ ആൽമരം') },
  { file: 'gallery-10.jpg', caption: tx('Green fields', 'പച്ചപ്പാടം') },
  { file: 'gallery-11.jpg', caption: tx('Vegetable patch', 'പച്ചക്കറിത്തോട്ടം') },
  { file: 'gallery-12.jpg', caption: tx('Leaves after rain', 'മഴയ്ക്കു ശേഷം ഇലകൾ') },
  { file: 'gallery-7.jpg', caption: tx('Dry, cracked earth in summer', 'വേനലിൽ വിണ്ടുകീറിയ മണ്ണ്') },
  { file: 'gallery-2.jpg', caption: tx('Wildflower', 'കാട്ടുപൂവ്') },
];
