export interface AchievementDef {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'cat-walk',
    name: 'Кошатник',
    description: 'Пригласить кота в адресную строку ("кот" или "cat")',
    icon: '🐈',
  },
  {
    id: 'power',
    name: 'Власть и сила',
    description: 'Ввести верный ключ и открыть секретную панель разработчика',
    icon: '🔑',
  },
  {
    id: 'independence',
    name: 'Абсолютная независимость',
    description: 'Попытаться перейти на сайт корпорации зла',
    icon: '🛡️',
  },
  {
    id: 'street-voice',
    name: 'Голос улиц',
    description: 'Сказать "мяу" или "meow" в адресной строке',
    icon: '🐾',
  },
  {
    id: 'net-cleaner',
    name: 'Чистильщик рунета',
    description: 'Заблокировать более 20 рекламных объявлений встроенным AdBlock',
    icon: '🧹',
  },
  {
    id: 'ear-scratcher',
    name: 'Чесатель за ушком',
    description: 'Кликнуть по логотипу Мурзик 7 раз подряд',
    icon: '❤️',
  },
  {
    id: 'beautiful',
    name: 'Красивое...',
    description: 'Найти секретное слово "рыбов"',
    icon: '🐠',
  },
  {
    id: 'night-hunter',
    name: 'Ночной охотник',
    description: 'Включить режим «Ночной тыгыдык»',
    icon: '🌙',
  },
  {
    id: 'conversationalist',
    name: 'Собеседник',
    description: 'Отправить первый запрос нейросети МурзикИИ',
    icon: '🤖',
  },
  {
    'id': 'box-cat',
    'name': 'Кот в коробке',
    'description': 'Нажать крестик очистки адресной строки 5 раз подряд',
    'icon': '📦',
  },
];

export const ACHIEVEMENT_BY_ID: Record<string, AchievementDef> = ACHIEVEMENTS.reduce(
  (acc, a) => {
    acc[a.id] = a;
    return acc;
  },
  {} as Record<string, AchievementDef>,
);
