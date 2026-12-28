// Auto-ported Kaspi iOS Interactive Prototype Engine for React
const ASSET_BASE = import.meta.env.BASE_URL || "/";

export function createKaspiEngine(els, callbacks = {}) {
  let destroyed = false;
/* =========================================================
   KASPI SUBSCRIPTION PROTOTYPE · AUTHENTIC 2026 iOS UI
   Crafted directly from live screenshots in ref_iphone/:
   - IMG_1082 (Magnum Cart + Floating Blue Bar + 5-tab Shop)
   - IMG_1088 (Способ доставки + Red/Gray Horizontal Slots)
   - IMG_1099 (#DEF8CF + #58A000 Dock Benefit Strip)
   - IMG_1076 & IMG_1100 (Sheets with Red Checks & Blue Text CTA)
   - kaspi1_h1280.mp4 (4-tab Home Bar with 3-line Сервисы)
   ========================================================= */

const ICONS = {
  backBlack: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  share: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/></svg>`,
  checkSm: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  checkLg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  chevronRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`,
  chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#757575" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  chevronUp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#757575" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>`,
  clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  pin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>`,
  card: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>`,
  bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 016 0"/></svg>`,
  grocery: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h14l-1.5 9h-11L5 10z"/><path d="M8 10l3-5"/><path d="M16 10l-3-5"/></svg>`,
  pharmacy: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F14635" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M9 6V4.5A1.5 1.5 0 0110.5 3h3A1.5 1.5 0 0115 4.5V6"/><path d="M12 10v6M9 13h6"/></svg>`,
  restaurants: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F14635" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v7a3 3 0 006 0V3M10 3v18"/><path d="M18 3v18M18 3c-2 2-2.5 5-2.5 8H18"/></svg>`,
  ecoShop: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F14635" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 001.5 1.2h8.8a1.5 1.5 0 001.4-1.1L21 7.5H6.2"/><circle cx="9.5" cy="19.5" r="1.4" fill="#F14635" stroke="none"/><circle cx="17.5" cy="19.5" r="1.4" fill="#F14635" stroke="none"/></svg>`,
  ecoMagnum: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#F50F64"/><path d="M5.6 15.8L7.4 8.6h2.1l1.2 4.3 2.5-4.3h2.2l-1.8 7.2h-1.8l1.1-4.5-2.6 4.5H8.8l-1-4.4-1 4.4H5.6z" fill="#FFFFFF"/><path d="M15.6 9.8h2.6l-.4 1.4h-2.5l.3-1.4zm-.5 2.1h2.4l-.4 1.3h-2.3l.3-1.3z" fill="#FFFFFF" fill-opacity="0.88"/></svg>`,
  ecoPets: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F14635" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="8.5" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="16.5" cy="8.5" r="1.8"/><circle cx="19" cy="12.5" r="1.6"/><path d="M8.5 14.2c1-1.4 2.1-2.2 3.5-2.2s2.5.8 3.5 2.2c1.1 1.5 1.5 3.8-.5 4.6-1.2.5-2.1-.1-3-.1s-1.8.6-3 .1c-2-.8-1.6-3.1-.5-4.6z"/></svg>`,
  spark: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"/></svg>`,
  /* 4-Tab Official Kaspi Home Icons (antigravity/icons/svg/tab-*.svg) */
  tabHome: `<svg width="24" height="24" viewBox="0 0 28 28" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.95 2.82913L4.20002 9.39163C3.75935 9.72212 3.50002 10.2408 3.50002 10.7916V23.9166C3.50002 24.8831 4.28352 25.6666 5.25002 25.6666H9.91668L10.0852 25.6586C10.9726 25.5738 11.6667 24.8263 11.6667 23.9166V18.6666H16.3333V23.9166C16.3333 24.8831 17.1168 25.6666 18.0833 25.6666H22.75C23.7165 25.6666 24.5 24.8831 24.5 23.9166V10.7916C24.5 10.2408 24.2407 9.72212 23.8 9.39163L15.05 2.82913C14.4278 2.36246 13.5722 2.36246 12.95 2.82913ZM13.9988 4.95713L22.1667 11.0833V23.3333H18.6667V18.0833C18.6667 17.1168 17.8832 16.3333 16.9167 16.3333H11.0833L10.9148 16.3413C10.0274 16.4261 9.33335 17.1736 9.33335 18.0833V23.3333H5.83335V11.0821L13.9988 4.95713ZM10.5 12.8333H17.5C18.1443 12.8333 18.6667 13.3556 18.6667 14C18.6667 14.6443 18.1443 15.1666 17.5 15.1666H10.5C9.85568 15.1666 9.33335 14.6443 9.33335 14C9.33335 13.3556 9.85568 12.8333 10.5 12.8333Z" fill="currentColor"/></svg>`,
  tabQr: `<svg width="24" height="24" viewBox="0 0 28 28" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.16667 2.91663C1.16667 1.95013 1.95017 1.16663 2.91667 1.16663H8.16667C8.811 1.16663 9.33334 1.68896 9.33334 2.33329C9.33334 2.97762 8.811 3.49996 8.16667 3.49996H3.50001V8.16663C3.50001 8.81096 2.97767 9.33329 2.33334 9.33329C1.68901 9.33329 1.16667 8.81096 1.16667 8.16663V2.91663ZM18.6667 2.33329C18.6667 1.68896 19.189 1.16663 19.8333 1.16663H25.0833C26.0498 1.16663 26.8333 1.95013 26.8333 2.91663V8.16663C26.8333 8.81096 26.311 9.33329 25.6667 9.33329C25.0223 9.33329 24.5 8.81096 24.5 8.16663V3.49996H19.8333C19.189 3.49996 18.6667 2.97762 18.6667 2.33329ZM2.33334 18.6666C2.97767 18.6666 3.50001 19.189 3.50001 19.8333V24.5H8.16667C8.811 24.5 9.33334 25.0223 9.33334 25.6666C9.33334 26.311 8.811 26.8333 8.16667 26.8333H2.91667C1.95018 26.8333 1.16667 26.0498 1.16667 25.0833V19.8333C1.16667 19.189 1.68901 18.6666 2.33334 18.6666ZM25.6667 18.6666C26.311 18.6666 26.8333 19.189 26.8333 19.8333V25.0833C26.8333 26.0498 26.0498 26.8333 25.0833 26.8333H19.8333C19.189 26.8333 18.6667 26.311 18.6667 25.6666C18.6667 25.0223 19.189 24.5 19.8333 24.5H24.5V19.8333C24.5 19.189 25.0223 18.6666 25.6667 18.6666ZM7.58336 7.58325V11.0833H11.0834V7.58325H7.58336ZM6.41669 5.24992C5.77236 5.24992 5.25003 5.77225 5.25003 6.41658V12.2499C5.25003 12.8943 5.77236 13.4166 6.41669 13.4166H12.25C12.8944 13.4166 13.4167 12.8943 13.4167 12.2499V6.41659C13.4167 5.77225 12.8944 5.24992 12.25 5.24992H6.41669ZM16.9167 11.0833V7.58325H20.4167V11.0833H16.9167ZM14.5834 6.41658C14.5834 5.77225 15.1057 5.24992 15.75 5.24992H21.5834C22.2277 5.24992 22.75 5.77225 22.75 6.41659V12.2499C22.75 12.8943 22.2277 13.4166 21.5834 13.4166H15.75C15.1057 13.4166 14.5834 12.8943 14.5834 12.2499V6.41658ZM7.58336 16.9166V20.4166H11.0834V16.9166H7.58336ZM6.41669 14.5833C5.77236 14.5833 5.25003 15.1056 5.25003 15.7499V21.5833C5.25003 22.2276 5.77236 22.7499 6.41669 22.7499H12.25C12.8944 22.7499 13.4167 22.2276 13.4167 21.5833V15.7499C13.4167 15.1056 12.8944 14.5833 12.25 14.5833H6.41669ZM15.75 14.5833H20.0279V16.9166H16.9167V20.028H14.5834V15.7499C14.5834 15.1056 15.1057 14.5833 15.75 14.5833ZM22.75 17.3058H20.4167V20.4166H17.3057V22.7499H21.5834C22.2277 22.7499 22.75 22.2276 22.75 21.5833V17.3058ZM8.45834 8.45829H10.2083V10.2083H8.45834V8.45829ZM19.5417 8.45833H17.7917V10.2083H19.5417V8.45833ZM17.7917 17.7917H19.5417V19.5417H17.7917V17.7917ZM10.2083 17.7917H8.45832V19.5417H10.2083V17.7917Z" fill="currentColor"/></svg>`,
  tabMsg: `<svg width="24" height="24" viewBox="0 0 28 28" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.08643 2.33337C4.46008 2.33337 2.33334 4.46138 2.33334 7.08646V16.5926C2.33334 19.0721 4.23053 21.1079 6.65433 21.3263V23.5927C6.65433 24.8034 8.03502 25.4943 9.00387 24.7679L13.5679 21.3457H20.9136C23.5399 21.3457 25.6667 19.2177 25.6667 16.5926V7.08646C25.6667 4.46138 23.5399 2.33337 20.9136 2.33337H7.08643ZM4.92594 7.08646C4.92594 5.89334 5.89478 4.92597 7.08643 4.92597H20.9136C22.1052 4.92597 23.0741 5.89334 23.0741 7.08646V16.5926C23.0741 17.7858 22.1052 18.7531 20.9136 18.7531H13.1932C12.8759 18.7531 12.5653 18.8563 12.3121 19.047L9.24692 21.3457V20.2222C9.24692 19.411 8.58865 18.7531 7.77846 18.7531H7.08643C5.89478 18.7531 4.92594 17.7858 4.92594 16.5926V7.08646ZM14 14C14.9554 14 15.7284 13.2261 15.7284 12.2716C15.7284 11.3171 14.9554 10.5433 14 10.5433C13.0447 10.5433 12.2716 11.3171 12.2716 12.2716C12.2716 13.2261 13.0447 14 14 14ZM20.4612 13.4382C20.1439 13.7836 19.6916 14 19.1852 14C18.2299 14 17.4568 13.2261 17.4568 12.2716C17.4568 11.3171 18.2299 10.5433 19.1852 10.5433C19.6882 10.5433 20.1439 10.7589 20.4579 11.103C20.7414 11.4106 20.9136 11.821 20.9136 12.2716C20.9136 12.7213 20.7414 13.1308 20.4612 13.4382ZM8.81483 14C9.77017 14 10.5432 13.2261 10.5432 12.2716C10.5432 11.3171 9.77017 10.5433 8.81483 10.5433C7.85948 10.5433 7.08643 11.3171 7.08643 12.2716C7.08643 13.2261 7.85948 14 8.81483 14Z" fill="currentColor"/></svg>`,
  tabMenu: `<svg width="24" height="24" viewBox="0 0 28 28" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.40174 4.66663H25.6651V6.99996H2.40174V4.66663ZM2.40173 12.8332H25.6651V15.1665H2.40173V12.8332ZM25.6651 20.9999H2.40173V23.3332H25.6651V20.9999Z" fill="currentColor"/></svg>`,
  /* 5-Tab Shop Icons (IMG_1082) */
  shopStore: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/><path d="M5 12v8h14v-8"/></svg>`,
  shopHeart: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5l-7.2-6.8A4.8 4.8 0 0112 7a4.8 4.8 0 017.2 6.7L12 20.5z"/></svg>`,
  shopHeartFilled: `<svg width="21" height="21" viewBox="0 0 24 24" fill="#F14635" stroke="#F14635" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5l-7.2-6.8A4.8 4.8 0 0112 7a4.8 4.8 0 017.2 6.7L12 20.5z"/></svg>`,
  shopCart: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 10.5a1.5 1.5 0 001.5 1.2h8.8a1.5 1.5 0 001.4-1.1L21 8H6.5"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17.5" cy="19.5" r="1.3"/></svg>`,
  shopOrders: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="2.2"/><path d="M9 8.5h6M9 12.5h6M9 16.5h4"/></svg>`,
  shopKasper: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="6" fill="url(#kg)"/><rect x="5.5" y="7" width="8.5" height="9.5" rx="3" fill="#FFFFFF"/><circle cx="8.2" cy="11.5" r="1.2" fill="#2A2E6E"/><circle cx="11.6" cy="11.5" r="1.2" fill="#2A2E6E"/><defs><linearGradient id="kg" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop stop-color="#38BDF8"/><stop offset="1" stop-color="#4F46E5"/></linearGradient></defs></svg>`,
  /* Kaspi-style miniature 3D-feel SVG spot illustrations (like IMG_1088) */
  artDelivery: `<svg width="68" height="68" viewBox="0 0 68 68" fill="none"><ellipse cx="34" cy="59" rx="22" ry="4" fill="rgba(0,0,0,0.08)"/><rect x="10" y="24" width="32" height="30" rx="6" fill="url(#boxFront)"/><path d="M10 30C10 26.6863 12.6863 24 16 24H36C39.3137 24 42 26.6863 42 30V33H10V30Z" fill="#E3A857"/><rect x="22" y="24" width="8" height="12" rx="1.5" fill="#FFF3DC" fill-opacity="0.85"/><path d="M16 44H28" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="2.5" stroke-linecap="round"/><circle cx="47" cy="24" r="14" fill="url(#pinGrad)"/><circle cx="47" cy="24" r="9.5" fill="#FFFFFF"/><path d="M47 18.5V24L50.5 26" stroke="#58A000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="boxFront" x1="10" y1="24" x2="42" y2="54" gradientUnits="userSpaceOnUse"><stop stop-color="#F6C57A"/><stop offset="1" stop-color="#D9943B"/></linearGradient><linearGradient id="pinGrad" x1="33" y1="10" x2="61" y2="38" gradientUnits="userSpaceOnUse"><stop stop-color="#76C41B"/><stop offset="1" stop-color="#42760D"/></linearGradient></defs></svg>`,
  artEcosystem: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none"><rect x="6" y="10" width="36" height="36" rx="12" fill="url(#ecoBag)"/><path d="M18 14C18 10.6863 20.6863 8 24 8C27.3137 8 30 10.6863 30 14" stroke="#F14635" stroke-width="2.6" stroke-linecap="round"/><circle cx="39" cy="38" r="12" fill="url(#ecoGreen)"/><text x="39" y="42" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Roboto, sans-serif">$0</text><rect x="14" y="22" width="14" height="3" rx="1.5" fill="#FFFFFF" fill-opacity="0.85"/><rect x="14" y="28" width="10" height="3" rx="1.5" fill="#FFFFFF" fill-opacity="0.55"/><defs><linearGradient id="ecoBag" x1="6" y1="10" x2="42" y2="46" gradientUnits="userSpaceOnUse"><stop stop-color="#FF6A5B"/><stop offset="1" stop-color="#F14635"/></linearGradient><linearGradient id="ecoGreen" x1="27" y1="26" x2="51" y2="50" gradientUnits="userSpaceOnUse"><stop stop-color="#76C41B"/><stop offset="1" stop-color="#42760D"/></linearGradient></defs></svg>`
};

const CART_ITEMS = [
  { id: "milk", cat: "dairy", photo: `${ASSET_BASE}photos/milk.png?v=5`, emoji: "🥛", name: "Молоко Parmalat 3,5%, 1 л", unit: "$2.25 / шт", qty: "2 шт", discount: "-15%", oldPrice: 5.30, price: 4.50, rating: "4.9 (840)" },
  { id: "chicken", cat: "meat", photo: `${ASSET_BASE}photos/meat.png?v=5`, emoji: "🍗", name: "Филе куриное охлаждённое", unit: "$8.50 / кг", qty: "1 кг", discount: "-12%", oldPrice: 9.65, price: 8.50, rating: "4.8 (615)" },
  { id: "tomato", cat: "produce", photo: `${ASSET_BASE}photos/tomato.png?v=5`, emoji: "🍅", name: "Томаты черри на ветке", unit: "$6.00 / кг", qty: "1.2 кг", discount: "-20%", oldPrice: 9.00, price: 7.20, rating: "4.8 (430)" },
  { id: "bread", cat: "bakery", photo: `${ASSET_BASE}photos/bread.png?v=6`, emoji: "🥖", name: "Хлеб ремесленный на закваске, 500 г", unit: "$3.80 / шт", qty: "1 шт", discount: null, oldPrice: null, price: 3.80, rating: "4.9 (290)" }
];

const MAGNUM_CATALOG_EXTRAS = [
  { id: "banana", cat: "produce", photo: `${ASSET_BASE}photos/banana.png?v=5`, emoji: "🍌", name: "Банан Эквадор 1.3 кг", unit: "$1.80 / кг", qty: "1.3 кг", discount: "-19%", oldPrice: 2.90, price: 2.35, rating: "4.9 (1 441)" },
  { id: "cucumber", cat: "produce", photo: `${ASSET_BASE}photos/cucumber.png?v=5`, emoji: "🥒", name: "Огурцы тепличные Миринда", unit: "$2.10 / кг", qty: "0.5 кг", discount: "-6%", oldPrice: 2.35, price: 2.20, rating: "4.6 (497)" },
  { id: "lemon", cat: "produce", photo: `${ASSET_BASE}photos/lemon.png?v=5`, emoji: "🍋", name: "Лимоны свежие Турция 1 кг", unit: "$3.20 / кг", qty: "1 кг", discount: "-25%", oldPrice: 4.25, price: 3.20, rating: "4.8 (338)" },
  { id: "cheese", cat: "dairy", photo: `${ASSET_BASE}photos/cheese.png?v=5`, emoji: "🧀", name: "Сыр творожный Natura 150 г", unit: "$3.10 / шт", qty: "1 шт", discount: "-10%", oldPrice: 3.45, price: 3.10, rating: "4.7 (123)" },
  { id: "eggs", cat: "dairy", photo: `${ASSET_BASE}photos/eggs.png?v=5`, emoji: "🥚", name: "Яйца куриные отборные С1, 10 шт", unit: "$2.40 / уп", qty: "10 шт", discount: "-11%", oldPrice: 2.70, price: 2.40, rating: "4.9 (982)" },
  { id: "yogurt", cat: "dairy", photo: `${ASSET_BASE}photos/yogurt.png?v=5`, emoji: "🥣", name: "Йогурт греческий натуральный, 250 г", unit: "$1.85 / шт", qty: "1 шт", discount: null, oldPrice: null, price: 1.85, rating: "4.9 (412)" },
  { id: "pasta", cat: "grocery", photo: `${ASSET_BASE}photos/pasta.png?v=5`, emoji: "🍝", name: "Спагетти Barilla №5, 500 г", unit: "$1.95 / уп", qty: "500 г", discount: "-15%", oldPrice: 2.30, price: 1.95, rating: "4.9 (1 120)" },
  { id: "oliveoil", cat: "grocery", photo: `${ASSET_BASE}photos/oliveoil.png?v=5`, emoji: "🫒", name: "Масло оливковое Extra Virgin, 500 мл", unit: "$6.90 / шт", qty: "500 мл", discount: "-18%", oldPrice: 8.40, price: 6.90, rating: "4.8 (285)" },
  { id: "water", cat: "drinks", photo: `${ASSET_BASE}photos/water.png?v=5`, emoji: "💧", name: "Вода минеральная Evian без газа, 1.5 л", unit: "$1.10 / шт", qty: "1.5 л", discount: null, oldPrice: null, price: 1.10, rating: "4.9 (734)" },
  { id: "orange", cat: "drinks", photo: `${ASSET_BASE}photos/orange.png?v=5`, emoji: "🍊", name: "Сок апельсиновый и цитрусы, 1 л", unit: "$2.60 / шт", qty: "1 л", discount: "-10%", oldPrice: 2.90, price: 2.60, rating: "4.7 (319)" },
  { id: "coffee", cat: "drinks", photo: `${ASSET_BASE}photos/coffee.png?v=5`, emoji: "☕", name: "Кофе молотый Lavazza Crema, 250 г", unit: "$5.40 / уп", qty: "250 г", discount: "-16%", oldPrice: 6.45, price: 5.40, rating: "4.9 (876)" },
  { id: "rice", cat: "grocery", photo: `${ASSET_BASE}photos/rice.png?v=5`, emoji: "🍚", name: "Рис Басмати длиннозёрный, 900 г", unit: "$2.80 / уп", qty: "900 г", discount: null, oldPrice: null, price: 2.80, rating: "4.8 (405)" },
  { id: "tea", cat: "drinks", photo: `${ASSET_BASE}photos/tea.png?v=5`, emoji: "🍵", name: "Чай листовой ароматный, 100 г", unit: "$2.30 / уп", qty: "100 г", discount: "-12%", oldPrice: 2.60, price: 2.30, rating: "4.8 (528)" }
];

const ALL_MAGNUM_PRODUCTS = [...CART_ITEMS, ...MAGNUM_CATALOG_EXTRAS];

const SHOP_PRODUCTS = [
  { id: "macbook", cat: "electronics", photo: `${ASSET_BASE}photos/macbook.png?v=5`, name: "Apple MacBook Air 15 / Apple M5 / 24 ГБ / SSD 512 ГБ", price: 1172.00, oldPrice: null, tag: "3% Б", tagColor: "var(--kaspi-green)", rating: "5.0", reviews: "(8)", isShop: true },
  { id: "sony", cat: "electronics", photo: `${ASSET_BASE}photos/headphones.png?v=5`, name: "Наушники Sony WH-CH520 чёрный", price: 49.00, oldPrice: 58.00, tag: "-15%", tagColor: "", rating: "4.9", reviews: "(1 240)", isShop: true }
];

const SLOTS = {
  express: {
    id: "express",
    tileTime: "⚡ к 18:00",
    tileDay: "сегодня",
    tileTag: "$3 + $1.50",
    title: "Сегодня к 18:00 (срочная)",
    deliveryFee: 3.00,
    serviceFee: 1.50,
    isSub: false,
    desc: "Срочная доставка $3 · сервисный сбор $1.50"
  },
  sub_today: {
    id: "sub_today",
    tileTime: "19:00 - 21:00",
    tileDay: "сегодня",
    tileTag: "$0 · подписка",
    title: "Сегодня, 19:00–21:00",
    deliveryFee: 0,
    serviceFee: 0,
    isSub: true,
    desc: "Бесплатно с Kaspi Club · 0% сервисного сбора"
  },
  sub_tomorrow: {
    id: "sub_tomorrow",
    tileTime: "10:00 - 12:00",
    tileDay: "завтра",
    tileTag: "$0 · подписка",
    title: "Завтра, 10:00–12:00",
    deliveryFee: 0,
    serviceFee: 0,
    isSub: true,
    desc: "Бесплатно с Kaspi Club · 0% сервисного сбора"
  }
};

const MAIN_STEPS = [
  { id: "home", num: "H0", label: "Главная Kaspi.kz" },
  { id: "shop", num: "Ш0", label: "Магазин на Kaspi.kz" },
  { id: "magnum", num: "М0", label: "Витрина Magnum" },
  { id: "services", num: "H1", label: "Сервисы и профиль" },
  { id: "s0", num: "S0", label: "Заказ в Магазине → Magnum" },
  { id: "s1", num: "S1", label: "Корзина Magnum" },
  { id: "s2", num: "S2", label: "Выбор времени доставки" },
  { id: "s3", num: "S3", label: "Оформление и оплата" },
  { id: "s4", num: "S4", label: "Заказ принят" },
  { id: "s5", num: "S5", label: "Повтор заказа через неделю" },
  { id: "s6", num: "S6", label: "Сообщения (29 декабря)" },
  { id: "s7", num: "S7", label: "Kaspi Club · Итоги декабря" },
  { id: "s8", num: "S8", label: "Продление 1 января" }
];

const REACTIVATION_STEPS = [
  { id: "r0", num: "R0", label: "Корзина без подписки ($28.50)" },
  { id: "r1", num: "R1", label: "Сравнение: $28.50 или $34" },
  { id: "r2", num: "R2", label: "Возобновление Kaspi Club" },
  { id: "r3", num: "R3", label: "Kaspi Club активен, заказ принят" },
  { id: "r4", num: "R4", label: "Обычная доставка без подписки" },
  { id: "r5", num: "R5", label: "Заказ оформлен ($28.50)" }
];

const EDGE_CASES = [
  { id: "edge_a", tag: "Кейс A", name: "Выгода ниже $10 ($4.50)" },
  { id: "edge_b", tag: "Кейс B", name: "Время 19:00–21:00 заняли" },
  { id: "edge_c", tag: "Кейс C", name: "Все 6 доставок потрачены" },
  { id: "edge_d", tag: "Кейс D", name: "Отключение продления" }
];

const RATIONALE = {
  home: {
    badge: "Точка входа H0 · Главная Kaspi.kz",
    title: "Подписку видно сразу с Главной",
    text: "Алия может зайти в Магазин, открыть витрину Magnum или проверить выгоду подписки в один тап — без пушей и назойливых баннеров.",
    metric: "Цель: находимость подписки и переход во 2-й сервис"
  },
  shop: {
    badge: "Витрина Магазина · Ш0",
    title: "Магазин и Magnum — в одном шаге друг от друга",
    text: "На карточках сразу видно, что доставка $0 с Kaspi Club. Плитка Magnum и баннер ниже переводят покупателя из Магазина в продукты.",
    metric: "Цель: связать привычный Магазин с Magnum"
  },
  magnum: {
    badge: "Витрина Magnum · М0",
    title: "Доставка $0 видна ещё до корзины",
    text: "Попробуйте добавить или убрать товары кнопками «+» и «−» — сумма и счётчик корзины пересчитаются по всему сценарию.",
    metric: "Цель: убрать страх платной доставки на старте"
  },
  services: {
    badge: "Точка входа H1 · Сервисы",
    title: "Подписка в профиле без поиска по меню",
    text: "В «Сервисах» сразу видны статус подписки, остаток доставок и все 5 сервисов с бесплатной доставкой.",
    metric: "Цель: быстрый доступ к управлению без пуша"
  },
  orders: {
    badge: "Мои заказы · История",
    title: "Список заказов с видимой экономией Kaspi Club",
    text: "На каждом заказе из Магазина и Magnum видна экономия −$4.50. Нажмите на заказ Magnum №501892, чтобы открыть чек и повторить корзину.",
    metric: "Цель: удобный повтор заказа и память о выгоде"
  },
  s0: {
    badge: "Экран S0 · Заказ в Магазине → Magnum",
    title: "Мягко переводим из Магазина в Magnum",
    text: "Подписчики уходят, потому что пользуются только одним сервисом. После заказа в Магазине показываем остаток 4 из 6 доставок и предлагаем применить их в Magnum.",
    metric: "Влияет на: активацию 2-го сервиса и рост GMV"
  },
  s1: {
    badge: "Экран S1 · Корзина Magnum",
    title: "Подсказка встроена в привычную строку доставки",
    text: "На месте обычной строки «до бесплатной доставки» показываем, что в 19:00–21:00 доставка и сбор будут $0. Ни одного лишнего шага.",
    metric: "Не мешает оформлению — путь до оплаты прежний"
  },
  s2: {
    badge: "Экран S2 · Способ доставки",
    title: "Переключите время и посмотрите, как меняется цена",
    text: "Нажмите на «19:00–21:00»: слот станет красным, а над кнопкой оплаты появится зелёная строка с экономией $4.50.",
    metric: "Влияет на: выбор 2-часовых окон и экономику доставки"
  },
  s3: {
    badge: "Экран S3 · Оформление заказа",
    title: "Показываем окупаемость ещё до оплаты",
    text: "Уже на 3-м заказе экономия достигает $13.50 при цене подписки $10. Человек видит выгоду в момент оплаты, а не в конце месяца.",
    metric: "Влияет на: ощущение выгоды и NPS"
  },
  s4: {
    badge: "Экран S4 · Заказ принят",
    title: "Понятный остаток и честное правило отмены",
    text: "Сразу показываем, сколько доставок осталось (3 из 6) и что при отмене заказа до сборки доставка вернётся обратно.",
    metric: "Влияет на: доверие к условиям подписки"
  },
  s5: {
    badge: "Экран S5 · Повтор через неделю",
    title: "Продукты возвращают клиента каждую неделю",
    text: "Кнопка «Повторить заказ» собирает корзину заново. Четвёртый заказ доводит экономию до $18 — это уже +$8 чистой выгоды.",
    metric: "Влияет на: удержание во 2-й и 3-й месяц"
  },
  s6: {
    badge: "Экран S6 · Сообщения (29 декабря)",
    title: "Напоминаем об итогах за 3 дня до списания",
    text: "Заранее присылаем короткий итог в «Сообщения»: сэкономили $18, в плюсе на $8, продление 1 января. Никаких неожиданных списаний.",
    metric: "Влияет на: снижение отмен перед продлением"
  },
  s7: {
    badge: "Экран S7 · Kaspi Club",
    title: "Прозрачный расчёт до каждого заказа",
    text: "Главное число — честная выгода после вычета $10 (+$8.00). Нажмите на «Магазин» или «Magnum», чтобы увидеть список конкретных заказов.",
    metric: "Цель: закрыть жалобу «не понимаю, за что плачу»"
  },
  s8: {
    badge: "Экран S8 · 1 января",
    title: "Спокойное продление на новый месяц",
    text: "1 января счётчик обновляется до 6 доставок на все 5 сервисов, а история экономии за декабрь сохраняется.",
    metric: "Итог: первое успешное продление"
  },
  edge_a: {
    badge: "Краевой кейс A · Мало заказов",
    title: "Если выгода меньше $10 ($4.50)",
    text: "Не прячем цифры: честно показываем $4.50, подсказываем, где ещё потратить 5 доставок, и оставляем открытую кнопку отключения.",
    metric: "Сохраняет доверие даже при низкой активности"
  },
  edge_b: {
    badge: "Краевой кейс B · Конфликт слота",
    title: "Если бесплатное время заняли перед оплатой",
    text: "Корзина и адрес не пропадают. Шторка предлагает ближайшее бесплатное окно завтра или срочную доставку с понятной ценой.",
    metric: "Не теряем заказ и не списываем доплату скрыто"
  },
  edge_c: {
    badge: "Краевой кейс C · Лимит исчерпан",
    title: "Когда все 6 доставок уже использованы",
    text: "Заранее предупреждаем в корзине, что следующие 6 доставок появятся 1 января, и напоминаем, что подписка уже сэкономила $27.",
    metric: "Убирает негатив от ограничения лимита"
  },
  edge_d: {
    badge: "Краевой кейс D · Отключение",
    title: "Честная отмена без тёмных паттернов",
    text: "Отключить продление можно в 2 тапа. Оставшиеся доставки действуют до конца месяца, а причина отмены помогает улучшать продукт.",
    metric: "Сохраняет NPS и собирает реальные причины ухода"
  },
  r0: {
    badge: "Возврат R0 · Корзина без подписки",
    title: "Обычный заказ доступен сразу, без навязывания",
    text: "Подписка закончилась. Можно спокойно купить за $28.50 ($24 товары + $4.50 доставка и сбор) или нажать на строку сравнения.",
    metric: "Не мешаем разовой покупке и ничего не подключаем скрыто"
  },
  r1: {
    badge: "Возврат R1 · Сравнение двух цен",
    title: "Честное сравнение: $28.50 сейчас или $34 с подпиской",
    text: "С подпиской сегодня дороже на $5.50 ($24 + $10), но за 3 заказа в месяц клиент выходит в плюс на $3.50. Обе суммы показаны рядом.",
    metric: "Влияет на: осознанный возврат и рост GMV"
  },
  r2: {
    badge: "Возврат R2 · Возобновление",
    title: "Подключение только по явному согласию",
    text: "Клиент сам выбирает бесплатное время доставки и ставит галочку согласия на $34 сегодня и $10 с 1 февраля. Кнопка «Отмена» возвращает в корзину.",
    metric: "Исключает жалобы на случайное списание"
  },
  r3: {
    badge: "Возврат R3 · Подписка активна",
    title: "Заказ принят, подписка снова работает",
    text: "Подтверждаем заказ на $24 и продление подписки до 1 февраля. Осталось 5 из 6 доставок. При отмене заказа $10 повторно не спишутся.",
    metric: "Итог: клиент вернулся вместе с реальным заказом"
  },
  r4: {
    badge: "Возврат R4 · Разовый заказ",
    title: "Обычная доставка без повторных уговоров",
    text: "Если подписка не нужна, человек спокойно оформляет платную доставку за $28.50 — без всплывающих баннеров.",
    metric: "Сохраняет конверсию редких покупателей"
  },
  r5: {
    badge: "Возврат R5 · Заказ оформлен",
    title: "Покупка за $28.50 прошла без трения",
    text: "Клиент получил заказ без лишних вопросов. Даже без подписки Kaspi сохраняет оборот и доверие.",
    metric: "Guardrail: ноль потерь конверсии среди редких покупателей"
  }
};

function createInitialState() {
  return {
    screen: "home",
    sheet: null, // null | 'conflict' | 'cancel'
    selectedSlot: "express",
    draftSlot: "sub_tomorrow",
    deliveriesUsed: 2, // 2 in Магазин (4 left out of 6)
    maxDeliveries: 6,
    isRepeatFlow: false,
    expandedServices: { shop: false, grocery: true },
    autoRenew: true,
    remindBeforeRenewal: true,
    cancelReason: null,
    reactSlot: "sub_today",
    reactConsent: false,
    reactSubscribed: false,
    paymentMethod: "gold",
    spendBonuses: false,
    hideBalances: false,
    paymentContext: "s3",
    deliveryMode: "courier",
    theme: "light",
    cart: { milk: 1, chicken: 1, tomato: 1, bread: 1 },
    unselectedCart: {},
    shopCart: {},
    magnumFilter: "all",
    magnumCatKey: "all",
    magnumSort: "popular",
    favorites: { macbook: true, sony: true, milk: true, tomato: true, coffee: true },
    favTab: "products",
    favFilter: "all",
    testMode: false
  };
}

let state = createInitialState();
let toastTimer = null;

const { viewport: $viewport, sheetBackdrop: $sheetBackdrop, bottomSheet: $bottomSheet, toast: $toast, statusTime: $statusTime, phoneScreen: $phoneScreen } = els;

function fmtMoneyFull(n) {
  return "$" + n.toFixed(2);
}

function getActiveCartItems() {
  return ALL_MAGNUM_PRODUCTS
    .filter(p => (state.cart[p.id] || 0) > 0)
    .map(p => {
      const count = state.cart[p.id];
      return {
        ...p,
        count,
        lineTotal: +(p.price * count).toFixed(2),
        lineOldTotal: p.oldPrice ? +(p.oldPrice * count).toFixed(2) : null,
        qtyLabel: count === 1 ? p.qty : `${count} × ${p.qty}`
      };
    });
}

function getCartCount() {
  return Object.values(state.cart).reduce((acc, n) => acc + (n || 0), 0);
}

function fmtItemsCount(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} товар`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} товара`;
  return `${n} товаров`;
}

function getCartSubtotal() {
  return +getActiveCartItems().reduce((acc, item) => acc + item.lineTotal, 0).toFixed(2);
}

function getMonthlySavings() {
  if (state.screen === "edge_a") return 4.50;
  if (state.screen === "edge_c") return 27.00;
  if (["s6", "s7", "edge_d"].includes(state.screen)) {
    return Math.max(state.deliveriesUsed, 4) * 4.50;
  }
  if (state.screen === "s8") return 0;
  return state.deliveriesUsed * 4.50;
}

function getDeliveriesLeft() {
  if (state.screen === "edge_a") return 5;
  if (state.screen === "edge_c") return 0;
  if (["s6", "s7", "edge_d"].includes(state.screen)) {
    return Math.max(0, state.maxDeliveries - Math.max(state.deliveriesUsed, 4));
  }
  if (state.screen === "s8") return 6;
  return Math.max(0, state.maxDeliveries - state.deliveriesUsed);
}

function showToast(msg) {
  clearTimeout(toastTimer);
  $toast.textContent = msg;
  $toast.hidden = false;
  toastTimer = setTimeout(() => {
    $toast.hidden = true;
  }, 2600);
}

function navigate(screenId, opts = {}) {
  if (!opts.silent && callbacks.onNavigate && screenId !== state.screen) {
    callbacks.onNavigate(screenId);
  }
  state.screen = screenId;
  state.sheet = opts.sheet || null;

  if (screenId === "s0") {
    state.deliveriesUsed = 2;
    state.selectedSlot = "express";
    state.isRepeatFlow = false;
  } else if (screenId === "s1") {
    if (!opts.keepSlot) state.selectedSlot = "express";
    if (!opts.keepProgress && state.deliveriesUsed > 2 && !state.isRepeatFlow) {
      state.deliveriesUsed = 2;
    }
  } else if (screenId === "s2") {
    if (opts.fromSidebar && !opts.keepSlot) {
      state.selectedSlot = "express"; // show immediate switch moment to 19:00-21:00
    }
  } else if (screenId === "s3") {
    if (opts.fromSidebar && state.selectedSlot === "express") {
      state.selectedSlot = "sub_today";
    }
  } else if (screenId === "s4") {
    if (opts.fromSidebar) {
      if (state.deliveriesUsed < 3) state.deliveriesUsed = 3;
      if (state.isRepeatFlow && state.deliveriesUsed < 4) state.deliveriesUsed = 4;
      if (state.selectedSlot === "express") state.selectedSlot = "sub_today";
    }
  } else if (screenId === "s5") {
    if (state.deliveriesUsed < 3) state.deliveriesUsed = 3;
  } else if (screenId === "s6" || screenId === "s7") {
    if (state.deliveriesUsed < 4) state.deliveriesUsed = 4;
  } else if (screenId === "edge_a") {
    state.expandedServices.shop = true;
  } else if (screenId === "edge_b") {
    state.selectedSlot = "sub_today";
    state.draftSlot = "sub_tomorrow";
    state.sheet = "conflict";
  } else if (screenId === "edge_d") {
    state.sheet = "cancel";
  }

  render();
}

/* Authentic 4-Tab SuperApp Home Bar (kaspi1_h1280.mp4) */
function renderHomeTabBar(activeTab, unreadCount = 0) {
  return `
    <nav class="kaspi-tabbar tabs-4" aria-label="Навигация Kaspi">
      <button class="tab-item ${activeTab === 'home' ? 'active' : ''}" data-action="tab-home" type="button">
        ${ICONS.tabHome}
        <span>Главная</span>
      </button>
      <button class="tab-item ${activeTab === 'qr' ? 'active' : ''}" data-action="tab-noop" type="button">
        ${ICONS.tabQr}
        <span>Kaspi QR</span>
      </button>
      <button class="tab-item ${activeTab === 'msg' ? 'active' : ''}" data-action="tab-msg" type="button">
        ${unreadCount > 0 ? `<span class="tab-badge">${unreadCount}</span>` : ""}
        ${ICONS.tabMsg}
        <span>Сообщения</span>
      </button>
      <button class="tab-item ${activeTab === 'services' ? 'active' : ''}" data-action="tab-sub" type="button">
        ${ICONS.tabMenu}
        <span>Сервисы</span>
      </button>
    </nav>
  `;
}

/* Authentic 5-Tab Shop / Magnum Bar (IMG_1082, IMG_1091) */
function renderShopTabBar(activeTab, cartCount = 4) {
  return `
    <nav class="kaspi-tabbar tabs-5" aria-label="Навигация Магазина">
      <button class="tab-item ${activeTab === 'store' ? 'active' : ''}" data-action="go-shop" type="button">
        ${ICONS.shopStore}
        <span>Магазин</span>
      </button>
      <button class="tab-item ${activeTab === 'fav' ? 'active' : ''}" data-action="go-favorites" type="button">
        ${activeTab === 'fav' ? ICONS.shopHeartFilled : ICONS.shopHeart}
        <span>Избранное</span>
      </button>
      <button class="tab-item ${activeTab === 'cart' ? 'active' : ''}" data-action="go-cart" type="button">
        ${cartCount > 0 ? `<span class="tab-badge">${cartCount}</span>` : ""}
        ${ICONS.shopCart}
        <span>Корзина</span>
      </button>
      <button class="tab-item ${activeTab === 'orders' ? 'active' : ''}" data-action="go-orders" type="button">
        ${ICONS.shopOrders}
        <span>Мои заказы</span>
      </button>
      <button class="tab-item" data-action="tab-kasper" type="button">
        ${ICONS.shopKasper}
        <span>Kasper</span>
      </button>
    </nav>
  `;
}

/* =========================================================
   SCREEN RENDERERS
   ========================================================= */

function renderScreenHome() {
  const left = getDeliveriesLeft();
  const saved = getMonthlySavings();
  const searchSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;

  return `
    <div class="kaspi-home-top">
      <div class="kaspi-search-pill">
        ${searchSvg}
        <span>Поиск по Kaspi.kz</span>
      </div>
      <button class="kaspi-cart-icon-btn" data-action="go-cart" type="button" aria-label="Корзина">
        ${ICONS.shopCart}
        ${getCartCount() > 0 ? `<span class="mini-badge">${getCartCount()}</span>` : ""}
      </button>
    </div>

    <div class="scroll-area has-tabbar" style="padding-top:0;gap:12px;">
      <div class="kaspi-service-grid" style="margin:0 -14px;">
        <button class="kaspi-grid-item" data-action="go-shop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Shop.png" alt="Магазин" /></span>
          <span>Магазин</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Bank.png" alt="Мой Банк" /></span>
          <span>Мой Банк</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Payments.png" alt="Платежи" /></span>
          <span>Платежи</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Transfers.png" alt="Переводы" /></span>
          <span>Переводы</span>
        </button>
        <button class="kaspi-grid-item" data-action="go-magnum" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Magnum.png" alt="Magnum" /></span>
          <span>Magnum</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Travel.png" alt="Travel" /></span>
          <span>Travel</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Gov.png" alt="Госуслуги" /></span>
          <span>Госуслуги</span>
        </button>
        <button class="kaspi-grid-item" data-action="go-services" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Ad.png" alt="Объявления" /></span>
          <span>Объявления</span>
        </button>
      </div>

      <!-- Native Kaspi financial & subscription tiles -->
      <div class="kaspi-fin-grid">
        <button class="kaspi-fin-tile" data-action="go-sub" type="button" style="border:1.5px solid var(--kaspi-green-tint);">
          <span class="kaspi-fin-badge" style="background:var(--kaspi-green);">$0</span>
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Kaspi Club</div>
            <div style="font-size:11.5px;color:var(--kaspi-green-dark);font-weight:500;">${saved > 0 ? `Выгода ${fmtMoneyFull(saved)}` : `${left} доставок за $0`}</div>
          </div>
        </button>
        <button class="kaspi-fin-tile" data-action="tab-noop" type="button">
          <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/KaspiRed.png" alt="Kaspi Red+" />
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Kaspi Red+</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">Рассрочка 0-0-4</div>
          </div>
        </button>
        <button class="kaspi-fin-tile" data-action="tab-noop" type="button">
          <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/Deposit.png" alt="Депозит" />
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Депозит</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">Ставка 20%</div>
          </div>
        </button>
        <button class="kaspi-fin-tile" data-action="tab-noop" type="button">
          <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/CashCredit.png" alt="Кредит" />
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Кредит</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">До 2 млн ₸</div>
          </div>
        </button>
      </div>

      <!-- Context bridge card right on Home -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
              <span style="font-size:15.5px;font-weight:700;color:var(--text-primary);">Осталось ${left} из 6 доставок</span>
            </div>
            <div class="footnote">
              Действуют в 5 сервисах.<br/> В корзине MAGNUM 4 товара на $24.00 — выберите удобное время и получите доставку за $0.
            </div>
          </div>
          <img class="kaspi-3d-art" src="${ASSET_BASE}photos/3d/02-services-bag.png" alt="" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:stretch;">
          <button class="btn btn-primary" style="min-height:44px;height:44px;padding:0 12px;font-size:14px;" data-action="go-magnum" type="button">
            Витрина MAGNUM
          </button>
          <button class="btn-secondary-soft" style="min-height:44px;height:44px;padding:0 12px;font-size:14px;" data-action="go-s0" type="button">
            Заказ Магазина
          </button>
        </div>
      </div>

      <!-- Home Product Showcase Rail (matching Kaspi Home Screen 1) -->
      <div class="section-heading">
        <span>Товары со скидкой</span>
        <button class="link-btn" style="font-size:13.5px;font-weight:500;" data-action="go-magnum" type="button">Все</button>
      </div>
      <div class="home-product-rail">
        ${CART_ITEMS.map(item => `
          <button class="product-card" data-action="go-magnum" type="button">
            <div class="product-media">
              <img src="${item.photo}" alt="${item.name}" />
              ${item.discount ? `<span class="product-disc-tag">${item.discount}</span>` : `<span class="product-disc-tag" style="background:var(--kaspi-green);">3% Б</span>`}
            </div>
            <div class="product-price-row">
              <span class="product-price-now ${item.oldPrice ? '' : 'regular'}">${fmtMoneyFull(item.price)}</span>
              ${item.oldPrice ? `<span class="product-price-old">${fmtMoneyFull(item.oldPrice)}</span>` : ""}
            </div>
            <div class="product-name">${item.name}</div>
          </button>
        `).join("")}
      </div>
    </div>

    ${renderHomeTabBar("home", 1)}
  `;
}

function renderScreenShop() {
  const searchSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;
  const camSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8a2 2 0 012-2h2l1.5-2h5L16 6h2a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8z"/><circle cx="12" cy="13" r="3.5"/></svg>`;
  const closeSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  const shopCount = Object.values(state.shopCart || {}).reduce((a, b) => a + (b || 0), 0);
  const shopTotal = SHOP_PRODUCTS.reduce((sum, p) => sum + p.price * ((state.shopCart && state.shopCart[p.id]) || 0), 0);

  const catIcons = {
    all: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none"><rect x="3" y="3" width="9" height="9" rx="2.5" fill="#D1D5DB"/><rect x="15" y="3" width="9" height="9" rx="2.5" fill="#D1D5DB"/><rect x="3" y="15" width="9" height="9" rx="2.5" fill="#D1D5DB"/><circle cx="19" cy="19" r="4.2" stroke="#F14635" stroke-width="2.2"/><path d="M22 22l3 3" stroke="#F14635" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    clothes: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none"><path d="M9 5l5 3 5-3 4 4-3 3v11H8V12L5 9l4-4z" fill="#A16207" fill-opacity="0.18" stroke="#78350F" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
    shoes: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none"><path d="M4 18c0-2 1.5-3.5 3.5-4l4-4 3 2c2 1.2 5 1.5 8 1.5 1.5 0 2.5 1 2.5 2.5v2.5c0 1-.8 1.5-1.8 1.5H5.5C4.5 20 4 19 4 18z" fill="#1D4ED8" fill-opacity="0.18" stroke="#1E40AF" stroke-width="1.7" stroke-linejoin="round"/><path d="M4 18.5h21" stroke="#1E40AF" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    certs: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none"><rect x="4" y="8" width="20" height="13" rx="3" fill="#FB7185" fill-opacity="0.22" stroke="#E11D48" stroke-width="1.7"/><path d="M14 8v13M4 13h20" stroke="#E11D48" stroke-width="1.7"/><path d="M14 8c-1.8-2.5-4.5-2.5-4.5-.5S12 8 14 8zm0 0c1.8-2.5 4.5-2.5 4.5-.5S16 8 14 8z" stroke="#E11D48" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    pharmacy: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none"><rect x="4" y="7" width="20" height="15" rx="4" fill="#F14635" fill-opacity="0.14" stroke="#F14635" stroke-width="1.8"/><path d="M10 7V5.5A1.5 1.5 0 0111.5 4h5A1.5 1.5 0 0118 5.5V7" stroke="#F14635" stroke-width="1.8"/><path d="M14 11v7M10.5 14.5h7" stroke="#F14635" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    appliances: `<svg width="26" height="26" viewBox="0 0 28 28" fill="none"><rect x="6" y="4" width="16" height="20" rx="3" fill="#E5E7EB" stroke="#6B7280" stroke-width="1.7"/><circle cx="14" cy="15.5" r="4.5" fill="#FFFFFF" stroke="#6B7280" stroke-width="1.7"/><path d="M9 7.5h4" stroke="#6B7280" stroke-width="1.8" stroke-linecap="round"/></svg>`
  };

  const shopCategories = [
    { id: "all", label: "Все категории", icon: catIcons.all, action: "tab-noop" },
    { id: "clothes", label: "Одежда", icon: catIcons.clothes, action: "tab-noop" },
    { id: "shoes", label: "Обувь", icon: catIcons.shoes, action: "tab-noop" },
    { id: "pc", label: "Компьютеры", photo: `${ASSET_BASE}photos/macbook.png?v=5`, action: "tab-noop" },
    { id: "gadgets", label: "Гаджеты", photo: `${ASSET_BASE}photos/headphones.png?v=5`, action: "tab-noop" },
    { id: "magnum", label: "Magnum", photo: `${ASSET_BASE}icons/png/Magnum.png`, action: "go-magnum", fullImg: true },
    { id: "certs", label: "Сертификаты", icon: catIcons.certs, action: "tab-noop" },
    { id: "club", label: "Kaspi Club", badge: "$0", action: "go-sub" },
    { id: "pharmacy", label: "Аптека", icon: catIcons.pharmacy, action: "tab-noop" },
    { id: "appliances", label: "Техника", icon: catIcons.appliances, action: "tab-noop" }
  ];

  return `
    <div class="kaspi-home-top">
      <button class="nav-icon-btn" style="width:30px;height:30px;" data-action="go-delivery" type="button" aria-label="Адрес">${ICONS.pin}</button>
      <div class="kaspi-search-pill" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:8px;">${searchSvg}<span>Поиск товара</span></span>
        <span style="color:var(--text-secondary);display:inline-flex;">${camSvg}</span>
      </div>
      <button class="magnum-close-circle" data-action="tab-home" type="button" aria-label="Закрыть">${closeSvg}</button>
    </div>

    <div class="scroll-area ${shopCount > 0 ? 'has-cart-dock' : 'has-tabbar'}" style="padding-top:0;gap:8px;">
      <!-- Top White Island: Promo Carousel + 2x5 Categories -->
      <div class="catalog-top-island" style="display:flex;flex-direction:column;gap:12px;">
        <div class="shop-promo-rail">
          <button class="shop-promo-card holiday" data-action="go-magnum" type="button">
            <div class="shop-promo-badges">
              <span class="shop-promo-badge red">до −50%</span>
              <span class="shop-promo-badge green">до ⚡ 15% Б</span>
            </div>
            <div class="shop-promo-footer red">
              <strong>Новогодняя акция</strong>
              <span>11–31 декабря</span>
            </div>
          </button>
          <button class="shop-promo-card home" data-action="go-magnum" type="button">
            <div class="shop-promo-title">Выгодные находки для дома</div>
            <div class="shop-promo-badges">
              <span class="shop-promo-badge green">до ⚡ 10% Б</span>
              <span class="shop-promo-badge red">до −50%</span>
            </div>
          </button>
          <button class="shop-promo-card tech" data-action="go-sub" type="button">
            <div class="shop-promo-title">Всё с Kaspi Club</div>
            <div class="shop-promo-badges">
              <span class="shop-promo-badge green">доставка $0</span>
            </div>
          </button>
        </div>

        <div class="shop-cat-grid">
          ${shopCategories.map(c => `
            <button class="shop-cat-tile" data-action="${c.action}" type="button">
              <span class="shop-cat-box ${c.badge ? 'club' : ''} ${c.fullImg ? 'full' : ''}">
                ${c.badge
                  ? `<span class="shop-cat-club-badge">${c.badge}</span>`
                  : c.photo
                    ? `<img src="${c.photo}" alt="${c.label}" />`
                    : c.icon}
              </span>
              <span class="shop-cat-lbl">${c.label}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Bottom White Island: Recommended Products + Magnum Bridge -->
      <div class="catalog-main-island">
        <div style="font-size:18px;font-weight:700;color:var(--text-primary);margin:0 0 10px;">
          Вас могут заинтересовать
        </div>

        <div class="product-grid">
          ${SHOP_PRODUCTS.map(item => {
            const qty = (state.shopCart && state.shopCart[item.id]) || 0;
            const isFav = !!(state.favorites && state.favorites[item.id]);
            return `
              <div class="product-card shop-home-card">
                <div class="product-media">
                  <img src="${item.photo}" alt="${item.name}" />
                  <button class="product-fav-btn ${isFav ? 'active' : ''}" data-action="toggle-favorite" data-id="${item.id}" type="button" aria-label="Избранное">${isFav ? ICONS.shopHeartFilled : ICONS.shopHeart}</button>
                  <span class="product-disc-tag" ${item.tagColor ? `style="background:${item.tagColor};"` : ""}>${item.tag}</span>
                  ${qty > 0 ? `
                    <div class="product-in-cart-pill">
                      <button class="product-pill-btn" data-action="shop-dec" data-id="${item.id}" type="button" aria-label="Уменьшить">−</button>
                      <span>${qty}</span>
                      <button class="product-pill-btn" data-action="shop-inc" data-id="${item.id}" type="button" aria-label="Добавить">+</button>
                    </div>
                  ` : `
                    <button class="product-plus-btn" data-action="shop-inc" data-id="${item.id}" type="button" aria-label="Добавить в корзину">+</button>
                  `}
                </div>
                <div class="product-price-row">
                  <span class="product-price-now ${item.oldPrice ? '' : 'regular'}">${fmtMoneyFull(item.price)}</span>
                  ${item.oldPrice ? `<span class="product-price-old">${fmtMoneyFull(item.oldPrice)}</span>` : ""}
                </div>
                <span class="product-sub-pill">Доставка $0 с Kaspi Club</span>
                <div class="product-name">${item.name}</div>
                <div class="product-rating"><strong>${item.rating}</strong><span class="star-red">★</span><span>${item.reviews}</span></div>
              </div>
            `;
          }).join("")}
        </div>

        <button class="card" style="text-align:left;border:1px solid var(--border-subtle);cursor:pointer;font-family:inherit;width:100%;margin-top:12px;" data-action="go-magnum" type="button">
          <div style="display:flex;align-items:center;gap:12px;">
            <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/Magnum.png" alt="Magnum" style="width:40px;height:40px;" />
            <div style="flex:1;">
              <div style="font-size:15px;font-weight:700;color:var(--text-primary);">Продукты из Magnum</div>
              <div class="footnote" style="color:var(--kaspi-green-dark);font-weight:500;">Доставка и сбор $0 с Kaspi Club</div>
            </div>
            ${ICONS.chevronRight}
          </div>
        </button>
      </div>
    </div>

    ${shopCount > 0 ? `
      <div class="cart-floating-wrap">
        <button class="cart-blue-bar" data-action="go-s0" type="button">
          <div class="cart-bar-left">
            <span class="cart-bar-total">${fmtMoneyFull(shopTotal)}</span>
            <span class="cart-bar-count">${fmtItemsCount(shopCount)} · доставка $0</span>
          </div>
          <span class="cart-bar-cta">Оформить</span>
        </button>
      </div>
    ` : ""}

    ${renderShopTabBar("store", getCartCount() + shopCount)}
  `;
}

function renderScreenFavorites() {
  const closeSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  const sortSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M7 4l-3 3M7 4l3 3"/><path d="M17 20V4M17 20l-3-3M17 20l3-3"/></svg>`;
  const shopCount = Object.values(state.shopCart || {}).reduce((a, b) => a + (b || 0), 0);
  const totalCart = getCartCount() + shopCount;

  const allCatalog = [
    ...SHOP_PRODUCTS,
    ...ALL_MAGNUM_PRODUCTS.map(p => ({
      ...p,
      tag: p.discount || "3% Б",
      tagColor: p.discount ? "" : "var(--kaspi-green)",
      rating: p.rating.split(" ")[0],
      reviews: p.rating.split(" ").slice(1).join("\u00A0"),
      isShop: false
    }))
  ];

  const favMap = state.favorites || {};
  let favItems = allCatalog.filter(item => favMap[item.id]);

  if (state.favFilter === "food") {
    favItems = favItems.filter(item => !item.isShop);
  } else if (state.favFilter === "electronics") {
    favItems = favItems.filter(item => item.cat === "electronics");
  }

  favItems.sort((a, b) => {
    if (state.magnumSort === "price_asc") return a.price - b.price;
    if (state.magnumSort === "price_desc") return b.price - a.price;
    if (state.magnumSort === "rating") return parseFloat(b.rating) - parseFloat(a.rating);
    return 0;
  });

  const favFilterChips = [
    { id: "all", label: "Все" },
    { id: "food", label: "Продукты питания" },
    { id: "electronics", label: "Электроника" }
  ];

  const emptySellersSvg = `
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <rect x="12" y="10" width="44" height="44" rx="11" fill="#E6E7EB"/>
      <circle cx="22.5" cy="22" r="2.6" fill="#FFFFFF"/>
      <rect x="28.5" y="19.5" width="19" height="5" rx="2.5" fill="#FFFFFF"/>
      <circle cx="22.5" cy="32" r="2.6" fill="#FFFFFF"/>
      <rect x="28.5" y="29.5" width="15" height="5" rx="2.5" fill="#FFFFFF"/>
      <circle cx="22.5" cy="42" r="2.6" fill="#FFFFFF"/>
      <rect x="28.5" y="39.5" width="11" height="5" rx="2.5" fill="#FFFFFF"/>
      <path d="M51 62l-10.2-9.6A7.2 7.2 0 0151 42.2a7.2 7.2 0 0110.2 10.2L51 62z" fill="#F14635" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>
  `;

  return `
    <div class="kaspi-nav fav-navbar">
      <button class="nav-icon-btn" data-action="go-shop" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="kaspi-nav-title">Избранное</div>
      <button class="magnum-close-circle" data-action="go-shop" type="button" aria-label="Закрыть">${closeSvg}</button>
    </div>

    <div class="fav-segmented-wrap">
      <div class="fav-segmented" role="tablist" aria-label="Раздел избранного">
        <button class="fav-seg-btn ${state.favTab === 'products' ? 'active' : ''}" data-action="set-fav-tab" data-tab="products" type="button" role="tab" aria-selected="${state.favTab === 'products'}">Товары</button>
        <button class="fav-seg-btn ${state.favTab === 'sellers' ? 'active' : ''}" data-action="set-fav-tab" data-tab="sellers" type="button" role="tab" aria-selected="${state.favTab === 'sellers'}">Продавцы</button>
      </div>
    </div>

    <div class="scroll-area has-tabbar fav-scroll">
      ${state.favTab === "products" ? `
        <div class="catalog-filters fav-filters">
          <button class="catalog-chip sort-btn fav-sort-icon-btn" data-action="open-sort-sheet" type="button" aria-label="Сортировка">
            ${sortSvg}
          </button>
          ${favFilterChips.map(ch => `
            <button class="catalog-chip fav-chip ${state.favFilter === ch.id ? 'active' : ''}" data-action="set-fav-filter" data-filter="${ch.id}" type="button">
              ${ch.label}
            </button>
          `).join("")}
        </div>

        ${favItems.length > 0 ? `
          <div class="product-grid fav-grid">
            ${favItems.map(item => {
              const qty = item.isShop
                ? ((state.shopCart && state.shopCart[item.id]) || 0)
                : ((state.cart && state.cart[item.id]) || 0);
              const cartAction = item.isShop ? "shop-inc" : "cart-inc";
              return `
                <div class="product-card fav-product-card">
                  <div class="product-media">
                    <img src="${item.photo}" alt="${item.name}" />
                    <button class="product-fav-btn active" data-action="toggle-favorite" data-id="${item.id}" type="button" aria-label="Убрать из избранного">${ICONS.shopHeartFilled}</button>
                    ${item.tag ? `<span class="product-disc-tag" ${item.tagColor ? `style="background:${item.tagColor};"` : ""}>${item.tag}</span>` : ""}
                  </div>
                  <div class="product-price-row">
                    <span class="product-price-now ${item.oldPrice ? '' : 'regular'}">${fmtMoneyFull(item.price)}</span>
                    ${item.oldPrice ? `<span class="product-price-old">${fmtMoneyFull(item.oldPrice)}</span>` : ""}
                  </div>
                  <span class="product-sub-pill">Доставка $0 с Kaspi Club</span>
                  <div class="product-name">${item.name}</div>
                  <div class="fav-card-bottom">
                    <div class="product-rating"><strong>${item.rating}</strong><span class="star-red">★</span><span>${item.reviews || ""}</span></div>
                    <button class="fav-cart-btn ${qty > 0 ? 'has-qty' : ''}" data-action="${cartAction}" data-id="${item.id}" type="button" aria-label="В корзину">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 10.5a1.5 1.5 0 001.5 1.2h8.8a1.5 1.5 0 001.4-1.1L21 8H6.5"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17.5" cy="19.5" r="1.3"/></svg>
                      ${qty > 0 ? `<span class="fav-cart-qty">${qty}</span>` : ""}
                    </button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `
          <div class="fav-empty-state">
            ${emptySellersSvg}
            <div class="fav-empty-title">Вы пока не добавили товары в избранное</div>
          </div>
        `}
      ` : `
        <div class="fav-empty-state">
          ${emptySellersSvg}
          <div class="fav-empty-title">Вы пока не добавили продавцов в избранное</div>
        </div>
      `}
    </div>

    ${renderShopTabBar("fav", totalCart)}
  `;
}

const MAGNUM_SORT_LABELS = {
  popular: "Популярные",
  new: "Новинки",
  price_asc: "Сначала дешевые",
  price_desc: "Сначала дорогие",
  rating: "Высокий рейтинг"
};

function renderScreenMagnum() {
  const searchSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;
  const camSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
  const sortSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3"/></svg>`;
  const left = getDeliveriesLeft();
  const count = getCartCount();
  const subtotal = getCartSubtotal();

  const catImg = (file) => `${ASSET_BASE}photos/magnum-category/${file}`;
  const categories = [
    { key: "all", id: "all", label: "Новый год", photo: catImg("new-year.png") },
    { key: "discount", id: "discount", label: "Товары со скидками", photo: catImg("special-offers.png") },
    { key: "healthy", id: "produce", label: "Здоровое питание", photo: catImg("healthy-food.png") },
    { key: "dairy", id: "dairy", label: "Молочные продукты", photo: catImg("dairy-products.png") },
    { key: "meat", id: "meat", label: "Мясо и птица", photo: catImg("meat-poultry.png") },
    { key: "produce", id: "produce", label: "Овощи и фрукты", photo: catImg("fruit-vegetables.png") },
    { key: "fish", id: "meat", label: "Рыба и морепродукты", photo: catImg("fish-seafood.png") },
    { key: "bakery", id: "bakery", label: "Хлеб и выпечка", photo: catImg("bread-baked-goods.png") },
    { key: "sausages", id: "meat", label: "Колбасы и сосиски", photo: catImg("sausages-deli-meats.png") },
    { key: "drinks", id: "drinks", label: "Сок, вода и напитки", photo: catImg("juices-soda-drinks.png") },
    { key: "sweets", id: "bakery", label: "Сладости и выпечка", photo: catImg("sweets-pastries.png") },
    { key: "baking", id: "grocery", label: "Все для выпечки", photo: catImg("baking-supplies.png") },
    { key: "grocery", id: "grocery", label: "Макароны и крупы", photo: catImg("pasta-grains.png") },
    { key: "oil", id: "grocery", label: "Масло и соусы", photo: catImg("oils-sauces.png") },
    { key: "sugar", id: "grocery", label: "Сахар, соль и специи", photo: catImg("sugar-salt-spices.png") },
    { key: "canned", id: "grocery", label: "Консервы и соления", photo: catImg("canned-pickled-foods.png") },
    { key: "frozen", id: "dairy", label: "Замороженные продукты", photo: catImg("frozen-food.png") },
    { key: "snacks", id: "grocery", label: "Чипсы, орехи и снэки", photo: catImg("chips-nuts-snacks.png") },
    { key: "ready", id: "bakery", label: "Готовая еда", photo: catImg("ready-made-meals.png") },
    { key: "alcohol", id: "drinks", label: "Алкоголь", photo: catImg("alcoholic-drinks.png") },
    { key: "coffee", id: "drinks", label: "Чай и кофе", photo: catImg("tea-coffee.png") },
    { key: "kids", id: "all", label: "Детские товары", photo: catImg("kids-products.png") },
    { key: "cleaning", id: "all", label: "Бытовая химия", photo: catImg("household-cleaning.png") },
    { key: "home_goods", id: "all", label: "Товары для дома", photo: catImg("household-goods.png") },
    { key: "beauty", id: "all", label: "Косметика и гигиена", photo: catImg("beauty-personal-care.png") },
    { key: "pets", id: "all", label: "Товары для животных", photo: catImg("pet-supplies.png") }
  ];

  let products = ALL_MAGNUM_PRODUCTS.filter(item => {
    if (state.magnumFilter === "all") return true;
    if (state.magnumFilter === "discount") return Boolean(item.discount);
    return item.cat === state.magnumFilter;
  });

  products = [...products].sort((a, b) => {
    if (state.magnumSort === "price_asc") return a.price - b.price;
    if (state.magnumSort === "price_desc") return b.price - a.price;
    if (state.magnumSort === "rating") return parseFloat(b.rating) - parseFloat(a.rating);
    if (state.magnumSort === "new") return b.id.localeCompare(a.id);
    return 0;
  });

  const filterChips = [
    { id: "all", label: "Все" },
    { id: "discount", label: "Со скидкой" },
    { id: "produce", label: "Овощи и фрукты" },
    { id: "dairy", label: "Молочное" },
    { id: "grocery", label: "Бакалея" },
    { id: "drinks", label: "Напитки" }
  ];

  return `
    <div class="kaspi-home-top">
      <button class="nav-icon-btn" style="width:32px;height:32px;" data-action="go-shop" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="kaspi-search-pill" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:8px;">${searchSvg}<span>Поиск в Magnum</span></span>
        <span style="color:var(--text-secondary);display:inline-flex;">${camSvg}</span>
      </div>
      <button class="magnum-close-circle" data-action="tab-home" type="button" aria-label="Закрыть">✕</button>
    </div>

    <div class="scroll-area has-cart-dock" style="padding-top:0;gap:8px;">
      <!-- Top White Island: Address + Promo Carousel + 2-Row Categories -->
      <div class="catalog-top-island" style="display:flex;flex-direction:column;gap:12px;">
        <button style="display:flex;align-items:center;justify-content:space-between;gap:10px;border:none;background:transparent;padding:0;width:100%;text-align:left;cursor:pointer;font-family:inherit;" data-action="go-delivery" type="button">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;color:var(--text-primary);flex-shrink:0;">${ICONS.pin}</span>
            <div>
              <div style="font-size:15px;font-weight:600;color:var(--text-primary);">улица Толе би, 120</div>
              <div class="footnote" style="color:var(--kaspi-green-dark);font-weight:500;">Доставка сегодня с 19:00 до 21:00 · $0 (${left} из 6)</div>
            </div>
          </div>
          ${ICONS.chevronRight}
        </button>

        <!-- Horizontal Promo Banners -->
        <div class="magnum-promo-rail">
          <button class="magnum-promo-card club" data-action="go-sub" type="button">
            <span class="magnum-promo-brand">magnum</span>
            <span class="magnum-promo-yellow">$0 доставка · 0% сбор</span>
            <span class="magnum-promo-sub">с Kaspi Club · осталось ${left} из 6</span>
            <img class="magnum-promo-img" src="${ASSET_BASE}photos/tomato.png?v=5" alt="" />
          </button>
          <button class="magnum-promo-card sale" data-action="set-magnum-filter" data-filter="discount" type="button">
            <span style="font-size:13px;font-weight:700;line-height:1.2;max-width:130px;">Выгода каждый день</span>
            <span class="magnum-promo-red">до −25%</span>
            <span class="magnum-promo-sub">Свежие продукты и бакалея</span>
            <img class="magnum-promo-img" src="${ASSET_BASE}photos/bread.png?v=6" alt="" />
          </button>
        </div>

        <!-- 2-Row Horizontal Category Grid -->
        <div class="magnum-cat-grid">
          ${categories.map(c => `
            <button class="magnum-cat-tile ${(state.magnumCatKey || state.magnumFilter) === c.key ? 'active' : ''}" data-action="set-magnum-filter" data-filter="${c.id}" data-key="${c.key}" type="button">
              <span class="magnum-cat-box">
                <img src="${c.photo}" alt="${c.label}" />
              </span>
              <span class="magnum-cat-lbl">${c.label}</span>
            </button>
          `).join("")}
        </div>
        <!-- Wide Promo Banner (matching real Magnum Супер скидки banner) -->
        <button class="magnum-wide-banner" data-action="set-magnum-filter" data-filter="discount" type="button">
          <div class="magnum-wide-banner__left">
            <span class="magnum-promo-brand" style="font-size:17px;">magnum</span>
            <span style="font-size:11px;font-weight:700;color:#42760D;text-transform:uppercase;letter-spacing:0.03em;">Kaspi Club</span>
            <span class="magnum-wide-banner__big">−25%</span>
          </div>
          <div class="magnum-wide-banner__tiles">
            <span class="magnum-wide-mini"><img src="${ASSET_BASE}photos/milk.png?v=5" alt="" /><span>−15%</span></span>
            <span class="magnum-wide-mini"><img src="${ASSET_BASE}photos/tomato.png?v=5" alt="" /><span>−20%</span></span>
            <span class="magnum-wide-mini"><img src="${ASSET_BASE}photos/lemon.png?v=5" alt="" /><span>−25%</span></span>
            <span class="magnum-wide-mini"><img src="${ASSET_BASE}photos/coffee.png?v=5" alt="" /><span>−16%</span></span>
          </div>
        </button>

        <!-- Horizontal Discount Rail: Товары со скидками (matching real Magnum home) -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:2px;">
          <div style="font-size:18px;font-weight:700;color:var(--text-primary);">Товары со скидками</div>
          <button class="link-btn" style="font-size:13.5px;font-weight:500;" data-action="set-magnum-filter" data-filter="discount" type="button">Все</button>
        </div>
        <div class="magnum-discount-rail">
          ${ALL_MAGNUM_PRODUCTS.filter(p => p.discount).slice(0, 6).map(item => {
            const qty = state.cart[item.id] || 0;
            return `
              <div class="magnum-disc-card">
                <div class="magnum-disc-media">
                  <img src="${item.photo}" alt="${item.name}" />
                  <span class="product-disc-tag">${item.discount}</span>
                  ${qty > 0 ? `
                    <div class="product-in-cart-pill" style="height:28px;padding:0 4px;">
                      <button class="product-pill-btn" data-action="cart-dec" data-id="${item.id}" type="button" aria-label="Уменьшить">−</button>
                      <span>${qty}</span>
                      <button class="product-pill-btn" data-action="cart-inc" data-id="${item.id}" type="button" aria-label="Добавить">+</button>
                    </div>
                  ` : `
                    <button class="product-plus-btn" style="width:30px;height:30px;font-size:19px;" data-action="cart-inc" data-id="${item.id}" type="button" aria-label="Добавить">+</button>
                  `}
                </div>
                <div class="product-price-row" style="margin-top:5px;">
                  <span class="product-price-now" style="font-size:14.5px;">${fmtMoneyFull(item.price)}</span>
                  ${item.oldPrice ? `<span class="product-price-old" style="font-size:11.5px;">${fmtMoneyFull(item.oldPrice)}</span>` : ""}
                </div>
                <div class="magnum-disc-name">${item.name}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Bottom White Island: Sort + Filter Chips + Clean 2-col Kaspi Product Grid -->
      <div class="catalog-main-island">
        <div class="catalog-filters">
          <button class="catalog-chip sort-btn" data-action="open-sort-sheet" type="button">
            ${sortSvg}
            <span>${MAGNUM_SORT_LABELS[state.magnumSort] || "Популярные"}</span>
          </button>
          ${filterChips.map(ch => `
            <button class="catalog-chip ${state.magnumFilter === ch.id ? 'active' : ''}" data-action="set-magnum-filter" data-filter="${ch.id}" type="button">
              ${ch.label}
            </button>
          `).join("")}
        </div>

        <div style="font-size:18px;font-weight:700;color:var(--text-primary);margin:2px 0 10px;">
          Вас могут заинтересовать
        </div>

        <div class="product-grid">
          ${products.map(item => {
            const qty = state.cart[item.id] || 0;
            const isFav = !!(state.favorites && state.favorites[item.id]);
            const [rScore, ...rRest] = item.rating.split(" ");
            const rCount = rRest.join("\u00A0");
            return `
              <div class="product-card magnum-card-clean">
                <div class="product-media">
                  <img src="${item.photo}" alt="${item.name}" />
                  <button class="product-fav-btn ${isFav ? 'active' : ''}" data-action="toggle-favorite" data-id="${item.id}" type="button" aria-label="Избранное">${isFav ? ICONS.shopHeartFilled : ICONS.shopHeart}</button>
                  ${item.discount ? `<span class="product-disc-tag">${item.discount}</span>` : ""}
                  ${qty > 0 ? `
                    <div class="product-in-cart-pill">
                      <button class="product-pill-btn" data-action="cart-dec" data-id="${item.id}" type="button" aria-label="Уменьшить">−</button>
                      <span>${qty}</span>
                      <button class="product-pill-btn" data-action="cart-inc" data-id="${item.id}" type="button" aria-label="Добавить">+</button>
                    </div>
                  ` : `
                    <button class="product-plus-btn" data-action="cart-inc" data-id="${item.id}" type="button" aria-label="Добавить">+</button>
                  `}
                </div>
                <div class="product-price-row">
                  <span class="product-price-now ${item.oldPrice ? '' : 'regular'}">${fmtMoneyFull(item.price)}</span>
                  ${item.oldPrice ? `<span class="product-price-old">${fmtMoneyFull(item.oldPrice)}</span>` : ""}
                </div>
                <div class="product-name">${item.name}</div>
                <div class="product-rating"><strong>${rScore}</strong><span class="star-red">★</span><span>${rCount || ""}</span></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>

    ${count > 0 ? `
      <div class="cart-floating-wrap">
        <button class="cart-blue-bar" data-action="go-cart" type="button">
          <div class="cart-bar-left">
            <span class="cart-bar-total">${fmtMoneyFull(subtotal)}</span>
            <span class="cart-bar-count">${fmtItemsCount(count)} в корзине</span>
          </div>
          <span class="cart-bar-cta">В корзину</span>
        </button>
      </div>
    ` : ""}

    ${renderShopTabBar("store", count)}
  `;
}

function renderScreenServices() {
  const left = getDeliveriesLeft();
  const saved = getMonthlySavings();

  return `
    <header class="kaspi-navbar bordered">
      <div></div>
      <div class="nav-title" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;">
        <img src="${ASSET_BASE}icons/svg/kaspi-logo.svg" alt="Kaspi" style="width:22px;height:22px;display:block;" />
        <span>Сервисы</span>
      </div>
      <div></div>
    </header>

    <div class="scroll-area has-tabbar">
      <!-- Persona Aliya A. profile row -->
      <div class="kaspi-profile-row">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="kaspi-avatar-circle">
            <img src="${ASSET_BASE}photos/aliya-avatar.png" alt="Алия А." class="kaspi-avatar-img" />
            <span class="kaspi-avatar-dot">K</span>
          </div>
          <div>
            <div style="font-size:16px;font-weight:700;color:var(--text-primary);">Алия А.</div>
            <div style="font-size:13px;color:var(--text-secondary);">+7 770 123 45 67</div>
          </div>
        </div>
        ${ICONS.chevronRight}
      </div>

      <!-- Direct entry to My Subscription without push -->
      <button class="card" style="text-align:left;border:none;cursor:pointer;font-family:inherit;width:100%;" data-action="go-sub" type="button">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;">
          <div style="flex:1;min-width:0;">
            <div style="font-size:16px;font-weight:700;color:var(--text-primary);margin-bottom:4px;">Kaspi Club</div>
            <div class="footnote" style="line-height:1.4;">
              Активна до 1 января · $10/мес<br/>осталось ${left} из 6 бесплатных доставок
            </div>
          </div>
          <img class="kaspi-3d-art sm" src="${ASSET_BASE}photos/3d/06-honest-shield.png" alt="" />
        </div>
        <div class="kaspi-benefit-bar" style="padding:8px 10px;">
          <span class="kaspi-green-pill">${fmtMoneyFull(saved)}</span>
          <span class="kaspi-benefit-text" style="font-size:11.5px;font-weight:500;line-height:1.25;">экономия за декабрь ·<br/>открыть детализацию</span>
        </div>
      </button>

      <!-- Partner Services (matching uploaded Services screen) -->
      <div class="card card-flush">
        <div style="padding:14px 16px 6px;font-size:16px;font-weight:700;color:var(--text-primary);">
          Сервисы с доставкой $0
        </div>
        <button class="list-row" data-action="go-cart" type="button">
          <div class="list-row-left">
            <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/Magnum.png" alt="Magnum" style="width:36px;height:36px;" />
            <div>
              <div class="list-row-title">Magnum · Продукты</div>
              <div class="list-row-sub">В корзине 4 товара на $24.00 · доставка $0</div>
            </div>
          </div>
          ${ICONS.chevronRight}
        </button>
        <button class="list-row" data-action="go-s0" type="button">
          <div class="list-row-left">
            <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/Shop.png" alt="Магазин" style="width:36px;height:36px;" />
            <div>
              <div class="list-row-title">Магазин на Kaspi.kz</div>
              <div class="list-row-sub">Заказ #489340 получен · экономия $4.50</div>
            </div>
          </div>
          ${ICONS.chevronRight}
        </button>
        <button class="list-row" data-action="go-sub" type="button">
          <div class="list-row-left">
            <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/Deals.png" alt="Сервисы" style="width:36px;height:36px;" />
            <div>
              <div class="list-row-title">Рестораны, Аптека, Зоотовары</div>
              <div class="list-row-sub">Все 5 сервисов входят в подписку за $10/мес</div>
            </div>
          </div>
          ${ICONS.chevronRight}
        </button>
      </div>
    </div>

    ${renderHomeTabBar("services", 1)}
  `;
}

function renderScreen0() {
  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-orders" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Магазин</div>
      <div></div>
    </header>
    <div class="scroll-area has-dock">
      <div class="status-hero">
        <div class="status-circle">${ICONS.checkLg}</div>
        <h2>Заказ №489340 оформлен</h2>
        <p>Наушники Sony WH-CH520 · $49.00<br/>Привезём завтра, 12:00–14:00</p>
        <div class="kaspi-benefit-bar" style="width:100%;justify-content:center;margin-top:4px;">
          <span class="kaspi-green-pill">$4.50</span>
          <span class="kaspi-benefit-text" style="flex:0 1 auto;">сэкономлено с Kaspi Club</span>
        </div>
      </div>

      <div class="sub-bridge-card">
        <div class="sub-header-row">
          <div class="sub-brand">
            <span class="kaspi-mini-mark">K</span>
            <span>Ваша подписка · $10/мес</span>
          </div>
          <span class="badge badge-green">4 из 6 доставок</span>
        </div>

        <div>
          <div style="font-size:16.5px;font-weight:700;line-height:1.28;margin-bottom:6px;color:var(--text-primary);">
            Осталось 4 бесплатные доставки<br/>до 1 января 2027 года
          </div>
          <div class="footnote" style="line-height:1.42;">
            Они действуют не только в Магазине,<br/>но и в Magnum, Аптеке, Ресторанах и Зоотоварах —<br/>с 0% сервисного сбора.
          </div>
        </div>

        <div class="eco-services-strip" style="margin-bottom:10px;">
          <div class="eco-srv-pill used">
            <span class="eco-srv-check" aria-hidden="true">
              <svg width="7" height="7" viewBox="0 0 12 12" fill="none"><path d="M2.4 6.2L4.9 8.7L9.6 3.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="eco-srv-icon">${ICONS.ecoShop}</span>
            <span class="eco-srv-name">Магазин</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoMagnum}</span>
            <span class="eco-srv-name">Magnum</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.pharmacy}</span>
            <span class="eco-srv-name">Аптека</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.restaurants}</span>
            <span class="eco-srv-name">Рестораны</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoPets}</span>
            <span class="eco-srv-name">Зоотовары</span>
          </div>
        </div>

        <button class="action-row-btn" data-action="go-groceries" type="button">
          <span>Перейти в Magnum (доставка $0)</span>
          ${ICONS.chevronRight}
        </button>
      </div>

      <div class="card">
        <div class="receipt-row">
          <span class="receipt-label">Выгода за декабрь (2 заказа)</span>
          <span class="receipt-val val-green">$9.00 из $10</span>
        </div>
        <div class="footnote" style="margin-top:4px;">
          Ещё один заказ с бесплатной доставкой — и подписка окупится.
        </div>
      </div>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="go-groceries" type="button">
        Заказать продукты в Magnum · $0
      </button>
      <button class="btn btn-text-blue" data-action="go-sub" type="button">
        Открыть Kaspi Club
      </button>
    </div>
  `;
}

/* Screen 1: Authentic Kaspi Magnum Cart (IMG_1082!) */
function renderScreen1(isLimitExhausted = false) {
  const count = getCartCount();
  const activeItems = getActiveCartItems();
  const selectedItems = activeItems.filter(it => !state.unselectedCart[it.id]);
  const selectedCount = selectedItems.reduce((acc, it) => acc + it.count, 0);
  const allSelected = activeItems.length > 0 && selectedItems.length === activeItems.length;
  const subtotal = +selectedItems.reduce((acc, it) => acc + it.lineTotal, 0).toFixed(2);
  const deliveriesLeft = isLimitExhausted ? 0 : Math.max(0, state.maxDeliveries - state.deliveriesUsed);
  const slot = isLimitExhausted ? SLOTS.express : SLOTS[state.selectedSlot];

  if (count === 0) {
    return `
      <header class="kaspi-navbar bordered">
        <button class="nav-icon-btn" data-action="go-magnum" type="button" aria-label="Назад">${ICONS.backBlack}</button>
        <div class="nav-title">Корзина</div>
        <div></div>
      </header>

      <div class="scroll-area has-tabbar" style="justify-content:center;">
        <div class="status-hero" style="padding:28px 20px;">
          <img class="status-hero-3d" src="${ASSET_BASE}photos/3d/02-services-bag.png" alt="" />
          <h2>В корзине пока пусто</h2>
          <p>Добавьте продукты на витрине Magnum — с Kaspi Club доставка и сервисный сбор будут $0.</p>
          <button class="btn btn-primary" style="margin-top:8px;" data-action="go-magnum" type="button">
            Перейти в Magnum
          </button>
        </div>
      </div>

      ${renderShopTabBar("cart", 0)}
    `;
  }

  return `
    <header class="kaspi-navbar">
      <button class="nav-icon-btn" data-action="go-magnum" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Корзина</div>
      <button class="nav-icon-btn" data-action="tab-noop" type="button" aria-label="Поделиться">${ICONS.share}</button>
    </header>

    <div class="cart-select-bar">
      <button class="check-label" style="border:none;background:transparent;padding:0;cursor:pointer;font-family:inherit;" data-action="toggle-select-all" type="button">
        <span class="kaspi-checkbox ${allSelected ? '' : 'unchecked'}">${allSelected ? ICONS.checkSm : ""}</span>
        <span>Выбрать все</span>
      </button>
      <button class="link-btn" data-action="clear-cart" type="button">Удалить выбранные</button>
    </div>

    <div class="scroll-area has-cart-dock">
      ${state.isRepeatFlow && !isLimitExhausted ? `
        <div class="card" style="background:var(--kaspi-blue-tint);padding:11px 14px;">
          <div style="font-size:13.5px;font-weight:700;color:var(--kaspi-blue);">Повтор заказа от 12 декабря</div>
          <div class="footnote" style="color:#0A5A96;">Товары перенесены — нажмите «Продолжить», чтобы выбрать интервал доставки.</div>
        </div>
      ` : ""}

      <div class="merchant-card">
        <div class="merchant-head">
          <button class="merchant-name" style="border:none;background:transparent;padding:0;cursor:pointer;font-family:inherit;" data-action="toggle-select-all" type="button">
            <span class="kaspi-checkbox ${allSelected ? '' : 'unchecked'}">${allSelected ? ICONS.checkSm : ""}</span>
            <span>MAGNUM</span>
          </button>
          ${ICONS.chevronRight}
        </div>

        <!-- Authentic Magnum Delivery Pill (IMG_1082) upgraded for Subscription -->
        ${isLimitExhausted ? `
          <div class="magnum-delivery-pill neutral">
            <div class="magnum-pill-left">
              <span style="color:var(--text-secondary);display:inline-flex;flex-shrink:0;">${ICONS.clock}</span>
              <span class="magnum-pill-text">Все 6 доставок использованы · следующие 6 появятся 1 января (в декабре сэкономлено $27.00)</span>
            </div>
          </div>
        ` : selectedCount === 0 ? `
          <div class="magnum-delivery-pill neutral">
            <div class="magnum-pill-left">
              <span class="magnum-ring empty"></span>
              <span class="magnum-pill-text">Выберите товары · с Kaspi Club доставка и сбор $0</span>
            </div>
          </div>
        ` : `
          <button class="magnum-delivery-pill" data-action="go-delivery" type="button">
            <div class="magnum-pill-left">
              ${slot.isSub
                ? `<span class="magnum-ring done" style="margin-top:2px;">${ICONS.checkSm}</span>`
                : `<span class="magnum-pill-icon">${ICONS.clock}</span>`}
              <span class="magnum-pill-text">
                ${slot.isSub
                  ? `<span>Выбрано ${slot.tileTime} — $0</span><span>с Kaspi Club (−$4.50)</span><span>осталось ${deliveriesLeft} из 6 бесплатных доставок</span>`
                  : `<span>Доставка с 19:00-21:00 — $0</span><span>с Kaspi Club (−$4.50)</span><span>осталось ${deliveriesLeft} из 6 бесплатных доставок</span>`}
              </span>
            </div>
            ${ICONS.chevronRight}
          </button>
        `}

        ${activeItems.map(item => {
          const isChecked = !state.unselectedCart[item.id];
          return `
          <div class="magnum-cart-row">
            <button type="button" class="kaspi-checkbox ${isChecked ? '' : 'unchecked'}" style="margin-top:24px;border:none;cursor:pointer;" data-action="toggle-cart-item" data-id="${item.id}" aria-label="Выбрать товар">${isChecked ? ICONS.checkSm : ""}</button>
            <div class="magnum-thumb"><img src="${item.photo}" alt="${item.name}" /></div>
            <div class="magnum-item-body">
              ${item.discount ? `<span class="discount-tag">${item.discount}</span>` : ""}
              <div class="price-line">
                <span class="${item.discount ? 'price-sale' : 'price-normal'}">${fmtMoneyFull(item.lineTotal)}</span>
                ${item.lineOldTotal ? `<span class="price-old">${fmtMoneyFull(item.lineOldTotal)}</span>` : ""}
              </div>
              <div style="font-size:14px;color:var(--text-primary);line-height:1.3;">${item.name}</div>
              <div style="font-size:12px;color:var(--text-secondary);">${item.unit}</div>
              <div class="stepper-row">
                <button class="stepper-btn" data-action="cart-dec" data-id="${item.id}" type="button" aria-label="Уменьшить">−</button>
                <span class="stepper-qty">${item.qtyLabel}</span>
                <button class="stepper-btn plus" data-action="cart-inc" data-id="${item.id}" type="button" aria-label="Добавить">+</button>
              </div>
            </div>
          </div>
        `;
        }).join("")}
      </div>

      ${isLimitExhausted ? `
        <div class="card">
          <div class="receipt-row">
            <span class="receipt-label">Продукты (4 товара)</span>
            <span class="receipt-val">$24.00</span>
          </div>
          <div class="receipt-row">
            <span class="receipt-label">Доставка + сервисный сбор</span>
            <span class="receipt-val">$4.50</span>
          </div>
          <div class="receipt-total">
            <span>Полная стоимость заказа</span>
            <span>$28.50</span>
          </div>
        </div>
      ` : ""}
    </div>

    <!-- Floating Blue Checkout Bar (IMG_1082 EXACT!) -->
    ${selectedCount > 0 ? `
      <div class="cart-floating-wrap">
        <button class="cart-blue-bar" data-action="${isLimitExhausted ? 'toast-fullprice' : 'go-delivery'}" type="button">
          <div class="cart-bar-left">
            <span class="cart-bar-total">${isLimitExhausted ? fmtMoneyFull(subtotal + 4.5) : fmtMoneyFull(subtotal)}</span>
            <span class="cart-bar-count">${isLimitExhausted ? `${fmtItemsCount(selectedCount)} + доставка $4.50` : fmtItemsCount(selectedCount)}</span>
          </div>
          <span class="cart-bar-cta">Продолжить</span>
        </button>
      </div>
    ` : ""}

    ${renderShopTabBar("cart", getCartCount())}
  `;
}

/* Screen 2: Authentic Kaspi «Способ доставки» (IMG_1088 + IMG_1099!) */
function renderScreen2() {
  const slot = SLOTS[state.selectedSlot];
  const left = Math.max(0, state.maxDeliveries - state.deliveriesUsed);
  const projected = state.deliveriesUsed * 4.50 + (slot.isSub ? 4.50 : 0);

  return `
    <header class="kaspi-navbar">
      <button class="nav-icon-btn" data-action="go-cart" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Способ доставки</div>
      <div></div>
    </header>

    <div class="scroll-area white-scroll has-tall-dock">
      <div class="order-section-title">Заказ 1 (MAGNUM)</div>

      <!-- Horizontal Product Strip (IMG_1088 EXACT!) -->
      <div class="thumb-strip">
        ${getActiveCartItems().map(item => `
          <div class="mini-prod-card">
            <div class="mini-prod-box">
              <img src="${item.photo}" alt="${item.name}" />
              <span class="mini-qty-pill">${item.qtyLabel}</span>
            </div>
            <span class="mini-prod-price">${fmtMoneyFull(item.lineTotal)}</span>
          </div>
        `).join("")}
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
        <div style="font-size:17px;font-weight:700;color:var(--text-primary);">Доставка</div>
        <div style="font-size:15px;color:var(--text-primary);">
          ${slot.isSub
            ? `<strong>${slot.tileDay === 'сегодня' ? 'Сегодня' : 'Завтра'}</strong>, <span style="color:var(--kaspi-green-dark);font-weight:600;">бесплатно с Kaspi Club</span>`
            : `<strong>Сегодня</strong>, срочная · <span class="tabular">$3.00 + сбор $1.50</span>`}
        </div>

        <!-- Horizontal Red / Gray Slot Tiles (IMG_1088 EXACT!) -->
        <div class="slot-tiles-grid">
          ${Object.values(SLOTS).map(s => `
            <button class="slot-tile ${state.selectedSlot === s.id ? 'active' : ''}" data-action="select-slot" data-slot="${s.id}" type="button">
              <span class="slot-tile-time">${s.tileTime}</span>
              <span class="slot-tile-day">${s.tileDay}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="kaspi-address-link">улица Толе би, 120, кв. 45</div>

      <button class="kaspi-outlined-btn" style="border-radius:8px;padding:8px 14px;" data-action="tab-noop" type="button">
        Добавить доверенного получателя
      </button>

      <div class="kaspi-gray-note with-art">
        <div class="kaspi-note-copy">
          <div class="kaspi-gray-note-title">
            ${slot.isSub
              ? `Осталось ${left} из ${state.maxDeliveries} доставок с Kaspi Club до 1 января`
              : `В интервале 19:00–21:00 доставка и сбор будут $0`}
          </div>
          <div class="footnote">
            ${slot.isSub
              ? `В 2-часовых интервалах доставка ($3) и сбор ($1.50) — бесплатно.`
              : `У вас осталось ${left} из ${state.maxDeliveries} бесплатных доставок с Kaspi Club до 1 января.`}
          </div>
          ${!slot.isSub ? `
            <button class="link-btn" style="align-self:flex-start;margin-top:2px;" data-action="select-slot" data-slot="sub_today" type="button">
              Перенести на 19:00–21:00 (−$4.50)
            </button>
          ` : ""}
        </div>
        <div class="kaspi-note-art" aria-hidden="true">
          <img class="kaspi-3d-art" src="${ASSET_BASE}photos/3d/01-delivery-box.png" alt="" />
        </div>
      </div>
    </div>

    <!-- Authentic Kaspi Checkout Dock with #DEF8CF Benefit Strip (IMG_1099 EXACT!) -->
    <div class="bottom-dock">
      ${slot.isSub ? `
        <div class="kaspi-benefit-bar">
          <span class="kaspi-green-pill">$4.50</span>
          <span class="kaspi-benefit-text">
            ${projected >= 10
              ? `экономия · подписка окупится (${fmtMoneyFull(projected)} / $10)`
              : `экономия с Kaspi Club в этом заказе`}
          </span>
        </div>
      ` : `
        <div class="kaspi-benefit-bar neutral">
          <span class="kaspi-green-pill" style="background:#757575;">+$4.50</span>
          <span class="kaspi-benefit-text" style="color:var(--text-secondary);">Срочная доставка · или $0 в 19:00–21:00</span>
        </div>
      `}
      <button class="btn btn-primary" data-action="go-checkout" type="button">
        Перейти к оплате · ${fmtMoneyFull(getCartSubtotal() + slot.deliveryFee + slot.serviceFee)}
      </button>
    </div>
  `;
}

function renderScreen3() {
  const subtotal = getCartSubtotal();
  const isPostomat = state.deliveryMode === "postomat";
  const slot = SLOTS[state.selectedSlot];
  const deliveryFee = isPostomat ? 0 : slot.deliveryFee;
  const serviceFee = isPostomat ? 0 : slot.serviceFee;
  const total = subtotal + deliveryFee + serviceFee;
  const savedNow = (!isPostomat && slot.isSub) ? 4.50 : 0;
  const projectedSavings = state.deliveriesUsed * 4.50 + savedNow;
  const pct = Math.min(100, Math.round((projectedSavings / 10) * 100));
  const redInstallment = (total / 4).toFixed(2);

  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-delivery" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Оформление заказа</div>
      <div></div>
    </header>

    <div class="scroll-area has-tall-dock">
      <!-- Delivery Mode Segmented Switch (Kaspi Courier vs Postomat) -->
      <div class="checkout-seg">
        <button class="checkout-seg-btn ${!isPostomat ? 'active' : ''}" data-action="set-delivery-mode" data-mode="courier" type="button">
          Курьером
        </button>
        <button class="checkout-seg-btn ${isPostomat ? 'active' : ''}" data-action="set-delivery-mode" data-mode="postomat" type="button">
          Kaspi Postomat
        </button>
      </div>

      <!-- Card 1: Where to deliver / pick up -->
      <div class="card">
        <div class="checkout-card-head">
          <div class="checkout-card-title">${isPostomat ? "Где заберёте" : "Куда доставить"}</div>
          <button class="link-btn" style="font-size:14px;font-weight:500;" data-action="go-delivery" type="button">Изменить</button>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          ${isPostomat
            ? `<div style="width:32px;height:32px;border-radius:10px;background:var(--kaspi-red);color:#FFFFFF;font-family:'Roboto Slab',Georgia,serif;font-weight:700;font-size:15px;line-height:1;padding-bottom:1px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">K</div>`
            : `<div style="width:32px;height:32px;border-radius:10px;background:#F50F64;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5.6 15.8L7.4 8.6h2.1l1.2 4.3 2.5-4.3h2.2l-1.8 7.2h-1.8l1.1-4.5-2.6 4.5H8.8l-1-4.4-1 4.4H5.6z" fill="#FFFFFF"/><path d="M15.6 9.8h2.6l-.4 1.4h-2.5l.3-1.4zm-.5 2.1h2.4l-.4 1.3h-2.3l.3-1.3z" fill="#FFFFFF" fill-opacity="0.88"/></svg></div>`}
          <div>
            <div style="font-size:14.5px;color:var(--text-primary);line-height:1.35;">
              ${isPostomat
                ? "Kaspi Postomat · ТРЦ Dostyk Plaza, ул. Самал-2, 111"
                : "Алматы, ул. Толе би, 120, кв. 45"}
            </div>
            <div class="footnote" style="margin-top:4px;">
              ${isPostomat
                ? "Ежедневно 08:00–23:00 · хранение 3 дня"
                : "Подъезд 2, домофон 45 · доставка из MAGNUM"}
            </div>
          </div>
        </div>
      </div>

      <!-- Card 2: Delivery date, benefit & product thumbnails -->
      <div class="card">
        <div class="checkout-card-head">
          <div>
            <div class="checkout-card-title">${isPostomat ? "Сегодня после 18:00" : slot.title}</div>
            <div class="footnote" style="margin-top:2px;color:${(isPostomat || slot.isSub) ? 'var(--kaspi-green-dark)' : 'var(--text-secondary)'};font-weight:${(isPostomat || slot.isSub) ? '500' : '400'};">
              ${isPostomat
                ? "Бесплатная выдача · $0"
                : (slot.isSub ? "Бесплатная доставка и сбор с Kaspi Club · $0" : slot.desc)}
            </div>
          </div>
          ${!isPostomat ? `<button class="link-btn" style="font-size:14px;font-weight:500;" data-action="go-delivery" type="button">Изменить</button>` : ""}
        </div>
        <div class="checkout-thumbs">
          ${getActiveCartItems().map(item => `<div class="checkout-thumb" title="${item.name}"><img src="${item.photo}" alt="${item.name}" /></div>`).join("")}
        </div>
        ${(!isPostomat && slot.isSub) ? `
          <div class="savings-proof" style="margin-top:12px;">
            <div class="savings-proof-top">
              <span>Выгода за декабрь</span>
              <span class="tabular">${fmtMoneyFull(projectedSavings)} / $10</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="savings-proof-sub">
              ${projectedSavings >= 10
                ? `Подписка за $10 уже окупилась — чистая выгода +${fmtMoneyFull(projectedSavings - 10)}`
                : `Без подписки в это время заказ стоил бы ${fmtMoneyFull(total + 4.5)}`}
            </div>
          </div>
        ` : (!isPostomat ? `
          <div class="delivery-hint" style="margin-top:12px;">
            <div class="hint-copy">
              <div class="hint-title">Можно сэкономить $4.50</div>
              <div class="hint-sub">Перенесите на 19:00–21:00 с Kaspi Club</div>
            </div>
            <button class="link-btn" style="background:var(--surface-card);padding:6px 10px;border-radius:8px;font-weight:600;" data-action="go-delivery" type="button">Изменить</button>
          </div>
        ` : "")}
      </div>

      <!-- Card 2.5: DoorDash-inspired Price Summary with crossed-out fees -->
      <div class="card">
        <div class="checkout-card-head">
          <div class="checkout-card-title">Расчёт стоимости</div>
        </div>
        <div class="price-summary-list">
          <div class="price-summary-row">
            <span style="color:var(--text-secondary);">Товары MAGNUM (${fmtItemsCount(getCartCount())})</span>
            <span class="price-summary-vals">${fmtMoneyFull(subtotal)}</span>
          </div>
          <div class="price-summary-row">
            <span style="color:var(--text-secondary);">Доставка</span>
            <span class="price-summary-vals">
              ${(!isPostomat && slot.isSub)
                ? `<span class="price-strike">$3.00</span><span class="club-zero"><span class="club-mini-pill">K</span>$0.00</span>`
                : `${fmtMoneyFull(deliveryFee)}`}
            </span>
          </div>
          <div class="price-summary-row">
            <span style="color:var(--text-secondary);">Сервисный сбор</span>
            <span class="price-summary-vals">
              ${(!isPostomat && slot.isSub)
                ? `<span class="price-strike">$1.50</span><span class="club-zero"><span class="club-mini-pill">K</span>$0.00</span>`
                : `${fmtMoneyFull(serviceFee)}`}
            </span>
          </div>
          <div class="price-summary-row total">
            <span>Итого</span>
            <span class="price-summary-vals">
              ${savedNow > 0 ? `<span class="price-strike">${fmtMoneyFull(total + 4.5)}</span>` : ""}
              <span style="color:${savedNow > 0 ? 'var(--kaspi-green-dark)' : 'var(--text-primary)'};">${fmtMoneyFull(total)}</span>
            </span>
          </div>
        </div>
        ${savedNow > 0 ? `
          <div class="saving-highlight-card">
            <div>
              <div class="saving-highlight-title">Вы экономите $4.50</div>
              <div class="saving-highlight-sub">как участник Kaspi Club</div>
            </div>
            <img class="kaspi-3d-art sm" src="${ASSET_BASE}photos/3d/01-doc-check.png" alt="" />
          </div>
        ` : ""}
      </div>

      <!-- Card 3: Who receives the order (Persona Aliya A.) -->
      <div class="card">
        <div class="checkout-card-head">
          <div class="checkout-card-title">Кто получит заказ</div>
          <button class="link-btn" style="font-size:14px;font-weight:500;" data-action="open-payment-sheet" data-context="s3" type="button">Изменить</button>
        </div>
        <div style="font-size:15px;color:var(--text-primary);font-weight:500;">Алия А.</div>
        <div class="footnote" style="margin-top:3px;">+7 770 123 45 67 · aliya.a@kaspi.kz</div>
      </div>

      <!-- Card 4: Payment summary & card row -->
      <div class="card">
        <div class="checkout-card-head">
          <div class="checkout-card-title">Способ оплаты</div>
          <button class="link-btn" style="font-size:14px;font-weight:500;" data-action="open-payment-sheet" data-context="s3" type="button">Изменить</button>
        </div>
        <button class="pay-method-row selected" style="padding:2px 0;" data-action="open-payment-sheet" data-context="s3" type="button">
          <div class="pay-method-left">
            <span class="pay-card-badge ${state.paymentMethod === 'red' ? 'red' : 'gold'}">${state.paymentMethod === 'red' ? 'Red+' : 'Gold'}</span>
            <div>
              <div class="pay-method-name">${state.paymentMethod === 'red' ? 'Kaspi Red+' : 'Kaspi Gold ···· 4821'}</div>
              <div class="footnote">${state.paymentMethod === 'red' ? `$${redInstallment} ×4 мес · 0%` : 'Баланс $420.00 · без комиссии'}</div>
            </div>
          </div>
          <span class="tabular" style="font-size:16px;font-weight:700;color:var(--text-primary);">${fmtMoneyFull(total)}</span>
        </button>
      </div>
    </div>

    <div class="bottom-dock">
      ${savedNow > 0 ? `
        <div class="kaspi-benefit-bar">
          <span class="kaspi-green-pill">-$4.50</span>
          <span class="kaspi-benefit-text">экономия с Kaspi Club в этом заказе</span>
        </div>
      ` : ""}
      <button class="btn btn-primary" data-action="open-payment-sheet" data-context="s3" type="button">
        ${savedNow > 0
          ? `<span>Оплатить</span> <span class="cta-strike">${fmtMoneyFull(total + 4.5)}</span> <span>${fmtMoneyFull(total)}</span>`
          : `Оплатить ${fmtMoneyFull(total)}`}
      </button>
      <button class="btn-secondary-soft" data-action="open-payment-red" data-context="s3" type="button">
        Оплатить Kaspi Red+ · $${redInstallment} ×4 мес
      </button>
    </div>
  `;
}

function renderScreen4() {
  const slot = SLOTS[state.selectedSlot];
  const paidTotal = getCartSubtotal() + slot.deliveryFee + slot.serviceFee;
  const used = state.deliveriesUsed;
  const left = Math.max(0, state.maxDeliveries - used);
  const totalSaved = used * 4.50;
  const orderNum = state.isRepeatFlow ? "514203" : "501892";

  return `
    <header class="kaspi-navbar bordered">
      <div></div>
      <div class="nav-title">Magnum</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock">
      ${slot.isSub ? `
        <div class="saved-celebration">
          <div class="saved-celebration-kicker">
            <span class="club-mini-pill">K</span>
            <span>Kaspi Club</span>
          </div>
          <div class="saved-celebration-row">
            <span class="saved-celebration-amount">$4.50</span>
            <img class="kaspi-3d-art sm" src="${ASSET_BASE}photos/3d/01-doc-check.png" alt="" />
          </div>
          <div class="saved-celebration-label">сэкономлено</div>
          <div class="saved-celebration-sub">Доставка $0 и сервисный сбор $0 в заказе MAGNUM</div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <span style="font-size:16px;font-weight:700;color:var(--text-primary);">Заказ №${orderNum} принят</span>
            <span class="badge badge-green">Оплачено ${fmtMoneyFull(paidTotal)}</span>
          </div>
          <div class="footnote">${slot.title} · ул. Толе би, 120, кв. 45</div>
        </div>
      ` : `
        <div class="status-hero">
          <div class="status-circle">${ICONS.checkLg}</div>
          <h2>Заказ №${orderNum} принят</h2>
          <p>${slot.title}<br/>ул. Толе би, 120, кв. 45 · Оплачено ${fmtMoneyFull(paidTotal)}</p>
          <span class="badge badge-gray">Срочная доставка · лимит подписки не списан</span>
        </div>
      `}

      <div class="card">
        <div class="sub-header-row" style="margin-bottom:10px;">
          <div class="sub-brand">
            <img src="${ASSET_BASE}icons/svg/kaspi-logo.svg" alt="Kaspi" style="width:22px;height:22px;display:block;" />
            <span>Kaspi Club · декабрь</span>
          </div>
          <span class="badge badge-green">${fmtMoneyFull(totalSaved)} выгоды</span>
        </div>

        <div class="receipt-row">
          <span class="receipt-label">Сэкономлено в этом заказе</span>
          <span class="receipt-val ${slot.isSub ? 'val-green' : ''}">${slot.isSub ? "$4.50" : "$0"}</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Всего за декабрь</span>
          <span class="receipt-val">${fmtMoneyFull(totalSaved)} (при цене $10)</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Осталось до 1 января</span>
          <span class="receipt-val">${left} из ${state.maxDeliveries} доставок</span>
        </div>

        <div class="delivery-segments" aria-label="Остаток доставок">
          ${Array.from({ length: state.maxDeliveries }, (_, i) =>
            `<span class="delivery-seg ${i < left ? 'filled' : ''}"></span>`
          ).join("")}
        </div>

        <div class="kaspi-gray-note with-art" style="margin-top:10px;padding:10px 12px;">
          <div class="kaspi-note-copy">
            <div class="footnote">
              ${slot.isSub
                ? "Если отмените заказ до сборки, доставка вернётся в подписку."
                : "В следующий раз выберите 2-часовой интервал — доставка и сбор будут $0."}
            </div>
          </div>
          <img class="kaspi-3d-art sm" src="${ASSET_BASE}photos/3d/01-delivery-box.png" alt="" />
        </div>
      </div>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="go-orders" type="button">
        Перейти в «Мои заказы»
      </button>
      <button class="btn btn-text-blue" data-action="go-sub" type="button">
        Открыть Kaspi Club
      </button>
    </div>
  `;
}

function renderScreenOrders() {
  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-shop" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Мои заказы</div>
      <div></div>
    </header>

    <div class="scroll-area has-tabbar" style="padding-top:10px;gap:10px;">
      <!-- Order 1: Magnum #501892 (clickable -> S5) -->
      <div class="card" style="gap:10px;display:flex;flex-direction:column;">
        <button style="appearance:none;border:none;background:transparent;padding:0;text-align:left;cursor:pointer;font-family:inherit;width:100%;" data-action="go-s5" type="button">
          <div class="sub-header-row" style="margin-bottom:4px;">
            <span style="font-size:15.5px;font-weight:700;color:var(--text-primary);">MAGNUM · №501892</span>
            <span class="badge badge-green">Доставлен 12 дек</span>
          </div>
          <div class="footnote" style="margin-bottom:10px;">4 товара · $24.00 · <span style="color:var(--kaspi-green-dark);font-weight:600;">−$4.50 с Kaspi Club</span></div>
          <div class="checkout-thumbs">
            ${CART_ITEMS.map(item => `<div class="checkout-thumb"><img src="${item.photo}" alt="${item.name}" /></div>`).join("")}
          </div>
        </button>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:4px;">
          <button class="btn btn-primary" style="height:40px;min-height:40px;font-size:13.5px;" data-action="repeat-order" type="button">Повторить · $24</button>
          <button class="btn-secondary-soft" style="height:40px;min-height:40px;font-size:13.5px;" data-action="go-s5" type="button">Детали заказа</button>
        </div>
      </div>

      <!-- Order 2: Shop #489340 (clickable -> S0) -->
      <button class="card" style="text-align:left;border:none;cursor:pointer;font-family:inherit;width:100%;display:flex;flex-direction:column;gap:8px;" data-action="go-s0" type="button">
        <div class="sub-header-row">
          <span style="font-size:15.5px;font-weight:700;color:var(--text-primary);">Магазин · №489340</span>
          <span class="badge badge-green">Доставлен 12 дек</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="checkout-thumb"><img src="${ASSET_BASE}photos/headphones.png?v=5" alt="Sony WH-CH520" /></div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:14px;font-weight:500;color:var(--text-primary);">Наушники Sony WH-CH520</div>
            <div class="footnote">$49.00 · <span style="color:var(--kaspi-green-dark);font-weight:600;">−$4.50 с Kaspi Club</span></div>
          </div>
          ${ICONS.chevronRight}
        </div>
      </button>

      <!-- Order 3: Shop #482101 -->
      <div class="card" style="display:flex;flex-direction:column;gap:8px;">
        <div class="sub-header-row">
          <span style="font-size:15.5px;font-weight:700;color:var(--text-primary);">Магазин · №482101</span>
          <span class="badge badge-gray">Доставлен 04 дек</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="checkout-thumb"><img src="${ASSET_BASE}photos/macbook.png?v=5" alt="Apple" /></div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:14px;font-weight:500;color:var(--text-primary);">Аксессуары Apple · 1 товар</div>
            <div class="footnote">$29.00 · <span style="color:var(--kaspi-green-dark);font-weight:600;">−$4.50 с Kaspi Club</span></div>
          </div>
        </div>
      </div>
    </div>

    ${renderShopTabBar("orders", getCartCount())}
  `;
}

function renderScreen5() {
  const left = Math.max(0, state.maxDeliveries - state.deliveriesUsed);
  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-orders" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Заказ №501892</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock">
      <div class="card">
        <div class="sub-header-row" style="margin-bottom:6px;">
          <span style="font-size:16px;font-weight:700;">Продукты · MAGNUM</span>
          <span class="badge badge-green">Доставлен 12 дек</span>
        </div>
        <div class="footnote">Доставка курьером · Алматы, ул. Толе би, 120, кв. 45</div>
      </div>

      <div class="card">
        <div class="card-title">Состав заказа</div>
        ${CART_ITEMS.map(item => `
          <div class="order-item-row">
            <div class="order-item-thumb" style="width:40px;height:40px;border-radius:10px;background:#FFFFFF;border:1px solid #ECECEC;overflow:hidden;flex-shrink:0;"><img src="${item.photo}" alt="${item.name}" /></div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:14px;font-weight:500;">${item.name}</div>
              <div class="footnote">${item.qty}</div>
            </div>
            <div class="tabular" style="font-size:14px;font-weight:600;">${fmtMoneyFull(item.price)}</div>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <div class="card-title">Чек и выгода</div>
        <div class="receipt-row">
          <span class="receipt-label">Оплачено с Kaspi Gold</span>
          <span class="receipt-val">$24.00</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Экономия с Kaspi Club</span>
          <span class="receipt-val val-green">$4.50</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Остаток доставок до 1 января</span>
          <span class="receipt-val">${left} из 6</span>
        </div>
        <button class="action-row-btn" data-action="go-sub" type="button">
          <span>Kaspi Club · итоги за декабрь</span>
          ${ICONS.chevronRight}
        </button>
      </div>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="repeat-order" type="button">
        Повторить заказ · $24.00
      </button>
      <button class="btn btn-text-blue" data-action="tab-home" type="button">
        На главную
      </button>
    </div>
  `;
}

function renderScreen6() {
  return `
    <header class="kaspi-navbar bordered">
      <div></div>
      <div class="nav-title">Сообщения</div>
      <div></div>
    </header>

    <div class="scroll-area has-tabbar">
      <div class="msg-card unread">
        <div class="msg-top">
          <div class="msg-sender">
            <span class="kaspi-mini-mark">K</span>
            <span>Kaspi Club</span>
            <span class="badge badge-green-solid">+$8.00</span>
          </div>
          <span class="msg-time">10:15</span>
        </div>
        <div class="msg-title">В декабре вы сэкономили $18</div>
        <div class="msg-body">
          Kaspi Club за $10 окупился — вы в плюсе на <strong>$8</strong> за 4 заказа в Магазине и Magnum.<br/>
          До 31 декабря остались <strong>2 бесплатные доставки</strong>. Продление на $10 — 1 января.
        </div>
        <button class="action-row-btn" data-action="go-sub" type="button">
          <span>Открыть детализацию</span>
          ${ICONS.chevronRight}
        </button>
      </div>

      <div class="msg-card">
        <div class="msg-top">
          <div class="msg-sender">
            <span class="icon-box green" style="width:24px;height:24px;border-radius:6px;">${ICONS.grocery}</span>
            <span>Magnum</span>
          </div>
          <span class="msg-time">19 дек</span>
        </div>
        <div class="msg-title">Заказ №514203 доставлен</div>
        <div class="msg-body">Оплачено $24.00 · Подписка сэкономила $4.50 на доставке и сборе.</div>
      </div>

      <div class="msg-card">
        <div class="msg-top">
          <div class="msg-sender">
            <span class="icon-box" style="width:24px;height:24px;border-radius:6px;background:#FFF7E6;color:var(--kaspi-gold);">${ICONS.card}</span>
            <span>Kaspi Gold</span>
          </div>
          <span class="msg-time">12 дек</span>
        </div>
        <div class="msg-title">Покупка: $49.00 · Магазин на Kaspi</div>
        <div class="msg-body">Доступно: $642.50 · Доставка с Kaspi Club $0.</div>
      </div>
    </div>

    ${renderHomeTabBar("msg", 1)}
  `;
}

function renderScreen7(isLowValue = false) {
  const totalSaved = isLowValue ? 4.50 : 18.00;
  const left = isLowValue ? 5 : 2;
  const used = isLowValue ? 1 : 4;
  const fillPct = Math.min(100, Math.round((totalSaved / 20) * 100));

  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-s6" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Kaspi Club</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock">
      <div class="analytics-hero">
        <div class="period-bar">
          <span style="color:var(--text-muted);font-size:18px;">‹</span>
          <span class="period-pill">1–29 декабря 2026</span>
          <span style="color:var(--text-muted);font-size:18px;">›</span>
        </div>

        <div class="hero-number-block">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="hero-kicker">${isLowValue ? "Выгода за декабрь (ниже цены подписки)" : "Чистая выгода за декабрь"}</span>
            ${!isLowValue ? `<span class="badge badge-green-solid">Окупилась 1,8×</span>` : ""}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div class="hero-big ${isLowValue ? 'amber' : 'green'}">
                ${isLowValue ? "$4.50" : "+$8.00"}
              </div>
              <div class="hero-formula">
                ${isLowValue
                  ? "Вы сэкономили $4.50,<br/>а за Kaspi Club заплатили $10.00"
                  : "Экономия $18.00<br/>− плата за подписку $10.00"}
              </div>
            </div>
            <img class="kaspi-3d-art" src="${ASSET_BASE}photos/3d/01-doc-check.png" alt="" />
          </div>
        </div>

        <div class="meter-box">
          <div class="meter-track">
            <div class="meter-fill ${isLowValue ? 'amber' : ''}" style="width:${fillPct}%"></div>
            <div class="meter-marker" style="left:50%" title="Цена подписки $10"></div>
          </div>
          <div class="meter-labels">
            <span>$0</span>
            <span style="font-weight:700;color:var(--text-primary);">Цена $10</span>
            <span>$20+</span>
          </div>
        </div>

        <div class="sub-header-row">
          <span class="badge ${isLowValue ? 'badge-amber' : 'badge-green'}">
            Использовано ${used} из 6 доставок
          </span>
          <span class="footnote">Осталось ${left} до 31 дек</span>
        </div>
      </div>

      ${isLowValue ? `
        <div class="delivery-hint amber">
          <div class="hint-copy">
            <div class="hint-title">До 31 декабря осталось 5 доставок</div>
            <div class="hint-sub">Два заказа в Magnum или Аптеке полностью окупят подписку. Или отключите продление без списания.</div>
          </div>
        </div>
      ` : ""}

      <div class="card card-flush">
        <div style="padding:14px 16px 8px;font-size:15px;font-weight:700;">
          <span>Из чего сложилась экономия</span>
        </div>

        <button class="list-row" data-action="toggle-service" data-service="shop" type="button">
          <div class="list-row-left">
            <div class="icon-box red">${ICONS.bag}</div>
            <div>
              <div class="list-row-title">Магазин</div>
              <div class="list-row-sub">${isLowValue ? "1 доставка" : "2 доставки"}</div>
            </div>
          </div>
          <div class="list-row-right">
            <span class="val-green">${isLowValue ? "$4.50" : "$9.00"}</span>
            ${state.expandedServices.shop ? ICONS.chevronUp : ICONS.chevronDown}
          </div>
        </button>

        ${state.expandedServices.shop ? `
          <div class="sub-orders-drawer">
            <div class="sub-order-line">
              <span class="sub-order-meta">04 дек · Заказ №482101</span>
              <span class="sub-order-val">−$4.50</span>
            </div>
            ${!isLowValue ? `
              <div class="sub-order-line">
                <span class="sub-order-meta">12 дек · Заказ №489340</span>
                <span class="sub-order-val">−$4.50</span>
              </div>
            ` : ""}
          </div>
        ` : ""}

        ${!isLowValue ? `
          <button class="list-row" data-action="toggle-service" data-service="grocery" type="button">
            <div class="list-row-left">
              <div class="icon-box green">${ICONS.grocery}</div>
              <div>
                <div class="list-row-title">Продукты · Magnum</div>
                <div class="list-row-sub">2 доставки</div>
              </div>
            </div>
            <div class="list-row-right">
              <span class="val-green">$9.00</span>
              ${state.expandedServices.grocery ? ICONS.chevronUp : ICONS.chevronDown}
            </div>
          </button>

          ${state.expandedServices.grocery ? `
            <div class="sub-orders-drawer">
              <div class="sub-order-line">
                <span class="sub-order-meta">12 дек · Заказ №501892</span>
                <span class="sub-order-val">−$4.50</span>
              </div>
              <div class="sub-order-line">
                <span class="sub-order-meta">19 дек · Заказ №514203</span>
                <span class="sub-order-val">−$4.50</span>
              </div>
            </div>
          ` : ""}
        ` : ""}

        <div class="list-row static">
          <div class="footnote">
            Считаем реальную экономию: $3 за доставку и $1.50 за сбор. Бесплатные доставки лимит не тратят.
          </div>
        </div>
      </div>

      <div class="card card-flush">
        <div style="padding:14px 16px 8px;font-size:15px;font-weight:700;display:flex;justify-content:space-between;align-items:center;">
          <span>Попробуйте в других сервисах</span>
          <span class="badge badge-green">Доставка $0</span>
        </div>
        ${isLowValue ? `
          <button class="list-row" data-action="go-magnum" type="button">
            <div class="list-row-left">
              <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/Magnum.png" alt="Magnum" style="width:36px;height:36px;" />
              <div>
                <div class="list-row-title">Magnum · Продукты</div>
                <div class="list-row-sub">Ещё не пробовали · экономия $4.50 на заказе</div>
              </div>
            </div>
            ${ICONS.chevronRight}
          </button>
        ` : ""}
        <div class="list-row static">
          <div class="list-row-left">
            <div class="icon-box" style="background:var(--kaspi-red-tint);">${ICONS.pharmacy}</div>
            <div>
              <div class="list-row-title">Аптека</div>
              <div class="list-row-sub">Ещё не пробовали · экономия $4.50 на заказе</div>
            </div>
          </div>
        </div>
        <div class="list-row static">
          <div class="list-row-left">
            <div class="icon-box" style="background:var(--kaspi-red-tint);">${ICONS.restaurants}</div>
            <div>
              <div class="list-row-title">Рестораны и Зоотовары</div>
              <div class="list-row-sub">Единый лимит · осталось ${left} из 6 доставок</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Uber One-inspired 2x2 Kaspi Club Benefits Grid -->
      <div class="section-heading">Что входит в Kaspi Club · $10/мес</div>
      <div class="club-benefits-grid">
        <div class="club-benefit-tile">
          <div class="club-benefit-ico">
            <img src="${ASSET_BASE}photos/3d/01-delivery-box.png" alt="" />
          </div>
          <div class="club-benefit-title">$0 доставка</div>
          <div class="club-benefit-desc">6 бесплатных доставок в месяц в 2-часовых интервалах</div>
        </div>
        <div class="club-benefit-tile">
          <div class="club-benefit-ico">
            <img src="${ASSET_BASE}photos/3d/01-doc-check.png" alt="" />
          </div>
          <div class="club-benefit-title">0% сервисный сбор</div>
          <div class="club-benefit-desc">Отмена сбора $1.50 на каждом заказе с подпиской</div>
        </div>
        <div class="club-benefit-tile">
          <div class="club-benefit-ico">
            <img src="${ASSET_BASE}photos/3d/02-services-bag.png" alt="" />
          </div>
          <div class="club-benefit-title">5 сервисов Kaspi</div>
          <div class="club-benefit-desc">Магазин, Magnum, Аптека, Рестораны и Зоотовары</div>
        </div>
        <div class="club-benefit-tile">
          <div class="club-benefit-ico">
            <img src="${ASSET_BASE}photos/3d/06-honest-shield.png" alt="" />
          </div>
          <div class="club-benefit-title">Честный контроль</div>
          <div class="club-benefit-desc">Напоминание за 3 дня и отключение в 2 тапа</div>
        </div>
      </div>

      <div class="card">
        <div class="sub-header-row" style="margin-bottom:6px;">
          <span style="font-size:15px;font-weight:700;">Продление Kaspi Club</span>
          <span class="badge ${state.autoRenew ? 'badge-blue' : 'badge-gray'}">
            ${state.autoRenew ? "Автопродление вкл" : "Отключено"}
          </span>
        </div>
        ${state.autoRenew ? `
          <div class="receipt-row">
            <span class="receipt-label">Следующее списание</span>
            <span class="receipt-val">1 января · $10.00</span>
          </div>
          <div class="receipt-row">
            <span class="receipt-label">Способ оплаты</span>
            <span class="receipt-val">Kaspi Gold ···· 4821</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border-hairline);">
            <div>
              <div style="font-size:14px;font-weight:600;color:var(--text-primary);">Напомнить за 3 дня до списания</div>
              <div class="footnote">Пришлём расчёт выгоды в «Сообщения»</div>
            </div>
            <button class="ios-switch ${state.remindBeforeRenewal ? 'on' : ''}" data-action="toggle-remind" type="button" role="switch" aria-checked="${state.remindBeforeRenewal}" aria-label="Напомнить за 3 дня до списания"></button>
          </div>
          <button class="action-row-btn" style="color:${isLowValue ? 'var(--kaspi-red)' : 'var(--kaspi-blue)'};" data-action="open-cancel" type="button">
            <span>${isLowValue ? "Отключить автопродление" : "Управлять подпиской"}</span>
            ${ICONS.chevronRight}
          </button>
        ` : `
          <div class="footnote" style="margin-bottom:10px;">
            Подписка действует до <strong>31 декабря включительно</strong> — оставшиеся ${left} доставки сохраняются. 1 января списания $10 не будет.
          </div>
          <button class="btn btn-secondary" data-action="restore-renew" type="button">
            Включить автопродление обратно
          </button>
        `}
      </div>
    </div>

    <div class="bottom-dock">
      ${isLowValue ? `
        <button class="btn btn-primary" data-action="go-groceries" type="button">
          Использовать доставку $0 в Magnum
        </button>
        ${state.autoRenew ? `
          <button class="btn btn-text-blue" style="color:var(--kaspi-red);" data-action="open-cancel" type="button">
            Отключить автопродление
          </button>
        ` : ""}
      ` : `
        <button class="btn btn-primary" data-action="tab-home" type="button">
          Готово
        </button>
      `}
    </div>
  `;
}

function renderScreen8() {
  return `
    <header class="kaspi-navbar bordered">
      <div></div>
      <div class="nav-title">Kaspi Club</div>
      <div></div>
    </header>

    <div class="scroll-area has-tabbar">
      <div class="status-hero">
        <img class="kaspi-3d-art lg" src="${ASSET_BASE}photos/3d/04-renewal-calendar.png" alt="" />
        <h2>Kaspi Club продлён на январь</h2>
        <p>Списано $10.00 с Kaspi Gold ···· 4821<br/>Следующее продление — 1 февраля</p>
        <div class="kaspi-benefit-bar" style="width:100%;justify-content:center;margin-top:4px;">
          <span class="kaspi-green-pill">6 из 6</span>
          <span class="kaspi-benefit-text" style="flex:0 1 auto;">доставок доступно до 1 февраля</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Где работают бесплатные доставки</div>
        <div class="eco-services-strip" style="margin-bottom:10px;">
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoShop}</span>
            <span class="eco-srv-name">Магазин</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoMagnum}</span>
            <span class="eco-srv-name">Magnum</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.pharmacy}</span>
            <span class="eco-srv-name">Аптека</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.restaurants}</span>
            <span class="eco-srv-name">Рестораны</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoPets}</span>
            <span class="eco-srv-name">Зоотовары</span>
          </div>
        </div>
        <div class="footnote">
          Выбирайте 2-часовой интервал в «Способе доставки» — доставка и сбор будут $0.
        </div>
      </div>

      <div class="card card-flush">
        <div style="padding:14px 16px 6px;font-size:15px;font-weight:700;">История выгоды</div>
        <button class="list-row" data-action="go-sub" type="button">
          <div class="list-row-left">
            <div class="icon-box green">${ICONS.spark}</div>
            <div>
              <div class="list-row-title">Декабрь 2026</div>
              <div class="list-row-sub">Экономия $18.00 · 4 доставки</div>
            </div>
          </div>
          <div class="list-row-right">
            <span class="val-green">+$8.00</span>
            ${ICONS.chevronRight}
          </div>
        </button>
      </div>
    </div>

    ${renderHomeTabBar("services", 0)}
  `;
}

/* =========================================================
   REACTIVATION BRANCH RENDERERS (R0-R5)
   ========================================================= */

function renderScreenRHome() {
  const searchSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;

  return `
    <div class="kaspi-home-top">
      <div class="kaspi-search-pill">
        ${searchSvg}
        <span>Поиск по Kaspi.kz</span>
      </div>
      <button class="kaspi-cart-icon-btn" data-action="go-r0" type="button" aria-label="Корзина">
        ${ICONS.shopCart}
        <span class="mini-badge">${getCartCount()}</span>
      </button>
    </div>

    <div class="scroll-area has-tabbar" style="padding-top:0;gap:12px;">
      <div class="kaspi-service-grid" style="margin:0 -14px;">
        <button class="kaspi-grid-item" data-action="go-r0" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Shop.png" alt="Магазин" /></span>
          <span>Магазин</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Bank.png" alt="Мой Банк" /></span>
          <span>Мой Банк</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Payments.png" alt="Платежи" /></span>
          <span>Платежи</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Transfers.png" alt="Переводы" /></span>
          <span>Переводы</span>
        </button>
        <button class="kaspi-grid-item" data-action="go-r0" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Magnum.png" alt="Magnum" /></span>
          <span>Magnum</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Travel.png" alt="Travel" /></span>
          <span>Travel</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Gov.png" alt="Госуслуги" /></span>
          <span>Госуслуги</span>
        </button>
        <button class="kaspi-grid-item" data-action="tab-noop" type="button">
          <span class="kaspi-grid-icon"><img src="${ASSET_BASE}icons/png/Ad.png" alt="Объявления" /></span>
          <span>Объявления</span>
        </button>
      </div>

      <!-- Financial & Expired Subscription Tiles -->
      <div class="kaspi-fin-grid">
        <button class="kaspi-fin-tile expired-club-tile" data-action="go-r1" type="button">
          <span class="expired-club-badge">0/6</span>
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Kaspi Club</div>
            <div style="font-size:11.5px;color:var(--text-secondary);font-weight:500;">Закончилась 31 дек</div>
          </div>
        </button>
        <button class="kaspi-fin-tile" data-action="tab-noop" type="button">
          <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/KaspiRed.png" alt="Kaspi Red+" />
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Kaspi Red+</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">Рассрочка 0-0-4</div>
          </div>
        </button>
        <button class="kaspi-fin-tile" data-action="tab-noop" type="button">
          <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/Deposit.png" alt="Депозит" />
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Депозит</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">Ставка 20%</div>
          </div>
        </button>
        <button class="kaspi-fin-tile" data-action="tab-noop" type="button">
          <img class="kaspi-fin-img" src="${ASSET_BASE}icons/png/CashCredit.png" alt="Кредит" />
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">Кредит</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">До 2 млн ₸</div>
          </div>
        </button>
      </div>

      <!-- Calm Reactivation Entry Card on Home (no pushy dark patterns) -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
          <div style="flex:1;min-width:0;">
            <span class="react-chip-pill">1 января · корзина MAGNUM</span>
            <div style="font-size:15.5px;font-weight:700;color:var(--text-primary);margin-bottom:4px;">
              4 товара на $24.00 ждут оформления
            </div>
            <div class="footnote">
              Подписка истекла 31 декабря. Можно оформить разовый заказ за $28.50 или сравнить с возвратом Kaspi Club.
            </div>
          </div>
          <img class="kaspi-3d-art" src="${ASSET_BASE}photos/3d/04-renewal-calendar.png" alt="" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:stretch;">
          <button class="btn btn-primary" style="min-height:44px;height:44px;padding:0 10px;font-size:13.5px;" data-action="go-r0" type="button">
            Корзина · $28.50
          </button>
          <button class="btn-secondary-soft" style="min-height:44px;height:44px;padding:0 10px;font-size:13.5px;" data-action="go-r1" type="button">
            Сравнить Club
          </button>
        </div>
      </div>

      <div class="section-heading">
        <span>Товары в корзине MAGNUM</span>
        <button class="link-btn" style="font-size:13.5px;font-weight:500;" data-action="go-r0" type="button">В корзину</button>
      </div>
      <div class="home-product-rail">
        ${CART_ITEMS.map(item => `
          <button class="product-card" data-action="go-r0" type="button">
            <div class="product-media">
              <img src="${item.photo}" alt="${item.name}" />
              ${item.discount ? `<span class="product-disc-tag">${item.discount}</span>` : `<span class="product-disc-tag" style="background:var(--kaspi-green);">3% Б</span>`}
            </div>
            <div class="product-price-row">
              <span class="product-price-now ${item.oldPrice ? '' : 'regular'}">${fmtMoneyFull(item.price)}</span>
              ${item.oldPrice ? `<span class="product-price-old">${fmtMoneyFull(item.oldPrice)}</span>` : ""}
            </div>
            <div class="product-name">${item.name}</div>
          </button>
        `).join("")}
      </div>
    </div>

    ${renderHomeTabBar("home", 0)}
  `;
}

function renderScreenR0() {
  const count = getCartCount();
  const items = getActiveCartItems();
  const subtotal = getCartSubtotal(); // 24.00
  const totalNoSub = subtotal + 4.50; // 28.50

  if (count === 0) {
    return `
      <header class="kaspi-navbar bordered">
        <button class="nav-icon-btn" data-action="go-r-home" type="button" aria-label="Назад">${ICONS.backBlack}</button>
        <div class="nav-title">Корзина</div>
        <div></div>
      </header>

      <div class="scroll-area has-tabbar" style="justify-content:center;">
        <div class="status-hero" style="padding:28px 20px;">
          <img class="status-hero-3d" src="${ASSET_BASE}photos/3d/02-services-bag.png" alt="" />
          <h2>В корзине пока пусто</h2>
          <p>Добавьте продукты на витрине Magnum, чтобы оформить разовый заказ или сравнить с Kaspi Club.</p>
          <button class="btn btn-primary" style="margin-top:8px;" data-action="go-magnum" type="button">
            Перейти в Magnum
          </button>
        </div>
      </div>

      ${renderShopTabBar("cart", 0)}
    `;
  }

  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-r-home" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Корзина</div>
      <button class="nav-icon-btn" data-action="tab-noop" type="button" aria-label="Поделиться">${ICONS.share}</button>
    </header>

    <div class="scroll-area" style="padding-bottom:146px;">
      <div class="card">
        <div class="merchant-row" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="kaspi-checkbox checked" style="width:20px;height:20px;border-radius:5px;background:var(--kaspi-blue);color:#fff;display:inline-flex;align-items:center;justify-content:center;">${ICONS.checkSm}</span>
            <img src="${ASSET_BASE}icons/png/Magnum.png" alt="Magnum" style="width:22px;height:22px;border-radius:6px;object-fit:contain;" />
            <strong style="font-size:15px;color:var(--text-primary);">MAGNUM</strong>
          </div>
          <span class="footnote">без подписки</span>
        </div>

        <div class="footnote" style="padding:9px 11px;border-radius:10px;background:var(--surface-subtle);color:var(--text-secondary);">
          Подписка закончилась 31 декабря · доставка $3.00 + сервисный сбор $1.50
        </div>

        <button class="react-promo-card" data-action="go-r1" type="button">
          <img class="react-promo-card__art" src="${ASSET_BASE}photos/3d/01-doc-check.png" alt="" />
          <div style="flex:1;min-width:0;">
            <span class="react-chip-pill green">−$4.50 на доставке</span>
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);line-height:1.25;">
              Сравнить с возвратом Kaspi Club
            </div>
            <div class="footnote" style="margin-top:2px;">
              $28.50 разово или $34.00 с 6 доставками
            </div>
          </div>
          ${ICONS.chevronRight}
        </button>

        <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px;">
          ${items.map(item => `
            <div style="display:flex;align-items:flex-start;gap:10px;padding-top:12px;border-top:1px solid var(--border-hairline);">
              <div style="width:58px;height:58px;border-radius:12px;background:var(--surface-subtle);display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;position:relative;">
                <img src="${item.photo}" alt="${item.name}" style="width:48px;height:48px;object-fit:contain;" />
              </div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:baseline;gap:6px;">
                  <strong style="font-size:15px;font-variant-numeric:tabular-nums;">${fmtMoneyFull(item.lineTotal)}</strong>
                  ${item.lineOldTotal ? `<span style="font-size:12px;color:var(--text-muted);text-decoration:line-through;">${fmtMoneyFull(item.lineOldTotal)}</span>` : ""}
                  ${item.discount ? `<span style="font-size:10.5px;font-weight:700;background:var(--kaspi-red);color:#fff;padding:1px 5px;border-radius:4px;">${item.discount}</span>` : ""}
                </div>
                <div style="font-size:13.5px;color:var(--text-primary);margin-top:2px;line-height:1.3;">${item.name}</div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
                  <span class="footnote">${item.unit} · ${item.qtyLabel}</span>
                  <div class="qty-stepper" style="height:28px;">
                    <button type="button" data-action="cart-dec" data-id="${item.id}" aria-label="Уменьшить">−</button>
                    <span>${item.count}</span>
                    <button type="button" data-action="cart-inc" data-id="${item.id}" aria-label="Увеличить">+</button>
                  </div>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="floating-checkout-wrap" style="position:absolute;left:12px;right:12px;bottom:76px;z-index:12;">
      <button class="btn btn-primary" style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;" data-action="go-r4" type="button">
        <span style="text-align:left;line-height:1.2;">
          <strong style="display:block;font-size:16px;font-variant-numeric:tabular-nums;">${fmtMoneyFull(totalNoSub)}</strong>
          <span style="font-size:11.5px;opacity:0.88;">${fmtItemsCount(getCartCount())} + доставка $4.50</span>
        </span>
        <span style="font-weight:600;font-size:15px;">Продолжить</span>
      </button>
    </div>

    ${renderShopTabBar("cart", getCartCount())}
  `;
}

function renderScreenR1() {
  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-r0" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Сравнение условий</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock" style="gap:12px;">
      <!-- 3D Hero Header (Uber One / DashPass inspired) -->
      <div class="react-hero-banner">
        <div style="flex:1;min-width:0;">
          <span class="react-chip-pill">Честный выбор · 1 января</span>
          <div style="font-size:16px;font-weight:700;color:var(--text-primary);line-height:1.25;">
            Точная сумма к списанию сегодня
          </div>
          <div class="footnote" style="margin-top:4px;">
            Сравните разовый заказ и возврат Kaspi Club на 30 дней — без скрытых условий.
          </div>
        </div>
        <img class="react-hero-banner__art" src="${ASSET_BASE}photos/3d/06-honest-shield.png" alt="" />
      </div>

      <!-- Interactive Comparison Cards -->
      <div class="compare-grid">
        <div class="compare-card">
          <div class="compare-kicker">Разовый заказ</div>
          <div class="compare-price">$28.50</div>
          <span class="compare-badge" style="background:var(--surface-subtle);color:var(--text-secondary);">Без подписки</span>
          <div class="compare-lines">
            <div>Товары MAGNUM: <strong>$24.00</strong></div>
            <div>Доставка + сбор: <strong>$4.50</strong></div>
            <div>Подписка: <strong>$0</strong></div>
          </div>
        </div>

        <div class="compare-card highlight">
          <div class="compare-kicker">С Kaspi Club</div>
          <div class="compare-price">$34.00</div>
          <span class="compare-badge">Окупится с 3-й</span>
          <div class="compare-lines">
            <div>Товары MAGNUM: <strong>$24.00</strong></div>
            <div>Доставка: <span class="compare-strike">$4.50</span><span class="green">$0</span></div>
            <div>Подписка (1 мес): <strong>$10.00</strong></div>
          </div>
        </div>
      </div>

      <!-- Visual Breakeven Bar Chart (Swiggy / DashPass pattern) -->
      <div class="honest-math-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="font-size:14.5px;font-weight:700;color:var(--text-primary);">Когда подписка выходит в плюс</div>
          <span style="font-size:11.5px;font-weight:600;color:var(--kaspi-green-dark);">6 доставок / мес</span>
        </div>

        <div class="breakeven-chart" aria-label="График окупаемости по числу заказов">
          <div class="breakeven-col">
            <div class="breakeven-bar-track"><div class="breakeven-bar" style="height:10px;"></div></div>
            <div class="breakeven-val">−$5.50</div>
            <div class="breakeven-lbl">1 заказ</div>
          </div>
          <div class="breakeven-col">
            <div class="breakeven-bar-track"><div class="breakeven-bar" style="height:18px;"></div></div>
            <div class="breakeven-val">−$1.00</div>
            <div class="breakeven-lbl">2 заказа</div>
          </div>
          <div class="breakeven-col is-profit">
            <div class="breakeven-bar-track"><div class="breakeven-bar" style="height:26px;"></div></div>
            <div class="breakeven-val">+$3.50</div>
            <div class="breakeven-lbl">3 заказа</div>
          </div>
          <div class="breakeven-col is-profit">
            <div class="breakeven-bar-track"><div class="breakeven-bar" style="height:36px;"></div></div>
            <div class="breakeven-val">+$8.00</div>
            <div class="breakeven-lbl">4 заказа</div>
          </div>
        </div>

        <div class="footnote">
          Если в январе нужен только один заказ — выгоднее оформить без подписки за $28.50.
        </div>
      </div>

      <!-- 5 Ecosystem Services Strip -->
      <div class="card">
        <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">6 доставок действуют в 5 сервисах</div>
        <div class="eco-services-strip">
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoShop}</span>
            <span class="eco-srv-name">Магазин</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoMagnum}</span>
            <span class="eco-srv-name">Magnum</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.restaurants}</span>
            <span class="eco-srv-name">Рестораны</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.pharmacy}</span>
            <span class="eco-srv-name">Аптека</span>
          </div>
          <div class="eco-srv-pill">
            <span class="eco-srv-icon">${ICONS.ecoPets}</span>
            <span class="eco-srv-name">Зоотовары</span>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="go-r2" type="button">
        Возобновить и выбрать время · $34.00
      </button>
      <button class="btn btn-text-blue" data-action="go-r4" type="button">
        Оформить разово без подписки · $28.50
      </button>
    </div>
  `;
}

