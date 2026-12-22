import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { photos } from '../content/gallery';
import { facts, festivals, intro, landmarks } from '../content/village';
import { I18n, tx } from '../core/i18n';
import { ui } from '../core/ui-text';
import { Icon, IconName } from '../shared/icon';

interface Task {
  icon: IconName;
  label: ReturnType<typeof tx>;
  sub: ReturnType<typeof tx>;
  href?: string;
  link?: string;
  fragment?: string;
  urgent?: boolean;
}

const text = {
  heroLine: tx(
    'A village of little hills and backwaters, in Kannur',
    'കുന്നുകളുടെയും കായലുകളുടെയും ഗ്രാമം, കണ്ണൂർ',
  ),
  heroName: tx('Cherukunnu', 'ചെറുകുന്ന്'),
  heroOther: tx('ചെറുകുന്ന്', 'Cherukunnu'),
  needTitle: tx('What do you need?', 'എന്താണ് വേണ്ടത്?'),
  aboutTitle: tx('About the village', 'ഗ്രാമത്തെക്കുറിച്ച്'),
  storyLink: tx('History and culture', 'ചരിത്രവും സംസ്കാരവും'),
  placesTitle: tx('Places people come for', 'ആളുകൾ തേടിയെത്തുന്ന ഇടങ്ങൾ'),
  festivalsTitle: tx('Festival calendar', 'ഉത്സവ കലണ്ടർ'),
  allPlaces: tx('All places and festivals', 'എല്ലാ സ്ഥലങ്ങളും ഉത്സവങ്ങളും'),
  galleryTitle: tx('From the village', 'ഗ്രാമത്തിൽ നിന്ന്'),
  allPhotos: tx('See all photos', 'എല്ലാ ചിത്രങ്ങളും'),
};

