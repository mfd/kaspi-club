export interface ScreenEntry {
  slug: string;
  screenId: string;
  initialSheet?: 'payment' | 'conflict' | 'cancel';
  stepRole?: 'entry' | 'step' | 'success';
  title: string;
  description: string;
  figmaNode: string;
  isRoot?: boolean;
}

export interface ScreenSection {
  id: string;
  number: number;
  label: string;
  screens: ScreenEntry[];
}

export const FIGMA_FILE_URL = 'https://www.figma.com/design/1kKl87cn6Ofsgx0YKg9Ns1/kaspi-task';

export const SCREEN_SECTIONS: ScreenSection[] = [
  {
    id: 'flow-retention-buy',
    number: 1,
    label: 'Покупка в Magnum',
    screens: [
      {
        slug: 'home',
        screenId: 'home',
        stepRole: 'entry',
        title: '1. Главная Kaspi.kz',
        description: 'Здесь виден статус подписки. Можно открыть Магазин или Magnum.',
        figmaNode: '11:195',
        isRoot: true,
      },
      {
        slug: 'shop',
        screenId: 'shop',
        stepRole: 'step',
        title: '2. Магазин на Kaspi.kz',
        description: 'У товаров с бесплатной доставкой стоит отметка «$0». Из Магазина можно перейти в Magnum.',
        figmaNode: '45:1853',
      },
      {
        slug: 'favorites',
        screenId: 'favorites',
        stepRole: 'step',
        title: 'Избранное в Магазине',
        description: 'Вкладки «Товары» и «Продавцы», фильтры по категориям, удаление по сердечку и добавление в корзину.',
        figmaNode: '45:1853',
      },
      {
        slug: 'shop-to-magnum-bridge',
        screenId: 's0',
        stepRole: 'step',
        title: '3. Заказ в Магазине → Magnum',
        description: 'Осталось 4 из 6 бесплатных доставок. Можно вернуться к корзине Magnum.',
        figmaNode: '45:1853',
      },
      {
        slug: 'magnum',
        screenId: 'magnum',
        stepRole: 'step',
        title: '4. Витрина Magnum',
        description: 'Количество товаров в корзине можно менять прямо в каталоге.',
        figmaNode: '45:1853',
      },
      {
        slug: 'magnum-cart',
        screenId: 's1',
        stepRole: 'step',
        title: '5. Корзина Magnum',
        description: 'В корзине товаров на $24. С 19:00 до 21:00 доставка бесплатна.',
        figmaNode: '45:1853',
      },
      {
        slug: 'delivery-slot',
        screenId: 's2',
        stepRole: 'step',
        title: '6. Выбор времени доставки',
        description: 'Со срочной доставкой заказ стоит $28.50, с доставкой по подписке — $24.',
        figmaNode: '45:1853',
      },
      {
        slug: 'checkout',
        screenId: 's3',
        stepRole: 'step',
        title: '7. Оформление и оплата',
        description: 'За три заказа экономия составит $13.50. После вычета $10 за подписку останется $3.50.',
        figmaNode: '45:1853',
      },
      {
        slug: 'sheet-payment',
        screenId: 's3',
        initialSheet: 'payment',
        stepRole: 'step',
        title: '8. Подтверждение оплаты',
        description: 'Подтверждение оплаты $24.00 картой Kaspi Gold или бонусами.',
        figmaNode: '45:1853',
      },
      {
        slug: 'order-accepted',
        screenId: 's4',
        stepRole: 'success',
        title: '9. Заказ принят',
        description: 'На этом заказе вы сэкономили $4.50. Осталось 3 из 6 бесплатных доставок.',
        figmaNode: '45:1853',
      },
    ],
  },
  {
    id: 'flow-retention-renew',
    number: 2,
    label: 'Повторный заказ, итоги месяца и продление',
    screens: [
      {
        slug: 'services',
        screenId: 'services',
        stepRole: 'entry',
        title: '1. Сервисы и профиль',
        description: 'Точка входа: статус Kaspi Club, остаток доставок и доступ к заказам.',
        figmaNode: '45:1853',
      },
      {
        slug: 'orders',
        screenId: 'orders',
        stepRole: 'step',
        title: '2. Мои заказы',
        description: 'История покупок в Магазине и Magnum с видимой экономией −$4.50.',
        figmaNode: '45:1853',
      },
      {
        slug: 'repeat-order',
        screenId: 's5',
        stepRole: 'step',
        title: '3. Повтор заказа (19 декабря)',
        description: 'Повтор корзины через неделю доводит экономию до $18 (+$8 чистой выгоды).',
        figmaNode: '45:1853',
      },
      {
        slug: 'messages-summary',
        screenId: 's6',
        stepRole: 'step',
        title: '4. Сообщения (29 декабря)',
        description: 'Спокойное напоминание за 3 дня до списания с итогом +$8 за месяц.',
        figmaNode: '45:1853',
      },
      {
        slug: 'kaspi-club-summary',
        screenId: 's7',
        stepRole: 'step',
        title: '5. Kaspi Club · Итоги декабря',
        description: 'Детализация $18 по сервисам, чистая выгода +$8 и честное управление.',
        figmaNode: '45:1853',
      },
      {
        slug: 'renewal-january',
        screenId: 's8',
        stepRole: 'success',
        title: '6. Продление 1 января',
        description: 'Обновление лимита до 6 из 6 доставок на новый месяц с историей декабря.',
        figmaNode: '45:1853',
      },
    ],
  },
  {
    id: 'flow-reactivation-sub',
    number: 3,
    label: 'ВОЗВРАТ ПОДПИСКИ',
    screens: [
      {
        slug: 'reactivation-home',
        screenId: 'r_home',
        stepRole: 'entry',
        title: '1. Главная Kaspi.kz (подписка истекла)',
        description: 'Точка входа: истёкший Kaspi Club, готовая корзина MAGNUM и переход к сравнению.',
        figmaNode: '45:2618',
        isRoot: true,
      },
      {
        slug: 'reactivation-cart',
        screenId: 'r0',
        stepRole: 'step',
        title: '2. Корзина без подписки',
        description: 'Можно изменить количество товаров и сравнить цены с подпиской и без неё.',
        figmaNode: '45:2618',
      },
      {
        slug: 'reactivation-compare',
        screenId: 'r1',
        stepRole: 'step',
        title: '3. Сравнение: $28.50 или $34',
        description: 'Честное сравнение разового заказа и возврата подписки со шкалой окупаемости.',
        figmaNode: '45:2618',
      },
      {
        slug: 'reactivation-confirm',
        screenId: 'r2',
        stepRole: 'step',
        title: '4. Возобновление Kaspi Club',
        description: 'Выбор бесплатного слота и явная галочка согласия на $34 сегодня и $10 с 1 фев.',
        figmaNode: '45:2618',
      },
      {
        slug: 'reactivation-success',
        screenId: 'r3',
        stepRole: 'success',
        title: '5. Подписка активна, заказ принят',
        description: 'Заказ на $24 оформлен, подписка продлена до 1 февраля, осталось 5 из 6 доставок.',
        figmaNode: '45:2618',
      },
    ],
  },
  {
    id: 'flow-reactivation-oneoff',
    number: 4,
    label: 'РАЗОВЫЙ ЗАКАЗ БЕЗ ПОДПИСКИ',
    screens: [
      {
        slug: 'reactivation-oneoff-slot',
        screenId: 'r4',
        stepRole: 'step',
        title: '1. Способ доставки (разовый)',
        description: 'Переход из корзины R0: выбор платного интервала и чек $28.50 без уговоров.',
        figmaNode: '45:2618',
      },
      {
        slug: 'reactivation-oneoff-done',
        screenId: 'r5',
        stepRole: 'success',
        title: '2. Разовый заказ оформлен',
        description: 'Покупка за $28.50 без подключения подписки и без повторных списаний.',
        figmaNode: '45:2618',
      },
    ],
  },
  {
    id: 'flow-cancel',
    number: 5,
    label: 'ОТКЛЮЧЕНИЕ АВТОПРОДЛЕНИЯ',
    screens: [
      {
        slug: 'edge-cancel',
        screenId: 'edge_d',
        stepRole: 'entry',
        title: '1. Kaspi Club · Управление',
        description: 'Точка входа: открытая кнопка отключения продления без тёмных паттернов.',
        figmaNode: '45:1853',
      },
      {
        slug: 'sheet-cancel-autorenew',
        screenId: 'edge_d',
        initialSheet: 'cancel',
        stepRole: 'step',
        title: '2. Шторка: отключение продления',
        description: 'Опциональная причина отказа и подтверждение сохранения доставок до 31 декабря.',
        figmaNode: '45:1853',
      },
      {
        slug: 'cancel-success',
        screenId: 'edge_d_done',
        stepRole: 'success',
        title: '3. Автопродление отключено',
        description: 'Списания 1 января не будет, 2 доставки действуют до 31 декабря, можно вернуть в 1 тап.',
        figmaNode: '45:1853',
      },
    ],
  },
  {
    id: 'flow-edges',
    number: 6,
    label: 'КРАЕВЫЕ СОСТОЯНИЯ (СЛОТ, ЛИМИТ, МАЛО ЗАКАЗОВ)',
    screens: [
      {
        slug: 'edge-slot-conflict',
        screenId: 'edge_b',
        stepRole: 'entry',
        title: 'Конфликт слота перед оплатой',
        description: 'Если бесплатное время заняли — корзина и адрес сохраняются без скрытой доплаты.',
        figmaNode: '45:1853',
      },
      {
        slug: 'sheet-slot-conflict',
        screenId: 'edge_b',
        initialSheet: 'conflict',
        stepRole: 'step',
        title: 'Шторка: время 19:00–21:00 заняли',
        description: 'Перевыбор ближайшего бесплатного окна завтра ($0) или срочной доставки (+$4.50).',
        figmaNode: '45:1853',
      },
      {
        slug: 'edge-limit-exhausted',
        screenId: 'edge_c',
        stepRole: 'step',
        title: 'Все 6 доставок потрачены',
        description: 'Предупреждение в корзине о новом цикле 1 января и итоговой экономии $27.',
        figmaNode: '45:1853',
      },
      {
        slug: 'edge-low-value',
        screenId: 'edge_a',
        stepRole: 'step',
        title: 'Выгода ниже $10 ($4.50)',
        description: 'Честный итог месяца при 1 заказе, 5 неиспользованных доставок и открытая отмена.',
        figmaNode: '45:1853',
      },
    ],
  },
];

export const ALL_SCREENS: ScreenEntry[] = SCREEN_SECTIONS.flatMap((s) => s.screens);

export function findScreenBySlug(slug: string | undefined): ScreenEntry | undefined {
  if (!slug) return undefined;
  return ALL_SCREENS.find((s) => s.slug === slug);
}

export function findSlugByScreenId(screenId: string): string {
  const match = ALL_SCREENS.find((s) => s.screenId === screenId && !s.initialSheet);
  return match ? match.slug : 'home';
}
