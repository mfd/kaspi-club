import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FIGMA_FILE_URL } from '../data/screensCatalog';
import {
  KaspiBadge,
  KaspiBenefitStrip,
  KaspiBottomSheet,
  KaspiButton,
  KaspiCartDock,
  KaspiCheckbox,
  KaspiChip,
  KaspiDeliverySlotTile,
  KaspiListRow,
  KaspiNavHeader,
  KaspiProductCard,
  KaspiSavingsHero,
  KaspiSwitch,
  KaspiTabBar,
  BadgeTone,
  ButtonSize,
  ButtonVariant,
} from '../kit/components';

type KitGroup = 'Основа' | 'Атомы' | 'Молекулы' | 'Организмы';

interface KitEntry {
  id: string;
  name: string;
  group: KitGroup;
  variants: number;
  description: string;
  figmaNode: string;
}

const KIT_ENTRIES: KitEntry[] = [
  { id: 'Palette', name: 'Палитра', group: 'Основа', variants: 16, description: 'Семантические цвета Kaspi Core DS для светлой и тёмной темы.', figmaNode: '11-195' },
  { id: 'Typography', name: 'Типографика', group: 'Основа', variants: 9, description: 'Шкала Roboto Flex / Roboto с табличными цифрами и запретом висячих слов.', figmaNode: '11-195' },
  { id: 'Button', name: 'Button', group: 'Атомы', variants: 15, description: 'Основная кнопка действия (#0075CA), брендовая (#F14635), вторичная и деструктивная.', figmaNode: '45-1853' },
  { id: 'Badge', name: 'Badge', group: 'Атомы', variants: 10, description: 'Метки выгоды (#DEF8CF / #42760D), остатка доставок и статусов подписки.', figmaNode: '45-1853' },
  { id: 'Chip', name: 'Chip', group: 'Атомы', variants: 4, description: 'Фильтровые чипы каталога Magnum — всегда размещаются на белом острове (#FFFFFF).', figmaNode: '45-1853' },
  { id: 'Switch', name: 'Switch', group: 'Атомы', variants: 4, description: 'Переключатель автопродления и напоминания за 3 дня до списания.', figmaNode: '45-1853' },
  { id: 'Checkbox', name: 'Checkbox', group: 'Атомы', variants: 4, description: 'Чекбокс явного согласия на списание $34 сегодня и $10/мес далее (ветка возврата).', figmaNode: '45-2618' },
  { id: 'NavHeader', name: 'NavHeader', group: 'Молекулы', variants: 4, description: 'Нативная iOS-шапка экрана с кнопкой возврата, заголовком и подзаголовком.', figmaNode: '45-1853' },
  { id: 'ListRow', name: 'ListRow', group: 'Молекулы', variants: 8, description: 'Строка детализации сервисов, заказов и настроек с выровненными суммами.', figmaNode: '45-1853' },
  { id: 'BenefitStrip', name: 'BenefitStrip', group: 'Молекулы', variants: 3, description: 'Зелёная строка выгоды (#DEF8CF + #42760D) над доком оплаты по паттерну Kaspi.', figmaNode: '45-1853' },
  { id: 'DeliverySlotTile', name: 'DeliverySlotTile', group: 'Молекулы', variants: 6, description: 'Плитка интервала доставки: срочная ($3 + $1.50) vs плановая ($0 · подписка).', figmaNode: '45-1853' },
  { id: 'SavingsHero', name: 'SavingsHero', group: 'Организмы', variants: 4, description: 'Карточка честного расчёта выгоды за месяц (+$8 или $4.50) с прогрессом доставок.', figmaNode: '45-1853' },
  { id: 'CartDock', name: 'CartDock', group: 'Организмы', variants: 4, description: 'Нижний белый док корзины и чекаута с полосой выгоды и синей кнопкой оплаты.', figmaNode: '45-1853' },
  { id: 'ProductCard', name: 'ProductCard', group: 'Организмы', variants: 4, description: 'Карточка товара Magnum без двойной вложенности карточек и с живым степпером.', figmaNode: '45-1853' },
  { id: 'BottomSheet', name: 'BottomSheet', group: 'Организмы', variants: 4, description: 'Нативная шторка для конфликта слота, оплаты Kaspi Gold и честной отмены.', figmaNode: '45-1853' },
  { id: 'TabBar', name: 'TabBar', group: 'Организмы', variants: 4, description: 'Нижняя навигация: 4 вкладки Главной Kaspi.kz и 5 вкладок Магазина.', figmaNode: '45-1853' },
];

const GROUPS: KitGroup[] = ['Основа', 'Атомы', 'Молекулы', 'Организмы'];