const tasks: Task[] = [
  {
    icon: 'alert',
    label: tx('Emergency', 'അടിയന്തരം'),
    sub: tx('Call 112', '112 വിളിക്കുക'),
    href: 'tel:112',
    urgent: true,
  },
  {
    icon: 'hospital',
    label: tx('Hospital', 'ആശുപത്രി'),
    sub: tx('Mission Hospital, 24 hours', 'മിഷൻ ആശുപത്രി, 24 മണിക്കൂർ'),
    link: '/services',
    fragment: 'local',
  },
  {
    icon: 'police',
    label: tx('Police', 'പോലീസ്'),
    sub: tx('Kannapuram station', 'കണ്ണപുരം സ്റ്റേഷൻ'),
    link: '/services',
    fragment: 'local',
  },
  {
    icon: 'office',
    label: tx('Panchayat & offices', 'പഞ്ചായത്ത്, ഓഫീസുകൾ'),
    sub: tx('Numbers and details', 'നമ്പറുകളും വിവരങ്ങളും'),
    link: '/services',
  },
  {
    icon: 'hand',
    label: tx('Ask for help', 'സഹായം ചോദിക്കുക'),
    sub: tx('Post on the help board', 'സഹായ ബോർഡിൽ പോസ്റ്റ് ചെയ്യുക'),
    link: '/help',
  },
  {
    icon: 'store',
    label: tx('Find a local service', 'നാട്ടിലെ സേവനങ്ങൾ'),
    sub: tx('Autos, repairs, home help', 'ഓട്ടോ, റിപ്പയർ, വീട്ടുജോലി'),
    link: '/help',
    fragment: 'offers',
  },
];

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <section class="hero">
      <img class="hero__photo" src="images/gallery-18.jpg" alt="" fetchpriority="high" />
      <div class="hero__text wrap">
        <p class="hero__line">{{ i18n.t(text.heroLine) }}</p>
        <h1 class="hero__name">{{ i18n.t(text.heroName) }}</h1>
        <p class="hero__other" [attr.lang]="i18n.lang() === 'ml' ? 'en' : 'ml'">
          {{ i18n.t(text.heroOther) }}
        </p>
      </div>
      <div class="kasavu kasavu--wide" aria-hidden="true"></div>
    </section>

    <section class="wrap section" aria-labelledby="need">
      <h2 id="need" class="section__title">{{ i18n.t(text.needTitle) }}</h2>
      <ul class="tasks">
        @for (task of tasks; track task.label.en) {
          <li>
            @if (task.href) {
              <a class="task" [class.task--urgent]="task.urgent" [href]="task.href">
                <app-icon [name]="task.icon" />
                <span class="task__label">{{ i18n.t(task.label) }}</span>
                <span class="task__sub">{{ i18n.t(task.sub) }}</span>
              </a>
            } @else {
              <a class="task" [routerLink]="i18n.path(task.link!)" [fragment]="task.fragment">
                <app-icon [name]="task.icon" />
                <span class="task__label">{{ i18n.t(task.label) }}</span>
                <span class="task__sub">{{ i18n.t(task.sub) }}</span>
              </a>
            }
          </li>
        }
      </ul>
    </section>

    <section class="band">
      <div class="wrap about">
        <div class="about__text prose">
          <h2>{{ i18n.t(text.aboutTitle) }}</h2>
          @for (p of intro; track $index) {
            <p>{{ i18n.t(p) }}</p>
          }
          <a class="text-link" [routerLink]="i18n.path('/history')"
            >{{ i18n.t(text.storyLink) }} <app-icon name="arrow"
          /></a>
        </div>
        <dl class="facts">
          @for (fact of facts; track fact.label.en) {
            <div class="facts__item">
              <dt>{{ i18n.t(fact.label) }}</dt>
              <dd>{{ i18n.t(fact.value) }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>

    <section class="wrap section">
      <h2 class="section__title">{{ i18n.t(text.placesTitle) }}</h2>
      <ul class="cards">
        @for (place of places; track place.id) {
          <li class="card">
            <p class="card__kind">{{ i18n.t(place.kind) }}</p>
            <h3 class="card__title">{{ i18n.t(place.name) }}</h3>
            <p>{{ i18n.t(place.paragraphs[0]) }}</p>
            <a class="text-link" [routerLink]="i18n.path('/places')" [fragment]="place.id"
              >{{ i18n.t(ui.readMore) }} <app-icon name="arrow"
            /></a>
          </li>
        }
      </ul>

      <h2 class="section__title section__title--spaced">{{ i18n.t(text.festivalsTitle) }}</h2>
      <ol class="festivals">
        @for (fest of festivals; track fest.name.en) {
          <li class="festival">
            <p class="festival__when">{{ i18n.t(fest.when) }}</p>
            <h3>{{ i18n.t(fest.name) }}</h3>
            <p class="festival__where">{{ i18n.t(fest.where) }}</p>
          </li>
        }
      </ol>
      <a class="text-link" [routerLink]="i18n.path('/places')"
        >{{ i18n.t(text.allPlaces) }} <app-icon name="arrow"
      /></a>
    </section>

    <section class="wrap section">
      <h2 class="section__title">{{ i18n.t(text.galleryTitle) }}</h2>
      <ul class="strip">
        @for (photo of strip; track photo.file) {
          <li>
            <a [routerLink]="i18n.path('/gallery')" [fragment]="photo.file">
              <img
                [src]="'images/thumbs/' + photo.file"
                [alt]="i18n.t(photo.caption)"
                loading="lazy"
                width="640"
                height="360"
              />
            </a>
          </li>
        }
      </ul>
      <a class="text-link" [routerLink]="i18n.path('/gallery')"
        >{{ i18n.t(text.allPhotos) }} <app-icon name="arrow"
      /></a>
    </section>
  `,
})
export default class HomePage {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly text = text;
  protected readonly tasks = tasks;
  protected readonly intro = intro;
  protected readonly facts = facts;
  protected readonly places = landmarks.slice(0, 3);
  protected readonly festivals = festivals;
  protected readonly strip = photos.slice(1, 5);
}
