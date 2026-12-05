import type { Language } from '@/i18n/LanguageContext';

export type ShelfType = 'manga' | 'film' | 'series';

export interface ShelfItem {
  type: ShelfType;
  titles: Record<Language, string>;
}

export const shelfItems: ShelfItem[] = [
  {
    type: 'manga',
    titles: { en: 'Starving Anonymous', ru: 'Человечество на закуску', kk: 'Starving Anonymous' },
  },
  {
    type: 'manga',
    titles: { en: 'Tokyo Ghoul', ru: 'Токийский гуль', kk: 'Tokyo Ghoul' },
  },
  {
    type: 'manga',
    titles: { en: 'Vagabond', ru: 'Бродяга', kk: 'Vagabond' },
  },
  {
    type: 'film',
    titles: { en: 'The Game (1997)', ru: 'Игра', kk: 'The Game' },
  },
  {
    type: 'film',
    titles: { en: 'Eternal Sunshine of the Spotless Mind', ru: 'Вечное сияние чистого разума', kk: 'Eternal Sunshine of the Spotless Mind' },
  },
  {
    type: 'film',
    titles: { en: '9 (2009)', ru: '9', kk: '9' },
  },
  {
    type: 'series',
    titles: { en: 'Breaking Bad', ru: 'Во все тяжкие', kk: 'Breaking Bad' },
  },
  {
    type: 'series',
    titles: { en: 'Arcane', ru: 'Аркейн', kk: 'Arcane' },
  },
];

export const shelfOneLiners: Record<string, Record<Language, string>> = {
  'Starving Anonymous': {
    en: 'A survival horror where humans suddenly become the hunted.',
    ru: 'Хоррор о выживании, где люди внезапно становятся добычей.',
    kk: 'Адамдар кенеттен олжаға айналатын аман қалу туралы қорқынышты оқиға.',
  },
  'Tokyo Ghoul': {
    en: 'A dark story about identity and living between two worlds.',
    ru: 'Мрачная история об идентичности и жизни между двумя мирами.',
    kk: 'Жеке тұлға және екі әлем арасындағы өмір туралы қараңғы оқиға.',
  },
  Vagabond: {
    en: "A samurai's path told through breathtaking ink art.",
    ru: 'Путь самурая, рассказанный через потрясающую графику тушью.',
    kk: 'Тушьпен салынған керемет суреттер арқылы баяндалған самурай жолы.',
  },
  'The Game (1997)': {
    en: "A thriller where you never know what's real.",
    ru: 'Триллер, в котором никогда не знаешь, что реально.',
    kk: 'Не шын, не ойын екенін білмейтін триллер.',
  },
  'Eternal Sunshine of the Spotless Mind': {
    en: 'Love and memory, beautifully tangled.',
    ru: 'Любовь и память, красиво переплетённые.',
    kk: 'Махаббат пен естелік әдемі тоғысқан фильм.',
  },
  '9 (2009)': {
    en: 'A haunting animated tale of tiny rag-doll heroes.',
    ru: 'Атмосферный мультфильм о крошечных тряпичных героях.',
    kk: 'Кішкентай шүберек қуыршақ-батырлар туралы әсерлі анимация.',
  },
  'Breaking Bad': {
    en: "A chemistry teacher's slow transformation into someone else entirely.",
    ru: 'Медленное превращение учителя химии в совсем другого человека.',
    kk: 'Химия мұғалімінің мүлде басқа адамға баяу айналуы.',
  },
  Arcane: {
    en: 'Two sisters, two cities, and animation that looks like a living painting.',
    ru: 'Две сестры, два города и анимация, похожая на ожившую живопись.',
    kk: 'Екі апалы-сіңлілі, екі қала және тірі картинадай анимация.',
  },
};