const PALETTE_SWATCHES = [
  { name: 'brand/kaspi', hex: '#F14635', css: '--kaspi-red' },
  { name: 'action/primary', hex: '#0075CA', css: '--kaspi-blue' },
  { name: 'brand/bonus', hex: '#58A000', css: '--kaspi-green' },
  { name: 'brand/bonus-text', hex: '#42760D', css: '--kaspi-green-dark' },
  { name: 'brand/bonus-light', hex: '#DEF8CF', css: '--kaspi-green-tint' },
  { name: 'brand/gold', hex: '#D5AE6C', css: '--kaspi-gold' },
  { name: 'brand/magnum', hex: '#F50F64', css: '--kaspi-magnum' },
  { name: 'warning/back', hex: '#FBE6AD', css: '--kaspi-amber-tint' },
  { name: 'bg/base (Light)', hex: '#F2F2F2', css: '--surface-canvas' },
  { name: 'bg/layer-1 (Light)', hex: '#FFFFFF', css: '--surface-card' },
  { name: 'text/main (Light)', hex: '#121212', css: '--text-primary' },
  { name: 'text/additional', hex: '#757575', css: '--text-additional' },
];

export const KitPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const kitTheme = searchParams.get('theme') === 'Light' ? 'Light' : 'Night';
  const activeId = searchParams.get('component') || 'Button';
  const [query, setQuery] = useState('');
  const [showAllVariants, setShowAllVariants] = useState(false);

  // Interactive playground props
  const [btnVariant, setBtnVariant] = useState<ButtonVariant>('primary');
  const [btnSize, setBtnSize] = useState<ButtonSize>('lg');
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnLabel, setBtnLabel] = useState('Оформить заказ за $24.00');
  const [btnSub, setBtnSub] = useState('Экономия $4.50 с Kaspi Club');

  const [badgeTone, setBadgeTone] = useState<BadgeTone>('bonus');
  const [badgeSize, setBadgeSize] = useState<'sm' | 'md'>('md');
  const [badgeText, setBadgeText] = useState('−$4.50 с Kaspi Club');

  const [chipActive, setChipActive] = useState(true);
  const [switchChecked, setSwitchChecked] = useState(true);
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [slotSelected, setSlotSelected] = useState(true);
  const [slotSub, setSlotSub] = useState(true);
  const [heroSavings, setHeroSavings] = useState(18);
  const [heroUsed, setHeroUsed] = useState(4);
  const [productCount, setProductCount] = useState(1);
  const [tabMode, setTabMode] = useState<'home' | 'shop'>('shop');

  const activeEntry = useMemo(
    () => KIT_ENTRIES.find((e) => e.id === activeId) || KIT_ENTRIES[2],
    [activeId]
  );

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KIT_ENTRIES;
    return KIT_ENTRIES.filter(
      (e) => e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
    );
  }, [query]);

  const setComponent = (id: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('component', id);
    setSearchParams(next);
  };

  const toggleTheme = () => {
    const next = new URLSearchParams(searchParams);
    next.set('theme', kitTheme === 'Night' ? 'Light' : 'Night');
    setSearchParams(next);
  };

  const previewThemeAttr = kitTheme === 'Night' ? 'dark' : 'light';

  const renderPlayground = () => {
    if (activeEntry.id === 'Palette') {
      return (
        <div className="kit-swatches">
          {PALETTE_SWATCHES.map((s) => (
            <div key={s.name} className="kit-swatch">
              <div className="kit-swatch__color" style={{ background: s.hex }} />
              <div className="kit-swatch__info">
                <strong>{s.name}</strong>
                <code>{s.hex} · var({s.css})</code>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (activeEntry.id === 'Typography') {
      const styles = [
        { name: 'kaspi/title-24-bold', size: 24, weight: 700, sample: '+$8.00 чистой выгоды за декабрь' },
        { name: 'kaspi/title-20-bold', size: 20, weight: 700, sample: 'Способ доставки · Magnum' },
        { name: 'kaspi/body-16-medium', size: 16, weight: 500, sample: 'Бесплатная доставка и 0% сервисного сбора' },
        { name: 'kaspi/body-14-regular', size: 14, weight: 400, sample: 'Осталось 4 из 6 доставок на 5 сервисов до 31 декабря' },
        { name: 'kaspi/caption-12-regular', size: 12, weight: 400, sample: 'Продление 1 января · $10.00 с Kaspi Gold' },
      ];
      return (
        <div className="kit-panel" style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {styles.map((t) => (
            <div key={t.name} style={{ borderBottom: '1px solid rgba(128,128,128,0.16)', paddingBottom: 14 }}>
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#8a8f99', marginBottom: 4 }}>
                {t.name} · {t.size}px / {t.weight}
              </div>
              <div style={{ fontFamily: 'var(--font-kaspi)', fontSize: t.size, fontWeight: t.weight, fontVariantNumeric: 'tabular-nums' }}>
                {t.sample}
              </div>
            </div>
          ))}
        </div>
      );
    }

    let controls: React.ReactNode = null;
    let preview: React.ReactNode = null;
    let variantsMatrix: React.ReactNode = null;

    switch (activeEntry.id) {
      case 'Button':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field">
              Variant
              <select value={btnVariant} onChange={(e) => setBtnVariant(e.target.value as ButtonVariant)}>
                <option value="primary">primary (#0075CA)</option>
                <option value="brand">brand (#F14635)</option>
                <option value="secondary">secondary (#F0F6FF)</option>
                <option value="ghost">ghost</option>
                <option value="destructive">destructive</option>
              </select>
            </label>
            <label className="kit-field">
              Size
              <select value={btnSize} onChange={(e) => setBtnSize(e.target.value as ButtonSize)}>
                <option value="lg">L (48px)</option>
                <option value="md">M (40px)</option>
                <option value="sm">S (32px)</option>
              </select>
            </label>
            <label className="kit-field">
              Label
              <input type="text" value={btnLabel} onChange={(e) => setBtnLabel(e.target.value)} />
            </label>
            <label className="kit-field">
              Subtitle
              <input type="text" value={btnSub} onChange={(e) => setBtnSub(e.target.value)} />
            </label>
            <label className="kit-field-check">
              <input type="checkbox" checked={btnDisabled} onChange={(e) => setBtnDisabled(e.target.checked)} />
              disabled
            </label>
          </div>
        );
        preview = (
          <div style={{ width: 320 }}>
            <KaspiButton variant={btnVariant} size={btnSize} disabled={btnDisabled} subtitle={btnSub || undefined}>
              {btnLabel}
            </KaspiButton>
          </div>
        );
        variantsMatrix = (
          <div className="kit-variants-grid" data-theme={previewThemeAttr}>
            {(['primary', 'brand', 'secondary', 'ghost', 'destructive'] as ButtonVariant[]).map((v) => (
              <div key={v} className="kit-variant-cell">
                <span className="kit-variant-cell__label">variant="{v}"</span>
                <KaspiButton variant={v} size="md">Продолжить</KaspiButton>
              </div>
            ))}
          </div>
        );
        break;

      case 'Badge':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field">
              Tone
              <select value={badgeTone} onChange={(e) => setBadgeTone(e.target.value as BadgeTone)}>
                <option value="bonus">bonus (green)</option>
                <option value="brand">brand (red)</option>
                <option value="blue">blue</option>
                <option value="amber">amber</option>
                <option value="neutral">neutral</option>
              </select>
            </label>
            <label className="kit-field">
              Size
              <select value={badgeSize} onChange={(e) => setBadgeSize(e.target.value as 'sm' | 'md')}>
                <option value="md">md</option>
                <option value="sm">sm</option>
              </select>
            </label>
            <label className="kit-field">
              Text
              <input type="text" value={badgeText} onChange={(e) => setBadgeText(e.target.value)} />
            </label>
          </div>
        );
        preview = <KaspiBadge tone={badgeTone} size={badgeSize}>{badgeText}</KaspiBadge>;
        variantsMatrix = (
          <div className="kit-variants-grid" data-theme={previewThemeAttr}>
            {(['bonus', 'brand', 'blue', 'amber', 'neutral'] as BadgeTone[]).map((t) => (
              <div key={t} className="kit-variant-cell">
                <span className="kit-variant-cell__label">tone="{t}"</span>
                <div><KaspiBadge tone={t}>Kaspi Club</KaspiBadge></div>
              </div>
            ))}
          </div>
        );
        break;

      case 'Chip':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field-check">
              <input type="checkbox" checked={chipActive} onChange={(e) => setChipActive(e.target.checked)} />
              active
            </label>
          </div>
        );
        preview = (
          <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 16, display: 'flex', gap: 8 }}>
            <KaspiChip label="Овощи и фрукты" active={chipActive} count={3} onClick={() => setChipActive((a) => !a)} />
            <KaspiChip label="Молочное" active={!chipActive} count={2} onClick={() => setChipActive((a) => !a)} />
          </div>
        );
        break;

      case 'Switch':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field-check">
              <input type="checkbox" checked={switchChecked} onChange={(e) => setSwitchChecked(e.target.checked)} />
              checked
            </label>
          </div>
        );
        preview = (
          <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 16 }}>
            <KaspiSwitch checked={switchChecked} onChange={setSwitchChecked} label="Автопродление 1 января ($10)" />
          </div>
        );
        break;

      case 'Checkbox':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field-check">
              <input type="checkbox" checked={checkboxChecked} onChange={(e) => setCheckboxChecked(e.target.checked)} />
              checked
            </label>
          </div>
        );
        preview = (
          <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 16, width: 320 }}>
            <KaspiCheckbox
              checked={checkboxChecked}
              onChange={setCheckboxChecked}
              label="Согласен с оплатой $34.00 сегодня"
              sublabel="$24.00 заказ + $10.00 Kaspi Club · далее $10/мес с 1 февраля"
            />
          </div>
        );
        break;

      case 'NavHeader':
        controls = <p style={{ fontSize: 13, color: '#8a8f99', margin: 0 }}>Нативная шапка экрана 48px с поддержкой подзаголовка и кнопки возврата.</p>;
        preview = (
          <div style={{ width: 360, borderRadius: 16, overflow: 'hidden' }}>
            <KaspiNavHeader title="Kaspi Club" subtitle="Активна до 1 января" />
          </div>
        );
        break;

      case 'ListRow':
        controls = <p style={{ fontSize: 13, color: '#8a8f99', margin: 0 }}>Строка списка с табличными цифрами и цветовым акцентом выгоды.</p>;
        preview = (
          <div style={{ width: 350, borderRadius: 16, overflow: 'hidden' }}>
            <KaspiListRow title="Магазин на Kaspi.kz" subtitle="2 доставки в декабре" value="−$9.00" valueTone="green" showChevron />
            <KaspiListRow title="Magnum Продукты" subtitle="2 доставки в декабре" value="−$9.00" valueTone="green" showChevron divider={false} />
          </div>
        );
        break;

      case 'BenefitStrip':
        controls = <p style={{ fontSize: 13, color: '#8a8f99', margin: 0 }}>Полоса выгоды над кнопкой оплаты — паттерн Kaspi Bonus (#DEF8CF / #42760D).</p>;
        preview = (
          <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <KaspiBenefitStrip text="Бесплатная доставка и 0% сбора с Kaspi Club" amount="−$4.50" tone="bonus" />
            <KaspiBenefitStrip text="Все 6 доставок использованы · обновление 1 января" tone="amber" />
          </div>
        );
        break;

      case 'DeliverySlotTile':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field-check">
              <input type="checkbox" checked={slotSelected} onChange={(e) => setSlotSelected(e.target.checked)} />
              selected
            </label>
            <label className="kit-field-check">
              <input type="checkbox" checked={slotSub} onChange={(e) => setSlotSub(e.target.checked)} />
              isSubscription ($0 · подписка)
            </label>
          </div>
        );
        preview = (
          <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 16 }}>
            <KaspiDeliverySlotTile
              day="сегодня"
              time={slotSub ? '19:00 – 21:00' : '⚡ к 18:00'}
              tag={slotSub ? '$0 · подписка' : '$3 + $1.50'}
              isSubscription={slotSub}
              selected={slotSelected}
              onClick={() => setSlotSelected((s) => !s)}
            />
          </div>
        );
        break;

      case 'SavingsHero':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field">
              Экономия за месяц ($)
              <input type="number" step="4.5" min="0" max="27" value={heroSavings} onChange={(e) => setHeroSavings(Number(e.target.value))} />
            </label>
            <label className="kit-field">
              Использовано доставок (из 6)
              <input type="number" min="0" max="6" value={heroUsed} onChange={(e) => setHeroUsed(Number(e.target.value))} />
            </label>
          </div>
        );
        preview = <KaspiSavingsHero grossSavings={heroSavings} deliveriesUsed={heroUsed} />;
        break;

      case 'CartDock':
        controls = <p style={{ fontSize: 13, color: '#8a8f99', margin: 0 }}>Белый док оплаты (#FFFFFF, верхние углы 20px) с синей CTA-кнопкой.</p>;
        preview = (
          <KaspiCartDock
            benefitText="С Kaspi Club доставка и сбор $0"
            benefitAmount="−$4.50"
            total={24}
            oldTotal={28.5}
            ctaLabel="Оплатить $24.00"
          />
        );
        break;

      case 'ProductCard':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field">
              Количество в корзине
              <input type="number" min="0" max="9" value={productCount} onChange={(e) => setProductCount(Number(e.target.value))} />
            </label>
          </div>
        );
        preview = (
          <div style={{ background: 'var(--surface-card)', padding: 16, borderRadius: 20 }}>
            <KaspiProductCard
              name="Молоко Parmalat 3,5%, 1 л"
              unit="$2.25 / шт"
              price={4.5}
              oldPrice={5.3}
              discount="-15%"
              rating="4.9 (840)"
              photo={`${import.meta.env.BASE_URL}photos/milk.png?v=4`}
              count={productCount}
              onIncrement={() => setProductCount((c) => c + 1)}
              onDecrement={() => setProductCount((c) => Math.max(0, c - 1))}
            />
          </div>
        );
        break;

      case 'BottomSheet':
        controls = <p style={{ fontSize: 13, color: '#8a8f99', margin: 0 }}>Модальная шторка iOS для конфликта слота и управления подпиской.</p>;
        preview = (
          <KaspiBottomSheet
            title="Время 19:00–21:00 только что заняли"
            description="Корзина и адрес сохранены. Выберите ближайшее бесплатное окно завтра или срочную доставку."
            primaryLabel="Завтра 10:00–12:00 ($0)"
            secondaryLabel="Срочная к 18:00 (+$4.50)"
          />
        );
        break;

      case 'TabBar':
        controls = (
          <div className="kit-control-group">
            <label className="kit-field">
              Mode
              <select value={tabMode} onChange={(e) => setTabMode(e.target.value as 'home' | 'shop')}>
                <option value="home">home (4 вкладки)</option>
                <option value="shop">shop (5 вкладок)</option>
              </select>
            </label>
          </div>
        );
        preview = <KaspiTabBar mode={tabMode} />;
        break;
    }

    return (
      <>
        <div className="kit-playground">
          <div className="kit-panel">
            <h3>Свойства</h3>
            {controls}
          </div>
          <div className="kit-panel">
            <div className="kit-preview-head">
              <span>{kitTheme}</span>
              <a
                href={`${FIGMA_FILE_URL}?node-id=${activeEntry.figmaNode}`}
                target="_blank"
                rel="noreferrer"
              >
                Figma ↗
              </a>
            </div>
            <div className="kit-canvas" data-theme={previewThemeAttr}>
              {preview}
            </div>
          </div>
        </div>

        {variantsMatrix && (
          <div>
            <label className="kit-variants-toggle">
              <input
                type="checkbox"
                checked={showAllVariants}
                onChange={(e) => setShowAllVariants(e.target.checked)}
              />
              Все варианты · {activeEntry.variants}
            </label>
            {showAllVariants && variantsMatrix}
          </div>
        )}
      </>
    );
  };

  return (
    <div className={`kit-page ${kitTheme === 'Light' ? 'kit-light' : ''}`}>
      <aside className="kit-sidebar">
        <Link to="/" className="kit-brand">
          <span className="kit-brand__mark">K</span>
          <div>
            <div className="kit-brand__title">Kaspi Club</div>
            <div className="kit-brand__sub">Дизайн-система</div>
          </div>
        </Link>

        <input
          type="search"
          className="kit-search"
          placeholder="Найти компонент"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <nav aria-label="Компоненты дизайн-системы">
          {GROUPS.map((group) => {
            const items = filteredEntries.filter((e) => e.group === group);
            if (!items.length) return null;
            return (
              <div key={group} className="kit-nav-group">
                <div className="kit-nav-group__title">{group}</div>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`kit-nav-item ${activeEntry.id === item.id ? 'is-active' : ''}`}
                    onClick={() => setComponent(item.id)}
                  >
                    <span>{item.name}</span>
                    <span className="kit-nav-item__count">{item.variants}</span>
                  </button>
                ))}
              </div>
            );
          })}
        </nav>

        <div className="kit-sidebar-footer">
          5 атомы · 4 молекулы · 5 организмы · 16 токенов
        </div>
      </aside>

      <main className="kit-main">
        <div className="kit-topbar">
          <div className="kit-breadcrumb">
            <Link to="/">← Экраны</Link>
            <span>/</span>
            <span>Kaspi Club / UI Kit</span>
          </div>
          <button type="button" className="kit-theme-btn" onClick={toggleTheme}>
            {kitTheme === 'Night' ? 'Светлая тема' : 'Тёмная тема'}
          </button>
        </div>

        <header className="kit-header">
          <div>
            <div className="kit-category-tag">{activeEntry.group}</div>
            <h1>{activeEntry.name}</h1>
            <p>{activeEntry.description}</p>
          </div>
          <span className="kit-version-pill">React · v1.0</span>
        </header>

        {renderPlayground()}

        <footer className="kit-main-footer">
          Kaspi Club UI Kit · 16 разделов, 103 варианта — синхронизировано с Kaspi Core DS и Figma
        </footer>
      </main>
    </div>
  );
};
