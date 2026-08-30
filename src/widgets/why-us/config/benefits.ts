import { ShieldCheck, Feather, EyeOff, Infinity as InfinityIcon } from 'lucide-react';
import type { Benefit } from '../model/types';

export const BENEFITS: Benefit[] = [
  {
    icon: ShieldCheck,
    title: 'Не гонится за вниманием',
    description:
      'Никаких push, streak-ов и вибраций. Трекер работает в фоне, а не воюет с твоей дофаминовой системой.',
  },
  {
    icon: Feather,
    title: 'Лёгкий как записка',
    description:
      '~12 МБ, запускается за 200 мс, не ест батарею. Десктоп-приложение, а не вкладка на 400 мегабайт.',
  },
  {
    icon: EyeOff,
    title: 'Данные остаются дома',
    description:
      'Мы не видим, что ты трекаешь. Не продаём «агрегированную статистику» и не знаем твой email.',
  },
  {
    icon: InfinityIcon,
    title: 'Один раз купил — навсегда',
    description:
      'Никаких «месячных подписок на сетку тайм-трекера». Pro-лицензия одноразовая, обновления бесплатные.',
  },
];
