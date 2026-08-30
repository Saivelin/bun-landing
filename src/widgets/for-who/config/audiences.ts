import { Code2, BookOpen, PenLine, Briefcase } from 'lucide-react';
import type { Audience } from '../model/types';

export const AUDIENCES: Audience[] = [
  {
    icon: Code2,
    title: 'Разработчикам',
    description:
      'Чтобы к пятнице понимать, сколько из недели ушло на код, сколько — на встречи, сколько — на YouTube.',
  },
  {
    icon: BookOpen,
    title: 'Студентам',
    description:
      'Сессия ближе, чем кажется. Трекер покажет, сколько часов реально сделано, а сколько — «готовился».',
  },
  {
    icon: PenLine,
    title: 'Авторам и фрилансерам',
    description:
      'Счёт выставлять по часам — не стыдно, если видно, куда эти часы ушли. Факты, а не ощущения.',
  },
  {
    icon: Briefcase,
    title: 'Перегруженным',
    description:
      'Если день улетает и «ничего не успел» — первый шаг это увидеть. Без вины. Просто данные.',
  },
];