function renderScreenR2() {
  const slot = SLOTS[state.reactSlot] || SLOTS.sub_today;

  return `
    <header class="kaspi-navbar bordered">
      <button class="nav-icon-btn" data-action="go-r1" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Возобновление Kaspi Club</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock" style="gap:12px;">
      <!-- Order Thumb Strip + Address -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${ASSET_BASE}icons/png/Magnum.png" alt="Magnum" style="width:20px;height:20px;border-radius:5px;" />
            <strong style="font-size:14.5px;">Заказ MAGNUM · 4 товара</strong>
          </div>
          <span class="footnote">ул. Толе би, 120</span>
        </div>
        <div class="thumb-strip" style="margin-bottom:4px;">
          ${getActiveCartItems().map(item => `
            <div class="mini-prod-card">
              <div class="mini-prod-box">
                <img src="${item.photo}" alt="${item.name}" />
                <span class="mini-qty-pill">${item.qtyLabel}</span>
              </div>
              <span class="mini-prod-price">${fmtMoneyFull(item.lineTotal)}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Time Slot Selection with 3D Delivery Art -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
          <div>
            <div class="card-title" style="margin-bottom:2px;">1. Выберите время доставки ($0)</div>
            <div class="footnote">Первая из 6 бесплатных доставок в январе.</div>
          </div>
          <img src="${ASSET_BASE}photos/3d/01-delivery-box.png" alt="" style="width:48px;height:48px;object-fit:contain;flex-shrink:0;" />
        </div>
        <div style="display:flex;gap:8px;">
          ${["sub_today", "sub_tomorrow"].map(id => {
            const s = SLOTS[id];
            const active = state.reactSlot === id;
            return `
              <button
                type="button"
                data-action="pick-react-slot"
                data-slot="${id}"
                class="slot-tile ${active ? 'active' : ''}"
                style="flex:1;min-width:0;"
              >
                <span class="slot-tile-time">${s.tileTime}</span>
                <span class="slot-tile-day">${s.tileDay} · $0</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Payment Method + Receipt -->
      <div class="pay-method-row">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="pay-gold-badge">GOLD</span>
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--text-primary);">Kaspi Gold · *4821</div>
            <div class="footnote">Списание сегодня и 1 февраля</div>
          </div>
        </div>
        ${ICONS.chevronRight}
      </div>

      <div class="card">
        <div class="card-title">2. Итого к списанию сегодня (1 января)</div>
        <div class="receipt-row">
          <span class="receipt-label">Заказ MAGNUM (${slot.title})</span>
          <span class="receipt-val">$24.00</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Доставка и сервисный сбор</span>
          <span class="receipt-val"><span class="compare-strike">$4.50</span><strong style="color:var(--kaspi-green-dark);">$0.00</strong></span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Kaspi Club (1 янв — 1 фев)</span>
          <span class="receipt-val">$10.00</span>
        </div>
        <div class="receipt-row" style="padding-top:8px;margin-top:6px;border-top:1px solid var(--border-hairline);font-weight:700;">
          <span>Всего сегодня</span>
          <span>$34.00</span>
        </div>
        <div class="footnote" style="margin-top:8px;">
          Напомним в «Сообщениях» за 3 дня до продления <strong>1 февраля</strong>. Отмена в 2 тапа.
        </div>
      </div>

      <button class="consent-row ${state.reactConsent ? 'checked' : ''}" data-action="toggle-react-consent" type="button">
        <span class="consent-box">${state.reactConsent ? ICONS.checkSm : ""}</span>
        <span class="consent-text">
          Согласен с возобновлением подписки за <strong>$10.00/мес</strong> и списанием <strong>$34.00</strong> сегодня (заказ $24.00 + подписка $10.00)
        </span>
      </button>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="open-payment-sheet" data-context="r2" type="button" ${state.reactConsent ? "" : "disabled"}>
        Оплатить $34.00 и возобновить
      </button>
      <button class="btn btn-text-blue" data-action="go-r0" type="button">
        Отмена · вернуться в корзину
      </button>
    </div>
  `;
}

function renderScreenR3() {
  const slot = SLOTS[state.reactSlot] || SLOTS.sub_today;

  return `
    <header class="kaspi-navbar bordered">
      <div></div>
      <div class="nav-title">Заказ и подписка</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock" style="gap:12px;">
      <div class="status-hero">
        <img class="status-hero-3d" src="${ASSET_BASE}photos/3d/03-calendar-rocket.png" alt="" />
        <h2>Kaspi Club активен, заказ принят</h2>
        <p>Заказ MAGNUM на $24.00 · ${slot.title}<br/>Подписка продлена до 1 февраля ($10.00)</p>
        <div class="kaspi-benefit-bar" style="width:100%;justify-content:center;margin-top:6px;">
          <span class="kaspi-green-pill">5 из 6</span>
          <span class="kaspi-benefit-text" style="flex:0 1 auto;">доставок осталось до 1 февраля</span>
        </div>
      </div>

      <div class="order-tracker">
        <div class="tracker-step is-done">
          <span class="tracker-dot">✓</span>
          <span class="tracker-label">Оплачено</span>
          <span class="tracker-sub">Kaspi Gold</span>
        </div>
        <div class="tracker-step is-now">
          <span class="tracker-dot">2</span>
          <span class="tracker-label">Сборка</span>
          <span class="tracker-sub">MAGNUM</span>
        </div>
        <div class="tracker-step">
          <span class="tracker-dot">3</span>
          <span class="tracker-label">Курьер</span>
          <span class="tracker-sub">${slot.tileTime}</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Детали списания</div>
        <div class="receipt-row">
          <span class="receipt-label">Товары MAGNUM</span>
          <span class="receipt-val">$24.00</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Kaspi Club (до 1 февраля)</span>
          <span class="receipt-val">$10.00</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Экономия на этом заказе</span>
          <span class="receipt-val" style="color:var(--kaspi-green-dark);">−$4.50</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border-hairline);">
          <img src="${ASSET_BASE}photos/3d/06-honest-shield.png" alt="" style="width:36px;height:36px;object-fit:contain;flex-shrink:0;" />
          <div class="footnote">
            Если заказ отменится до сборки, доставка вернётся в подписку (снова станет 6 из 6). Повторного списания $10 не будет.
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="go-s8" type="button">
        Перейти в Kaspi Club
      </button>
      <button class="btn btn-text-blue" data-action="tab-home" type="button">
        На главную
      </button>
    </div>
  `;
}

function renderScreenR4() {
  const items = getActiveCartItems();
  const subtotal = getCartSubtotal();
  const total = subtotal + 4.50;

  return `
    <header class="kaspi-navbar">
      <button class="nav-icon-btn" data-action="go-r0" type="button" aria-label="Назад">${ICONS.backBlack}</button>
      <div class="nav-title">Способ доставки</div>
      <div></div>
    </header>

    <div class="scroll-area white-scroll has-tall-dock" style="gap:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div class="order-section-title" style="margin:0;">Заказ 1 (MAGNUM)</div>
        <span class="footnote">${fmtItemsCount(getCartCount())} · без подписки</span>
      </div>

      <!-- Authentic Kaspi IMG_1088 Horizontal Product Strip -->
      <div class="thumb-strip">
        ${items.map(item => `
          <div class="mini-prod-card">
            <div class="mini-prod-box">
              <img src="${item.photo}" alt="${item.name}" />
              <span class="mini-qty-pill">${item.qtyLabel}</span>
            </div>
            <span class="mini-prod-price">${fmtMoneyFull(item.lineTotal)}</span>
          </div>
        `).join("")}
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:17px;font-weight:700;color:var(--text-primary);">Доставка курьером</div>
        <div style="font-size:14.5px;color:var(--text-primary);">
          <strong>Сегодня к 18:00</strong> · срочная <span class="tabular">($3.00 + сбор $1.50)</span>
        </div>

        <!-- Horizontal Slot Tiles matching Kaspi IMG_1088 -->
        <div class="slot-tiles-grid">
          <button class="slot-tile active" data-action="tab-noop" type="button">
            <span class="slot-tile-time">⚡ к 18:00</span>
            <span class="slot-tile-day">сегодня · $4.50</span>
          </button>
          <button class="slot-tile" data-action="tab-noop" type="button">
            <span class="slot-tile-time">19:00 - 21:00</span>
            <span class="slot-tile-day">сегодня · $4.50</span>
          </button>
          <button class="slot-tile" data-action="tab-noop" type="button">
            <span class="slot-tile-time">10:00 - 12:00</span>
            <span class="slot-tile-day">завтра · $4.50</span>
          </button>
        </div>
      </div>

      <div class="kaspi-address-link">улица Толе би, 120, кв. 45</div>

      <button class="kaspi-outlined-btn" style="border-radius:8px;padding:8px 14px;" data-action="tab-noop" type="button">
        Добавить доверенного получателя
      </button>

      <!-- Payment Method Row -->
      <div class="pay-method-row" style="background:var(--surface-subtle);border:none;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="pay-gold-badge">GOLD</span>
          <div>
            <div style="font-size:14px;font-weight:600;color:var(--text-primary);">Kaspi Gold · *4821</div>
            <div class="footnote">Разовая оплата без подключения подписки</div>
          </div>
        </div>
        ${ICONS.chevronRight}
      </div>

      <!-- Receipt Card with 3D Box Art -->
      <div class="kaspi-gray-note with-art" style="flex-direction:column;align-items:stretch;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="kaspi-gray-note-title">Разовый заказ без подписки</div>
            <div class="footnote">Никаких автосписаний и скрытых подключений.</div>
          </div>
          <img class="kaspi-3d-art" src="${ASSET_BASE}photos/3d/01-delivery-box.png" alt="" style="width:52px;height:52px;" />
        </div>
        <div style="border-top:1px solid var(--border-strong);padding-top:8px;">
          <div class="receipt-row">
            <span class="receipt-label">Товары MAGNUM</span>
            <span class="receipt-val">${fmtMoneyFull(subtotal)}</span>
          </div>
          <div class="receipt-row">
            <span class="receipt-label">Доставка курьером</span>
            <span class="receipt-val">$3.00</span>
          </div>
          <div class="receipt-row">
            <span class="receipt-label">Сервисный сбор</span>
            <span class="receipt-val">$1.50</span>
          </div>
          <div class="receipt-row" style="padding-top:6px;margin-top:4px;border-top:1px solid var(--border-strong);font-weight:700;">
            <span>Итого к оплате</span>
            <span>${fmtMoneyFull(total)}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-dock">
      <div class="kaspi-benefit-bar neutral">
        <span class="kaspi-green-pill" style="background:#757575;">$4.50</span>
        <span class="kaspi-benefit-text" style="color:var(--text-secondary);">Доставка + сбор · разовая покупка</span>
      </div>
      <button class="btn btn-primary" data-action="open-payment-sheet" data-context="r4" type="button">
        Оплатить ${fmtMoneyFull(total)}
      </button>
    </div>
  `;
}

function renderScreenR5() {
  return `
    <header class="kaspi-navbar bordered">
      <div></div>
      <div class="nav-title">Заказ оформлен</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock" style="gap:12px;">
      <div class="status-hero">
        <img class="status-hero-3d" src="${ASSET_BASE}photos/3d/01-delivery-box.png" alt="" />
        <h2>Заказ принят · $28.50</h2>
        <p>Доставка сегодня к 18:00 · MAGNUM<br/>Подписка не подключалась, повторных списаний нет.</p>
      </div>

      <div class="order-tracker">
        <div class="tracker-step is-done">
          <span class="tracker-dot">✓</span>
          <span class="tracker-label">Оплачено</span>
          <span class="tracker-sub">$28.50</span>
        </div>
        <div class="tracker-step is-now">
          <span class="tracker-dot">2</span>
          <span class="tracker-label">Сборка</span>
          <span class="tracker-sub">MAGNUM</span>
        </div>
        <div class="tracker-step">
          <span class="tracker-dot">3</span>
          <span class="tracker-label">Курьер</span>
          <span class="tracker-sub">к 18:00</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Товары в заказе (4)</div>
        <div class="thumb-strip" style="margin-bottom:10px;">
          ${getActiveCartItems().map(item => `
            <div class="mini-prod-card">
              <div class="mini-prod-box">
                <img src="${item.photo}" alt="${item.name}" />
                <span class="mini-qty-pill">${item.qtyLabel}</span>
              </div>
              <span class="mini-prod-price">${fmtMoneyFull(item.lineTotal)}</span>
            </div>
          `).join("")}
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Товары MAGNUM</span>
          <span class="receipt-val">$24.00</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Доставка + сервисный сбор</span>
          <span class="receipt-val">$4.50</span>
        </div>
        <div class="receipt-row" style="padding-top:8px;margin-top:6px;border-top:1px solid var(--border-hairline);font-weight:700;">
          <span>Оплачено · Kaspi Gold</span>
          <span>$28.50</span>
        </div>
      </div>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="go-s5" type="button">
        Перейти в «Мои заказы»
      </button>
      <button class="btn btn-text-blue" data-action="go-r-home" type="button">
        На главную
      </button>
    </div>
  `;
}

function renderScreenEdgeDDone() {
  return `
    <header class="kaspi-navbar bordered">
      <div></div>
      <div class="nav-title">Kaspi Club</div>
      <div></div>
    </header>

    <div class="scroll-area has-dock" style="gap:12px;">
      <div class="status-hero">
        <img class="status-hero-3d" src="${ASSET_BASE}photos/3d/06-honest-shield.png" alt="" />
        <h2>Автопродление отключено</h2>
        <p>1 января списания $10.00 не будет.<br/>Подписка продолжает действовать до 31 декабря.</p>
        <div class="kaspi-benefit-bar" style="width:100%;justify-content:center;margin-top:6px;">
          <span class="kaspi-green-pill">2 из 6</span>
          <span class="kaspi-benefit-text" style="flex:0 1 auto;">доставок доступны до 31 декабря</span>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Что остаётся активным до конца периода</div>
        <div class="receipt-row">
          <span class="receipt-label">Оставшиеся доставки ($0)</span>
          <span class="receipt-val">2 из 6 до 31 дек</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Сэкономлено в декабре</span>
          <span class="receipt-val" style="color:var(--kaspi-green-dark);">$18.00 (+$8.00)</span>
        </div>
        <div class="receipt-row">
          <span class="receipt-label">Следующее списание</span>
          <span class="receipt-val">Отключено</span>
        </div>
        <div class="footnote" style="margin-top:8px;">
          Вы можете вернуть автопродление в любой момент одним нажатием без потери истории экономии.
        </div>
      </div>
    </div>

    <div class="bottom-dock">
      <button class="btn btn-primary" data-action="go-sub" type="button">
        Вернуться в Kaspi Club
      </button>
      <button class="btn btn-text-blue" data-action="restore-renew" type="button">
        Включить автопродление снова
      </button>
    </div>
  `;
}

/* =========================================================
   AUTHENTIC KASPI BOTTOM SHEETS (IMG_1076 + IMG_1100!)
   ========================================================= */

function renderSortSheet() {
  return `
    <div class="sheet-grabber"></div>
    <div class="sheet-header">
      <h3>Сортировка</h3>
      <button class="sheet-close" data-action="close-sheet" type="button" aria-label="Закрыть">✕</button>
    </div>
    <div class="kaspi-sort-list">
      ${Object.entries(MAGNUM_SORT_LABELS).map(([id, label]) => `
        <button class="kaspi-sort-row ${state.magnumSort === id ? 'selected' : ''}" data-action="pick-magnum-sort" data-sort="${id}" type="button">
          <span class="kaspi-radio-ring" aria-hidden="true"></span>
          <span>${label}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function renderConflictSheet() {
  const chosen = SLOTS[state.draftSlot];
  return `
    <div class="sheet-grabber"></div>
    <div class="sheet-header">
      <h3>Интервал 19:00–21:00 уже занят</h3>
      <button class="sheet-close" data-action="close-sheet" type="button" aria-label="Закрыть">✕</button>
    </div>

    <div class="footnote">
      Корзина ($24.00) и адрес сохранены. Выберите другой интервал — платная доставка подтверждается только вами.
    </div>

    <!-- Authentic IMG_1076 list with right-aligned #F14635 check circles -->
    <div class="kaspi-sheet-list">
      <button class="kaspi-sheet-row ${state.draftSlot === 'sub_tomorrow' ? 'selected' : ''}" data-action="pick-draft-slot" data-slot="sub_tomorrow" type="button">
        <div>
          <div style="font-size:15.5px;font-weight:600;color:var(--text-primary);">Завтра, 10:00–12:00 · <span style="color:var(--kaspi-green-dark);">$0</span></div>
          <div class="footnote">Ближайший с Kaspi Club · экономия $4.50 · итого $24.00</div>
        </div>
        <span class="kaspi-check-circle">${state.draftSlot === 'sub_tomorrow' ? ICONS.checkSm : ""}</span>
      </button>

      <button class="kaspi-sheet-row ${state.draftSlot === 'express' ? 'selected' : ''}" data-action="pick-draft-slot" data-slot="express" type="button">
        <div>
          <div style="font-size:15.5px;font-weight:600;color:var(--text-primary);">⚡ Сегодня к 18:00 · $4.50</div>
          <div class="footnote">Срочная доставка $3 + сбор $1.50 · итого $28.50</div>
        </div>
        <span class="kaspi-check-circle">${state.draftSlot === 'express' ? ICONS.checkSm : ""}</span>
      </button>
    </div>

    <button class="btn btn-primary" data-action="confirm-conflict-slot" type="button">
      ${chosen.isSub ? "Выбрать Завтра 10:00–12:00 · $24.00" : "Подтвердить срочную · $28.50"}
    </button>
    <button class="btn btn-text-blue" data-action="close-sheet" type="button">
      Вернуться к заказу
    </button>
  `;
}

function renderCancelSheet() {
  const reasons = [
    "Пользуюсь только 1–2 сервисами",
    "Редко заказываю доставку",
    "Неудобные интервалы времени",
    "Слишком дорого"
  ];
  const left = getDeliveriesLeft();

  return `
    <div class="sheet-grabber"></div>
    <div class="sheet-header">
      <h3>Отключение автопродления</h3>
      <button class="sheet-close" data-action="close-sheet" type="button" aria-label="Закрыть">✕</button>
    </div>

    <div class="kaspi-gray-note with-art">
      <div class="kaspi-note-copy">
        <div class="kaspi-gray-note-title">Подписка продолжит работать до 31 декабря</div>
        <div class="footnote">
          Оставшиеся ${left} бесплатные доставки не сгорят. 1 января списания $10.00 не будет.
        </div>
      </div>
      <div class="kaspi-note-art" aria-hidden="true">
        <img class="kaspi-3d-art sm" src="${ASSET_BASE}photos/3d/06-honest-shield.png" alt="" />
      </div>
    </div>

    <div>
      <div style="font-size:13.5px;font-weight:600;margin-bottom:8px;">
        Подскажите, почему отключаете? <span style="font-weight:400;color:var(--text-muted);">(необязательно)</span>
      </div>
      <div class="reason-chips">
        ${reasons.map(r => `
          <button class="reason-chip ${state.cancelReason === r ? 'selected' : ''}" data-action="pick-reason" data-reason="${r}" type="button">
            ${r}
          </button>
        `).join("")}
      </div>
    </div>

    <button class="btn btn-danger-outline" data-action="confirm-cancel" type="button">
      Отключить автопродление
    </button>
    <button class="btn btn-text-blue" data-action="close-sheet" type="button">
      Оставить подписку
    </button>
  `;
}

function renderPaymentSheet() {
  const ctx = state.paymentContext || "s3";
  const subtotal = getCartSubtotal();
  let deliveryFee = 0;
  let serviceFee = 0;
  let subFee = 0;
  let savedSub = 0;

  if (ctx === "s3") {
    const slot = SLOTS[state.selectedSlot];
    deliveryFee = slot.deliveryFee;
    serviceFee = slot.serviceFee;
    savedSub = slot.isSub ? 4.50 : 0;
  } else if (ctx === "r2") {
    subFee = 10.00;
    savedSub = 4.50;
  } else if (ctx === "r4") {
    deliveryFee = 3.00;
    serviceFee = 1.50;
  }

  const bonusDiscount = state.spendBonuses ? 2.00 : 0;
  const rawTotal = subtotal + deliveryFee + serviceFee + subFee;
  const finalTotal = Math.max(0, rawTotal - bonusDiscount);
  const redInstallment = (finalTotal / 4).toFixed(2);

  return `
    <div class="pay-island top">
      <div class="pay-sheet-bar">
        <div class="sheet-grabber"></div>
        <button class="sheet-close" data-action="close-sheet" type="button" aria-label="Закрыть">✕</button>
      </div>

      <div class="pay-row">
        <span>Заказ</span>
        <span>${fmtMoneyFull(subtotal)}</span>
      </div>
      <div class="pay-divider"></div>
      <div class="pay-row">
        <span>Доставка и сбор</span>
        <span class="${deliveryFee + serviceFee === 0 ? 'val-green' : ''}">
          ${deliveryFee + serviceFee === 0 ? "$0" : fmtMoneyFull(deliveryFee + serviceFee)}
        </span>
      </div>
      ${subFee > 0 ? `
        <div class="pay-divider"></div>
        <div class="pay-row">
          <span>Kaspi Club (1 янв — 1 фев)</span>
          <span>${fmtMoneyFull(subFee)}</span>
        </div>
      ` : ""}
      ${savedSub > 0 ? `
        <div class="kaspi-benefit-bar">
          <span class="kaspi-green-pill">-$4.50</span>
          <span class="kaspi-benefit-text">экономия с Kaspi Club в этом заказе</span>
        </div>
      ` : ""}

      <button class="pay-bonus-row" data-action="toggle-spend-bonuses" type="button">
        <span class="pay-toggle ${state.spendBonuses ? 'on' : ''}" aria-hidden="true"></span>
        <div>
          <div style="font-size:15.5px;color:var(--text-primary);">Потратить Бонусы</div>
          <div style="font-size:12.5px;color:var(--text-secondary);">
            ${state.spendBonuses ? "Спишем $2.00 бонусами из 7 000 Б" : "Накоплено 7 000 Б (доступно $2.00)"}
          </div>
        </div>
      </button>

      <div class="pay-divider"></div>
      <div class="pay-row total">
        <span>К оплате</span>
        <span>${fmtMoneyFull(finalTotal)}</span>
      </div>
    </div>

    <div class="pay-island bottom">
      <div class="pay-methods-head">
        <h4>Способы оплаты</h4>
        <button class="link-btn" style="font-size:14.5px;font-weight:500;" data-action="toggle-hide-balances" type="button">
          ${state.hideBalances ? "Показать суммы" : "Скрыть суммы"}
        </button>
      </div>

      <button class="pay-method-row ${state.paymentMethod === 'gold' ? 'selected' : ''}" data-action="select-payment-method" data-method="gold" type="button">
        <div class="pay-method-left">
          <span class="pay-radio"></span>
          <span class="pay-card-badge gold">Gold</span>
          <div>
            <div class="pay-method-name">Kaspi Gold</div>
          </div>
        </div>
        <span class="pay-method-balance">${state.hideBalances ? "••••" : "$420.00"}</span>
      </button>

      <button class="pay-method-row ${state.paymentMethod === 'red' ? 'selected' : ''}" data-action="select-payment-method" data-method="red" type="button">
        <div class="pay-method-left">
          <span class="pay-radio"></span>
          <span class="pay-card-badge red">Red+</span>
          <div>
            <div class="pay-method-name">Kaspi Red+</div>
            <div class="pay-installment">
              <span class="pay-yellow-pill">$${redInstallment}</span>
              <span>×4 мес</span>
            </div>
          </div>
        </div>
        <span class="pay-method-balance">${state.hideBalances ? "••••" : "$500.00"}</span>
      </button>

      <button class="btn btn-primary" data-action="confirm-payment" type="button" style="margin-top:4px;">
        Оплатить ${fmtMoneyFull(finalTotal)}
      </button>
    </div>
  `;
}

/* =========================================================
   RUSSIAN TYPOGRAPHER (NO WIDOWS, NBSP FOR PREPOSITIONS & NUMBERS)
   ========================================================= */

function typografText(str) {
  if (!str || str.length < 3) return str;
  const NBSP = "\u00A0";
  let s = str;
  // Non-breaking space before em-dash / en-dash / middle dot
  s = s.replace(/\s+([—–−·])/g, NBSP + "$1");
  // Prevent line break between minus/plus sign and currency symbol
  s = s.replace(/([−+\-])(\$)/g, "$1\u2060$2");
  // Non-breaking space after short Russian prepositions, conjunctions, particles (1–3 chars)
  const preps = /(^|[\s(«„])(в|во|с|со|к|ко|о|об|у|и|а|но|да|на|по|за|из|от|до|не|ни|бы|же|ли|или|при|без|для|под|над|про|как|что|где|кто|чем|уже|ещё|еще)\s+/gi;
  s = s.replace(preps, "$1$2" + NBSP);
  s = s.replace(preps, "$1$2" + NBSP);
  // Keep "плата за ...", "цена за ..." together so the first noun doesn't hang at line end
  s = s.replace(/(плата|цена|списание|экономия|доставка)\s+(за|на|до|по|из|от|с)\u00A0/gi, "$1" + NBSP + "$2" + NBSP);
  // Non-breaking space between numbers/currency/percent and the following word/unit
  s = s.replace(/(\d+%?|\$\d+(?:[.,]\d+)?)\s+([а-яёa-z₸Б×])/gi, "$1" + NBSP + "$2");
  // Never leave a single orphan word on the last line (glue last two words if >= 3 words)
  const trimmed = s.trim();
  if (trimmed.split(/\s+/).length >= 3) {
    s = s.replace(/(\S+)\s+(\S{1,20})(\s*)$/, "$1" + NBSP + "$2$3");
  }
  return s;
}

function typografDom(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  let node;
  while ((node = walker.nextNode())) {
    const parentTag = node.parentElement && node.parentElement.tagName;
    if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "INPUT" || parentTag === "TEXTAREA") continue;
    const next = typografText(node.nodeValue);
    if (next !== node.nodeValue) node.nodeValue = next;
  }
}

/* =========================================================
   MAIN RENDER & INSPECTOR SYNC
   ========================================================= */

let lastRenderedScreen = null;

function render() {
  const prevScrollEl = $viewport.querySelector(".scroll-area");
  const prevScrollTop = (lastRenderedScreen === state.screen && prevScrollEl) ? prevScrollEl.scrollTop : 0;
  lastRenderedScreen = state.screen;
  const timeByScreen = {
    home: "9:41", shop: "9:41", favorites: "19:26", magnum: "9:41", services: "9:41", orders: "18:38",
    s0: "17:18", s1: "17:24", s2: "17:25", s3: "17:26", s4: "17:27",
    s5: "18:40", s6: "10:15", s7: "10:16", s8: "09:05",
    r_home: "18:08", r0: "18:10", r1: "18:11", r2: "18:12", r3: "18:13", r4: "18:12", r5: "18:13",
    edge_a: "10:16", edge_b: "17:26", edge_c: "19:10", edge_d: "10:17", edge_d_done: "10:18"
  };
  $statusTime.textContent = timeByScreen[state.screen] || "17:24";
  $viewport.classList.toggle("white-canvas", state.screen === "s2" || state.screen === "r4");

  let html = "";
  switch (state.screen) {
    case "home": html = renderScreenHome(); break;
    case "shop": html = renderScreenShop(); break;
    case "favorites": html = renderScreenFavorites(); break;
    case "magnum": html = renderScreenMagnum(); break;
    case "services": html = renderScreenServices(); break;
    case "orders": html = renderScreenOrders(); break;
    case "s0": html = renderScreen0(); break;
    case "s1": html = renderScreen1(false); break;
    case "s2": html = renderScreen2(); break;
    case "s3": html = renderScreen3(); break;
    case "s4": html = renderScreen4(); break;
    case "s5": html = renderScreen5(); break;
    case "s6": html = renderScreen6(); break;
    case "s7": html = renderScreen7(false); break;
    case "s8": html = renderScreen8(); break;
    case "r_home": html = renderScreenRHome(); break;
    case "r0": html = renderScreenR0(); break;
    case "r1": html = renderScreenR1(); break;
    case "r2": html = renderScreenR2(); break;
    case "r3": html = renderScreenR3(); break;
    case "r4": html = renderScreenR4(); break;
    case "r5": html = renderScreenR5(); break;
    case "edge_a": html = renderScreen7(true); break;
    case "edge_b": html = renderScreen3(); break;
    case "edge_c": html = renderScreen1(true); break;
    case "edge_d": html = renderScreen7(false); break;
    case "edge_d_done": html = renderScreenEdgeDDone(); break;
    default: html = renderScreen0();
  }
  $viewport.innerHTML = html;
  typografDom($viewport);
  if (prevScrollTop > 0) {
    const nextScrollEl = $viewport.querySelector(".scroll-area");
    if (nextScrollEl) nextScrollEl.scrollTop = prevScrollTop;
  }

  $bottomSheet.classList.toggle("payment-sheet", state.sheet === "payment");
  if (state.sheet === "conflict") {
    $bottomSheet.innerHTML = renderConflictSheet();
    typografDom($bottomSheet);
    $sheetBackdrop.hidden = false;
  } else if (state.sheet === "cancel") {
    $bottomSheet.innerHTML = renderCancelSheet();
    typografDom($bottomSheet);
    $sheetBackdrop.hidden = false;
  } else if (state.sheet === "payment") {
    $bottomSheet.innerHTML = renderPaymentSheet();
    typografDom($bottomSheet);
    $sheetBackdrop.hidden = false;
  } else if (state.sheet === "sort") {
    $bottomSheet.innerHTML = renderSortSheet();
    typografDom($bottomSheet);
    $sheetBackdrop.hidden = false;
  } else {
    $sheetBackdrop.hidden = true;
    $bottomSheet.innerHTML = "";
  }

  if (callbacks.onStateChange) callbacks.onStateChange({ ...state });
}

function syncTimelineTabs() {
  const $tl = document.getElementById("timelineTabs");
  const s = state.screen;
  const isReact = s.startsWith("r");
  if ($tl) {
    const group =
      ["home", "shop", "magnum", "services", "s0", "s1", "s2", "s3", "s4", "edge_b", "edge_c"].includes(s) ? "day12" :
      (s === "s5" || s === "orders") ? "day19" :
      ["s6", "s7", "edge_a", "edge_d"].includes(s) ? "day29" :
      s === "s8" ? "jan1" : "react";
    $tl.querySelectorAll(".tl-tab").forEach((el) => {
      const isAct = el.dataset.tlGroup === group;
      el.classList.toggle("active", isAct);
      el.setAttribute("aria-selected", String(isAct));
    });
  }
  const $bt = document.getElementById("branchTabs");
  const $mainList = document.getElementById("mainStepList");
  const $reactList = document.getElementById("reactivationStepList");
  const $edgeList = document.getElementById("edgeList");
  if ($bt && $mainList && $reactList && $edgeList) {
    const isEdge = s.startsWith("edge_") || state.sheet === "conflict" || state.sheet === "cancel";
    const activeBranch = isEdge ? "edges" : (isReact ? "reactivation" : "retention");
    $bt.querySelectorAll(".branch-tab").forEach((el) => {
      const isAct = el.dataset.branch === activeBranch;
      el.classList.toggle("active", isAct);
      el.setAttribute("aria-selected", String(isAct));
    });
    $mainList.hidden = activeBranch !== "retention";
    $reactList.hidden = activeBranch !== "reactivation";
    $edgeList.hidden = activeBranch !== "edges";
  }
}

function getLogicalStepId() {
  if (state.sheet === "conflict") return "edge_b";
  if (state.sheet === "cancel") return "edge_d";
  return state.screen;
}

function renderInspector() {
  const activeKey = getLogicalStepId();
  const isReact = activeKey.startsWith("r");

  const statSavingsEl = document.getElementById("statSavings");
  if (isReact) {
    document.getElementById("statLabel1").textContent = "Статус";
    document.getElementById("statLabel2").textContent = "Сегодня";
    document.getElementById("statLabel3").textContent = "Доставки";
    statSavingsEl.textContent = activeKey === "r3" ? "Активна" : "Истекла";
    statSavingsEl.classList.toggle("green", activeKey === "r3");
    document.getElementById("statPayoff").textContent =
      activeKey === "r2" || activeKey === "r3" ? "$34.00" :
      activeKey === "r4" || activeKey === "r5" ? "$28.50" : "$28.50 / $34";
    document.getElementById("statDeliveries").textContent = activeKey === "r3" ? "5 из 6" : "0 из 6";
  } else {
    const savings = getMonthlySavings();
    const left = getDeliveriesLeft();
    const payoffPct = Math.round((savings / 10) * 100);
    document.getElementById("statLabel1").textContent = "Выгода (дек)";
    document.getElementById("statLabel2").textContent = "Окупаемость";
    document.getElementById("statLabel3").textContent = "Доставки";
    statSavingsEl.textContent = fmtMoneyFull(savings);
    statSavingsEl.classList.add("green");
    document.getElementById("statPayoff").textContent = state.screen === "s8" ? "Новый цикл" : `${payoffPct}%`;
    document.getElementById("statDeliveries").textContent = `${left} из 6`;
  }

  const info = RATIONALE[activeKey] || RATIONALE.s0;
  document.getElementById("rationaleBadge").textContent = info.badge;
  document.getElementById("rationaleTitle").textContent = info.title;
  document.getElementById("rationaleText").textContent = info.text;
  document.getElementById("rationaleMetric").textContent = info.metric;

  document.getElementById("mainStepList").innerHTML = MAIN_STEPS.map(step => `
    <button class="step-btn ${activeKey === step.id ? 'active' : ''}" data-nav="${step.id}" type="button">
      <span class="step-num">${step.num}</span>
      <span class="step-label">${step.label}</span>
    </button>
  `).join("");

  document.getElementById("reactivationStepList").innerHTML = REACTIVATION_STEPS.map(step => `
    <button class="step-btn ${activeKey === step.id ? 'active' : ''}" data-nav="${step.id}" type="button">
      <span class="step-num">${step.num}</span>
      <span class="step-label">${step.label}</span>
    </button>
  `).join("");

  document.getElementById("edgeList").innerHTML = EDGE_CASES.map(edge => `
    <button class="edge-btn ${activeKey === edge.id ? 'active' : ''}" data-nav="${edge.id}" type="button">
      <span class="edge-tag">${edge.tag}</span>
      <span class="edge-name">${edge.name}</span>
    </button>
  `).join("");
}

/* =========================================================
   EVENT DELEGATION
   ========================================================= */

const handleClick = (e) => {
  const navBtn = e.target.closest("[data-nav]");
  if (navBtn) {
    navigate(navBtn.dataset.nav, { fromSidebar: true });
    return;
  }

  if (e.target === $sheetBackdrop) {
    state.sheet = null;
    if (state.screen === "edge_b") state.screen = "s3";
    if (state.screen === "edge_d") state.screen = "s7";
    render();
    return;
  }

  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;

  switch (actionEl.dataset.action) {
    case "set-magnum-filter": {
      state.magnumFilter = actionEl.dataset.filter || "all";
      state.magnumCatKey = actionEl.dataset.key || state.magnumFilter;
      render();
      break;
    }
    case "open-sort-sheet": {
      state.sheet = "sort";
      render();
      break;
    }
    case "pick-magnum-sort": {
      state.magnumSort = actionEl.dataset.sort || "popular";
      state.sheet = null;
      render();
      break;
    }
    case "toggle-cart-item": {
      const pid = actionEl.dataset.id;
      if (pid) {
        if (state.unselectedCart[pid]) delete state.unselectedCart[pid];
        else state.unselectedCart[pid] = true;
        render();
      }
      break;
    }
    case "toggle-select-all": {
      const activeIds = getActiveCartItems().map(i => i.id);
      const anyUnselected = activeIds.some(id => state.unselectedCart[id]);
      if (anyUnselected) {
        state.unselectedCart = {};
      } else {
        activeIds.forEach(id => { state.unselectedCart[id] = true; });
      }
      render();
      break;
    }
    case "clear-cart": {
      const activeIds = getActiveCartItems().map(i => i.id);
      activeIds.forEach(id => {
        if (!state.unselectedCart[id]) delete state.cart[id];
      });
      state.unselectedCart = {};
      render();
      break;
    }
    case "cart-inc": {
      const pid = actionEl.dataset.id;
      if (pid) {
        state.cart[pid] = (state.cart[pid] || 0) + 1;
        render();
      }
      break;
    }
    case "cart-dec": {
      const pid = actionEl.dataset.id;
      if (pid && (state.cart[pid] || 0) > 0) {
        state.cart[pid] = state.cart[pid] - 1;
        if (state.cart[pid] <= 0) delete state.cart[pid];
        render();
      }
      break;
    }
    case "shop-inc": {
      const sid = actionEl.dataset.id;
      if (sid) {
        if (!state.shopCart) state.shopCart = {};
        state.shopCart[sid] = (state.shopCart[sid] || 0) + 1;
        render();
      }
      break;
    }
    case "shop-dec": {
      const sid = actionEl.dataset.id;
      if (sid && state.shopCart && state.shopCart[sid] > 0) {
        state.shopCart[sid] = state.shopCart[sid] - 1;
        if (state.shopCart[sid] <= 0) delete state.shopCart[sid];
        render();
      }
      break;
    }
    case "go-shop":
      navigate("shop");
      break;
    case "go-favorites":
      navigate("favorites");
      break;
    case "toggle-favorite": {
      const fid = actionEl.dataset.id;
      if (fid) {
        if (!state.favorites) state.favorites = {};
        if (state.favorites[fid]) {
          delete state.favorites[fid];
          showToast("Удалено из избранного");
        } else {
          state.favorites[fid] = true;
          showToast("Добавлено в избранное");
        }
        render();
      }
      break;
    }
    case "set-fav-tab": {
      state.favTab = actionEl.dataset.tab === "sellers" ? "sellers" : "products";
      render();
      break;
    }
    case "set-fav-filter": {
      state.favFilter = actionEl.dataset.filter || "all";
      render();
      break;
    }
    case "go-magnum":
      navigate("magnum");
      break;
    case "go-orders":
      navigate("orders");
      break;
    case "go-s0":
      navigate("s0");
      break;
    case "go-groceries":
      state.isRepeatFlow = false;
      navigate("magnum", { keepSlot: false });
      break;
    case "go-cart":
      navigate("s1", { keepSlot: true, keepProgress: true });
      break;
    case "go-delivery":
      navigate("s2", { keepSlot: true });
      break;
    case "select-slot":
      state.selectedSlot = actionEl.dataset.slot;
      if (SLOTS[state.selectedSlot].isSub) {
        showToast("Выбран интервал с Kaspi Club · экономия $4.50");
      }
      render();
      break;
    case "pick-draft-slot":
      state.draftSlot = actionEl.dataset.slot;
      render();
      break;
    case "go-checkout":
      navigate("s3", { keepSlot: true });
      break;
    case "trigger-conflict":
      state.draftSlot = "sub_tomorrow";
      state.screen = "edge_b";
      state.sheet = "conflict";
      render();
      break;
    case "confirm-conflict-slot":
      state.selectedSlot = state.draftSlot;
      state.sheet = null;
      state.screen = "s3";
      showToast(
        SLOTS[state.selectedSlot].isSub
          ? "Выбран бесплатный слот завтра 10:00–12:00 · $24.00"
          : "Подтверждена срочная доставка · $28.50"
      );
      render();
      break;
    case "set-delivery-mode":
      state.deliveryMode = actionEl.dataset.mode || "courier";
      render();
      break;
    case "open-payment-red":
      state.paymentMethod = "red";
      state.paymentContext = actionEl.dataset.context || "s3";
      state.sheet = "payment";
      render();
      break;
    case "open-payment-sheet":
      if (actionEl.dataset.context === "r2" && !state.reactConsent) return;
      state.paymentContext = actionEl.dataset.context || "s3";
      state.sheet = "payment";
      render();
      break;
    case "select-payment-method":
      state.paymentMethod = actionEl.dataset.method || "gold";
      render();
      break;
    case "toggle-spend-bonuses":
      state.spendBonuses = !state.spendBonuses;
      render();
      break;
    case "toggle-hide-balances":
      state.hideBalances = !state.hideBalances;
      render();
      break;
    case "confirm-payment": {
      const ctx = state.paymentContext || "s3";
      const cardLabel = state.paymentMethod === "red" ? "Kaspi Red+" : "Kaspi Gold";
      state.sheet = null;
      if (ctx === "r2") {
        state.reactSubscribed = true;
        navigate("r3");
        showToast(`Оплачено через ${cardLabel} · подписка возобновлена`);
      } else if (ctx === "r4") {
        navigate("r5");
        showToast(`Оплачено через ${cardLabel} · $28.50 без подписки`);
      } else {
        if (SLOTS[state.selectedSlot].isSub) {
          state.deliveriesUsed = Math.min(state.maxDeliveries, state.deliveriesUsed + 1);
        }
        navigate("s4");
        showToast(`Оплачено через ${cardLabel}`);
      }
      break;
    }
    case "place-order":
      if (SLOTS[state.selectedSlot].isSub) {
        state.deliveriesUsed = Math.min(state.maxDeliveries, state.deliveriesUsed + 1);
      }
      navigate("s4");
      break;
    case "go-s4":
      navigate("s4");
      break;
    case "go-s5":
      navigate("s5");
      break;
    case "repeat-order":
      state.isRepeatFlow = true;
      state.selectedSlot = "express";
      navigate("s1", { keepSlot: true, keepProgress: true });
      showToast("Корзина собрана заново — нажмите «Продолжить»");
      break;
    case "go-s6":
      navigate("s6");
      break;
    case "go-sub":
      navigate("s7");
      break;
    case "go-s8":
      navigate("s8");
      break;
    case "go-r-home":
      navigate("r_home");
      break;
    case "go-r0":
      state.reactConsent = false;
      navigate("r0");
      break;
    case "go-r1":
      navigate("r1");
      break;
    case "go-r2":
      state.reactConsent = false;
      navigate("r2");
      break;
    case "pick-react-slot":
      state.reactSlot = actionEl.dataset.slot;
      render();
      break;
    case "toggle-react-consent":
      state.reactConsent = !state.reactConsent;
      render();
      break;
    case "confirm-reactivation":
      if (!state.reactConsent) return;
      state.reactSubscribed = true;
      navigate("r3");
      showToast("Подписка возобновлена · $34.00 ($24 заказ + $10 подписка)");
      break;
    case "go-r4":
      navigate("r4");
      break;
    case "go-r5":
      navigate("r5");
      showToast("Разовый заказ оформлен · $28.50 без подписки");
      break;
    case "toggle-service": {
      const srv = actionEl.dataset.service;
      state.expandedServices[srv] = !state.expandedServices[srv];
      render();
      break;
    }
    case "toggle-remind":
      state.remindBeforeRenewal = !state.remindBeforeRenewal;
      showToast(state.remindBeforeRenewal
        ? "Напоминание за 3 дня до продления включено"
        : "Напоминание перед списанием выключено");
      render();
      break;
    case "open-cancel":
      state.sheet = "cancel";
      render();
      break;
    case "pick-reason":
      state.cancelReason = actionEl.dataset.reason;
      render();
      break;
    case "confirm-cancel":
      state.autoRenew = false;
      state.sheet = null;
      navigate("edge_d_done");
      showToast("Автопродление отключено · Подписка активна до 31 декабря");
      break;
    case "restore-renew":
      state.autoRenew = true;
      navigate("s7");
      showToast("Автопродление снова включено · 1 января ($10)");
      break;
    case "close-sheet":
      state.sheet = null;
      if (state.screen === "edge_b") state.screen = "s3";
      if (state.screen === "edge_d") state.screen = "s7";
      render();
      break;
    case "toast-fullprice":
      showToast("Оформление по полной цене $28.50 (лимит 6/6 исчерпан)");
      break;
    case "tab-home":
      navigate("home");
      break;
    case "go-services":
      navigate("services");
      break;
    case "tab-msg":
      navigate("s6");
      break;
    case "tab-sub":
      navigate("services");
      break;
    case "tab-kasper":
    case "tab-noop":
      break;
  }
};


  // Intercept checkout if slotConflict circumstance is enabled
  const origNavigate = navigate;

  $phoneScreen.addEventListener("click", handleClick);

  function applyTheme(theme) {
    state.theme = theme;
    $phoneScreen.classList.toggle("theme-dark", theme === "dark");
  }

  function setScreen(screenId, opts = {}) {
    if (opts.sheet !== undefined) {
      navigate(screenId, { ...opts, silent: true });
      state.sheet = opts.sheet;
      render();
    } else {
      navigate(screenId, { ...opts, silent: true, fromSidebar: true });
    }
  }

  function applyCircumstances(circ = {}) {
    state = createInitialState();
    state.theme = $phoneScreen.classList.contains("theme-dark") ? "dark" : "light";
    if (circ.expiredSub) {
      navigate("r_home", { silent: true, fromSidebar: true });
    } else if (circ.limitExhausted) {
      navigate("edge_c", { silent: true, fromSidebar: true });
    } else if (circ.lowValue) {
      navigate("edge_a", { silent: true, fromSidebar: true });
    } else if (circ.slotConflict) {
      navigate("edge_b", { silent: true, fromSidebar: true });
    } else if (circ.dec29Summary) {
      navigate("s6", { silent: true, fromSidebar: true });
    } else if (circ.repeatOrder) {
      navigate("s5", { silent: true, fromSidebar: true });
    } else {
      navigate("home", { silent: true, fromSidebar: true });
    }
  }

  function reset(initialScreen = "home", initialSheet = null) {
    const theme = state.theme;
    state = createInitialState();
    state.theme = theme;
    navigate(initialScreen, { silent: true, fromSidebar: true });
    if (initialSheet) {
      state.sheet = initialSheet;
      render();
    }
  }

  const RAIL_SELECTOR = ".home-product-rail, .thumb-strip, .slot-tiles-grid, .catalog-filters, .magnum-promo-rail, .magnum-cat-grid, .magnum-discount-rail";
  let dragRail = null;
  let dragStartX = 0;
  let dragScrollLeft = 0;
  let didDrag = false;

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    const rail = e.target.closest(RAIL_SELECTOR);
    if (!rail) return;
    dragRail = rail;
    dragStartX = e.clientX;
    dragScrollLeft = rail.scrollLeft;
    didDrag = false;
    rail.classList.add("is-dragging");
  };

  const handleMouseMove = (e) => {
    if (!dragRail) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 5) didDrag = true;
    if (didDrag) {
      e.preventDefault();
      dragRail.scrollLeft = dragScrollLeft - dx;
    }
  };

  const handleMouseUp = () => {
    if (!dragRail) return;
    dragRail.classList.remove("is-dragging");
    dragRail = null;
  };

  const handleClickCapture = (e) => {
    if (didDrag) {
      e.stopPropagation();
      e.preventDefault();
      didDrag = false;
    }
  };

  $phoneScreen.addEventListener("mousedown", handleMouseDown);
  window.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("mouseup", handleMouseUp);
  $phoneScreen.addEventListener("click", handleClickCapture, true);

  function destroy() {
    destroyed = true;
    clearTimeout(toastTimer);
    $phoneScreen.removeEventListener("click", handleClick);
    $phoneScreen.removeEventListener("click", handleClickCapture, true);
    $phoneScreen.removeEventListener("mousedown", handleMouseDown);
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleMouseUp);
  }

  return {
    render,
    setScreen,
    applyTheme,
    applyCircumstances,
    reset,
    destroy,
    getState: () => ({ ...state }),
  };
}
