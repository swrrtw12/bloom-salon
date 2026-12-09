export type Page = 'services' | 'masters' | 'reviews';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
}

export interface Master {
  id: string;
  name: string;
  title: string;
  rating: number;
  experience: string;
  about: string;
  photo: string;
  slots: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  service: string;
  master: string;
  date: string;
  text: string;
}

export const HERO_IMAGE =
  'https://images.pexels.com/photos/72874/pexels-photo-72874.jpeg?auto=compress&cs=tinysrgb&w=1600';

export const SERVICES: Service[] = [
  {
    id: 'manicure',
    name: 'Манікюр',
    description: 'Класичний та апаратний манікюр, зміцнення, дизайни будь-якої складності.',
    price: 600,
    duration: '1 год 30 хв',
  },
  {
    id: 'hair-coloring',
    name: 'Складне фарбування волосся',
    description: 'Airtouch, балаяж, шатуш, блонд будь-якої складності з доглядом.',
    price: 2400,
    duration: '3 год 30 хв',
  },
  {
    id: 'brows-lamination',
    name: 'Ламінування брів',
    description: 'Корекція, ламінування та фарбування брів воском і фарбою.',
    price: 700,
    duration: '1 год',
  },
  {
    id: 'brow-correction',
    name: 'Корекція брів',
    description: 'Пінцетна та воскова корекція з моделюванням форми.',
    price: 450,
    duration: '45 хв',
  },
  {
    id: 'cosmetology',
    name: 'Косметологія',
    description: 'Чистка обличчя, пілінги, маски та доглядові протоколи.',
    price: 1200,
    duration: '1 год 30 хв',
  },
  {
    id: 'styling',
    name: 'Укладка та догляд',
    description: 'Вечірні укладки, розчіси та відновлювальний догляд для волосся.',
    price: 900,
    duration: '1 год 15 хв',
  },
];

export const MASTERS: Master[] = [
  {
    id: 'marina',
    name: 'Марина',
    title: 'Топ-стиліст / Колорист',
    rating: 4.9,
    experience: 'Досвід 8 років',
    about: 'Складне фарбування волосся, airtouch, складний блонд, догляд та укладки.',
    photo:
      'https://images.pexels.com/photos/30691546/pexels-photo-30691546.jpeg?auto=compress&cs=tinysrgb&w=900',
    slots: ['10:30', '12:00', '14:30'],
  },
  {
    id: 'olena',
    name: 'Олена',
    title: 'Майстер нігтьового сервісу',
    rating: 5.0,
    experience: 'Досвід 6 років',
    about: 'Апаратний манікюр, зміцнення, витончені дизайни та японський догляд за руками.',
    photo:
      'https://images.pexels.com/photos/4186422/pexels-photo-4186422.jpeg?auto=compress&cs=tinysrgb&w=900',
    slots: ['10:30', '12:00', '14:30'],
  },
  {
    id: 'sofiia',
    name: 'Софія',
    title: 'Бровіст-лешмейкер',
    rating: 4.8,
    experience: 'Досвід 5 років',
    about: 'Архітектура брів, ламінування та наращування вій делікатної природної форми.',
    photo:
      'https://images.pexels.com/photos/20583484/pexels-photo-20583484.jpeg?auto=compress&cs=tinysrgb&w=900',
    slots: ['11:00', '13:30', '15:00'],
  },
  {
    id: 'karina',
    name: 'Каріна',
    title: 'Косметолог-естетист',
    rating: 4.9,
    experience: 'Досвід 7 років',
    about: 'Доглядові протоколи, чистки, пілінги та весняне оновлення шкіри обличчя.',
    photo:
      'https://images.pexels.com/photos/987761/pexels-photo-987761.jpeg?auto=compress&cs=tinysrgb&w=900',
    slots: ['10:30', '12:00', '14:30'],
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Вікторія',
    rating: 5,
    service: 'Складне фарбування волосся',
    master: 'Марина',
    date: 'Листопад 2026',
    text: 'Вперше за роки моя мрія про ідеальний airtouch здійснилась. Марина справжній художник: волосся живе, блищить, колір — розкішний.',
  },
  {
    id: 'r2',
    author: 'Аліна',
    rating: 5,
    service: 'Манікюр',
    master: 'Олена',
    date: 'Листопад 2026',
    text: 'Атмосфера — наче подорож у минуле: свічки, оксамит, золото. Олена зробила найкращий манікюр у моєму житті, тримається третій тиждень.',
  },
  {
    id: 'r3',
    author: 'Дарина',
    rating: 5,
    service: 'Ламінування брів',
    master: 'Софія',
    date: 'Жовтень 2026',
    text: 'Софія підібрала форму, яка ідеально пасує обличчю. Брови виглядають природно і доглянуто. Обовʼязково повернусь!',
  },
  {
    id: 'r4',
    author: 'Ірина',
    rating: 4,
    service: 'Косметологія',
    master: 'Каріна',
    date: 'Жовтень 2026',
    text: 'Дуже делікатна чистка, шкіра сяє. Записалась на курс доглядів. Єдине — вишукувала салон довго, але воно того варте.',
  },
  {
    id: 'r5',
    author: 'Оксана',
    rating: 5,
    service: 'Укладка та догляд',
    master: 'Марина',
    date: 'Жовтень 2026',
    text: 'Робила вечірню укладку перед важливою подією. Компліменти не закінчувались весь вечір. Дякую за дбайливість і сервіс!',
  },
];
