import {
  Timer,
  Layers,
  LineChart,
  Keyboard,
  Flame,
} from 'lucide-react';
import type { Feature } from '../model/types';

export const FEATURES: Feature[] = [
  {
    icon: Timer,
    title: 'Честный таймер',
    description:
      'Один клик — идёт. Не «почему 40 минут простоя», а ровно то, что ты реально делал. Без понтов и геймификации.',
    variant: 'red',
  },
  {
    icon: Layers,
    title: 'Категории, а не ярлыки',
    description:
      'Работа, учёба, залипание, забота о себе — всё живёт параллельно. Видно, куда уходит час, куда — день.',
    variant: 'orange',
  },
  {
    icon: LineChart,
    title: 'Статистика без стыда',
    description:
      'Цифры не ругают, они показывают. Неделя, месяц, год — твоё время в одном спокойном графике.',
    variant: 'red',
  },
  {
    icon: Keyboard,
    title: 'Горячие клавиши везде',
    description:
      'Переключение категории — два нажатия. Добавить дело — одно. Руки не уходят с клавиатуры.',
    variant: 'orange',
  },
  {
    icon: Flame,
    title: 'Локально и навсегда',
    description:
      'Всё хранится на твоём Mac, Windows или Linux. Никаких аккаунтов, никаких облаков — только ты и твои часы.',
    variant: 'red',
  },
];
