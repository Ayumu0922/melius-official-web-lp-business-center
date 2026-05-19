import { useEffect, useRef, useState } from 'react';
import {
  ArrowTextLink,
  BarsIcon,
  DownIcon,
  Eyebrow,
  FooterLink,
  FormField,
  GridIcon,
  HeaderIconButton,
  HeartIcon,
  ImagePanel,
  MenuLink,
  OfficeButton,
  OfficeCard,
  PageShell,
  SoftIconButton,
  StatBlock,
  TextControl,
} from './components/ui';

type Locale = 'en' | 'ja';
type ThemeMode = 'light' | 'dark';
type LocalizedText = Record<Locale, string>;

const localeStorageKey = 'melius-official-web-lp-business-center-locale';
const themeStorageKey = 'melius-official-web-lp-business-center-theme';

const images = {
  tower: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=86',
  facade: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=86',
  lobby: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=86',
  lounge: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=86',
  meeting: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=86',
  skyline: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=86',
};

function getPreviewParam(keys: string[]) {
  if (typeof window === 'undefined') {
    return null;
  }

  const params = new URLSearchParams(window.location.search);

  for (const key of keys) {
    const value = params.get(key);

    if (value) {
      return value;
    }
  }

  return null;
}

const getInitialLocale = (): Locale => {
  const requested = getPreviewParam(['locale', 'lang', 'language', 'melius_locale']);

  if (requested === 'ja' || requested === 'en') {
    return requested;
  }

  if (typeof window === 'undefined') {
    return 'en';
  }

  const stored = window.localStorage.getItem(localeStorageKey);
  return stored === 'ja' ? 'ja' : 'en';
};

const getInitialTheme = (): ThemeMode => {
  const requested = getPreviewParam(['theme', 'themeMode', 'colorScheme', 'melius_theme']);

  if (requested === 'light' || requested === 'dark') {
    return requested;
  }

  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
};

const copy = {
  en: {
    menu: 'Menu',
    close: 'Close',
    favorites: 'Favorites',
    choose: 'Choose an office',
    language: 'JP',
    languageAria: 'Switch language to Japanese',
    theme: {
      light: 'Light',
      dark: 'Dark',
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
    },
    nav: {
      project: 'About the project',
      location: 'Location',
      center: 'Business center',
      offices: 'Office selection',
      contact: 'Request a call',
    },
    hero: {
      title: 'The architecture of new momentum',
      class: 'Class (A) premium business center',
      scroll: 'Scroll to project',
    },
    intro: {
      eyebrow: 'The momentum to rise higher',
      title: 'The momentum to rise higher',
      lead: 'Luma Center is a new generation of offices that brings a new level of premium quality and clarity to Class A business real estate.',
      body: 'Efficient layouts, panoramic glazing, private terraces, and hotel-level lobby services create a benchmark for the next business district.',
      statement: 'At this level, the address becomes a strategic advantage.',
    },
    format: {
      eyebrow: 'About the project',
      title: 'A new premium format',
      lead: 'Three towers with softly rotated facades create a quiet architectural rhythm around open courtyards.',
      body: 'The building language is deliberately light: curved glass, radiant metal, and uninterrupted views frame each workspace without visual noise.',
      counter: '1 / 2',
    },
    location: {
      eyebrow: 'Location',
      titleA: 'At the center',
      titleB: 'At the heart of business',
      titleC: 'of life',
      bodyA: 'The business center sits inside a growing urban district with direct access to transit, retail, hotels, and the city core.',
      bodyB: 'A balanced location gives teams a complete workday: quick meetings, lunch outdoors, evening services, and a clean route home.',
      stats: [
        { value: '1', unit: 'min walk', label: 'Retail gallery' },
        { value: '3', unit: 'min walk', label: 'Metro station' },
        { value: '7', unit: 'min drive', label: 'Downtown edge' },
        { value: '11', unit: 'min drive', label: 'Airport highway' },
      ],
    },
    center: {
      eyebrow: 'Business center',
      title: 'Designed with people in mind',
      lead: 'Luma celebrates freedom and self-sufficiency. The towers are connected by landscaped paths rather than a heavy podium.',
      body: 'Employees can hold informal meetings on cafe terraces or step outside during lunch breaks, while employers gain a calm tool for daily productivity.',
      images: ['Courtyard', 'Lobby', 'Meeting lounge', 'Terrace'],
    },
    status: {
      eyebrow: 'Interior status',
      title: 'A tangible sense of status',
      lead: 'Wave-like ceilings and tall inclined columns make the lobby a continuation of the exterior architecture.',
      body: 'Natural stone floors, warm wall panels, media surfaces, and soft seating communicate the quality of a resident company before guests reach the elevators.',
    },
    offices: {
      title: 'Choose an office',
      byParams: 'By parameters',
      masterplan: 'On the master plan',
      cards: [
        { title: 'Tower A / Level 12', meta: '742 sq m / corner suite', price: 'From 28 seats' },
        { title: 'Tower B / Level 18', meta: '1,180 sq m / panoramic floor', price: 'From 46 seats' },
        { title: 'Tower C / Level 07', meta: '418 sq m / private terrace', price: 'From 18 seats' },
      ],
    },
    request: {
      title: 'Request a call',
      name: 'Your name',
      phone: 'Phone number',
      note: 'By clicking the call request button, you agree to be contacted about this sample business center template.',
      submit: 'Call me back',
    },
    footer: {
      legal: 'Any information provided on this template is for demonstration purposes only and does not constitute a public offer. Building names, location details, visualisations, prices, and contacts are sample data for generated Melius apps.',
      copyright: '© 2026 Luma Properties',
      credit: 'Template by Melius',
    },
  },
  ja: {
    menu: 'メニュー',
    close: '閉じる',
    favorites: 'お気に入り',
    choose: 'オフィスを選ぶ',
    language: 'EN',
    languageAria: '英語に切り替える',
    theme: {
      light: 'ライト',
      dark: 'ダーク',
      toLight: 'ライトモードに切り替える',
      toDark: 'ダークモードに切り替える',
    },
    nav: {
      project: 'プロジェクト',
      location: '立地',
      center: 'ビジネスセンター',
      offices: 'オフィス選択',
      contact: '電話相談',
    },
    hero: {
      title: '新しい上昇をつくる建築',
      class: 'クラスA プレミアム ビジネスセンター',
      scroll: 'プロジェクトへ移動',
    },
    intro: {
      eyebrow: '上昇するための推進力',
      title: 'The momentum to rise higher',
      lead: 'Luma Centerは、クラスAオフィスに新しい品質と静かな存在感をもたらす次世代のビジネスセンターです。',
      body: '効率的な区画、パノラマガラス、専用テラス、ホテル水準のロビーサービスが、次のビジネス地区の基準をつくります。',
      statement: 'この水準では、アドレスそのものが戦略になります。',
    },
    format: {
      eyebrow: 'プロジェクト',
      title: '新しいプレミアムフォーマット',
      lead: 'ゆるやかに回転するファサードを持つ3つのタワーが、開かれた中庭の周囲に静かな建築リズムを生み出します。',
      body: '曲面ガラス、輝きのある金属、途切れない眺望で、働く空間を過度に飾らず軽やかに整えます。',
      counter: '1 / 2',
    },
    location: {
      eyebrow: '立地',
      titleA: 'ビジネスの中心',
      titleB: '暮らしの中心',
      titleC: 'その両方へ',
      bodyA: 'ビジネスセンターは、交通、商業、ホテル、都心部へ素早く接続できる成長中の都市地区に位置します。',
      bodyB: '会議、屋外ランチ、アフターサービス、帰路まで、働く一日をきれいにつなぐバランスの良い立地です。',
      stats: [
        { value: '1', unit: '分 徒歩', label: '商業ギャラリー' },
        { value: '3', unit: '分 徒歩', label: '地下鉄駅' },
        { value: '7', unit: '分 車', label: '都心エリア' },
        { value: '11', unit: '分 車', label: '空港高速' },
      ],
    },
    center: {
      eyebrow: 'ビジネスセンター',
      title: '人を中心に設計する',
      lead: 'Lumaは自由さと自立性を大切にします。重たい共通基壇ではなく、植栽のある動線でタワー同士をつなぎます。',
      body: 'カフェテラスでのカジュアルな打ち合わせ、昼休みの外気浴、集中しやすい共用部が、日々の生産性を静かに支えます。',
      images: ['中庭', 'ロビー', 'ミーティングラウンジ', 'テラス'],
    },
    status: {
      eyebrow: 'インテリア',
      title: '目に見えるステータス',
      lead: '波のような天井と高い斜柱により、ロビーは外観建築の続きとして体験されます。',
      body: '天然石の床、温かい壁面、メディアスクリーン、上質なシートが、来訪者に企業の格を伝えます。',
    },
    offices: {
      title: 'オフィスを選ぶ',
      byParams: '条件で探す',
      masterplan: 'マスタープランで見る',
      cards: [
        { title: 'Tower A / 12階', meta: '742平米 / コーナースイート', price: '28席から' },
        { title: 'Tower B / 18階', meta: '1,180平米 / パノラマフロア', price: '46席から' },
        { title: 'Tower C / 7階', meta: '418平米 / 専用テラス', price: '18席から' },
      ],
    },
    request: {
      title: '電話相談を依頼',
      name: 'お名前',
      phone: '電話番号',
      note: '電話相談ボタンを押すと、このサンプルビジネスセンターテンプレートについて連絡を受けることに同意したものとみなされます。',
      submit: '折り返しを依頼',
    },
    footer: {
      legal: 'このテンプレートの情報はデモ用途のみであり、公開募集または申込の誘引ではありません。建物名、立地、ビジュアル、価格、連絡先はMelius生成アプリ向けのサンプルデータです。',
      copyright: '© 2026 Luma Properties',
      credit: 'Template by Melius',
    },
  },
};

const text = (value: LocalizedText, locale: Locale) => value[locale];

const sectionLinks = [
  { id: 'project', number: '01', href: '#project' },
  { id: 'location', number: '02', href: '#location' },
  { id: 'center', number: '03', href: '#center' },
  { id: 'offices', number: '04', href: '#offices' },
  { id: 'contact', number: '05', href: '#request' },
] as const;

const brandLetters = ['L', 'U', 'M', 'A'];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroStageRef = useRef<HTMLElement | null>(null);

  const t = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(localeStorageKey, locale);
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    document.documentElement.dataset.themePreference = themeMode;
    document.documentElement.style.colorScheme = themeMode;
    window.localStorage.setItem(themeStorageKey, themeMode);
  }, [themeMode]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;

    const updateHeroMotion = () => {
      frame = 0;
      const stage = heroStageRef.current;

      if (!stage) {
        return;
      }

      const rect = stage.getBoundingClientRect();
      const viewportHeight = Math.max(window.innerHeight, 1);
      const travel = Math.max(stage.offsetHeight - viewportHeight, 1);
      const progress = clamp(-rect.top / travel);
      const imageProgress = smooth(clamp((progress - 0.48) / 0.52));
      const titleProgress = smooth(clamp(progress / 0.42));
      const wordProgress = smooth(clamp(progress / 0.92));
      const rootStyle = document.documentElement.style;

      rootStyle.setProperty('--bc-hero-title-y', `${-titleProgress * 86}px`);
      rootStyle.setProperty('--bc-hero-title-opacity', `${1 - titleProgress}`);
      rootStyle.setProperty('--bc-hero-word-y', `${-wordProgress * viewportHeight * 0.42}px`);
      rootStyle.setProperty('--bc-hero-word-scale', `${1 - wordProgress * 0.46}`);
      rootStyle.setProperty('--bc-hero-word-opacity', `${1 - imageProgress * 0.18}`);
      rootStyle.setProperty('--bc-hero-class-y', `${-wordProgress * viewportHeight * 0.20}px`);
      rootStyle.setProperty('--bc-hero-class-opacity', `${1 - imageProgress * 0.62}`);
      rootStyle.setProperty('--bc-hero-rib-left-x', `${-progress * 130}px`);
      rootStyle.setProperty('--bc-hero-rib-left-y', `${-progress * viewportHeight * 0.46}px`);
      rootStyle.setProperty('--bc-hero-rib-center-x', `${-progress * 330}px`);
      rootStyle.setProperty('--bc-hero-rib-center-y', `${-progress * viewportHeight * 0.48}px`);
      rootStyle.setProperty('--bc-hero-rib-center-scale', `${1 - progress * 0.16}`);
      rootStyle.setProperty('--bc-hero-rib-back-x', `${progress * 90}px`);
      rootStyle.setProperty('--bc-hero-rib-back-y', `${-progress * viewportHeight * 0.28}px`);
      rootStyle.setProperty('--bc-hero-next-y', `${(1 - imageProgress) * viewportHeight}px`);
      rootStyle.setProperty('--bc-hero-next-scale', `${1.055 - imageProgress * 0.055}`);
      rootStyle.setProperty('--bc-hero-next-opacity', `${imageProgress}`);
      rootStyle.setProperty('--bc-hero-next-title-y', `${(1 - imageProgress) * 120}px`);
      rootStyle.setProperty('--bc-hero-next-title-blur', `${(1 - imageProgress) * 13}px`);
      rootStyle.setProperty('--bc-hero-next-title-opacity', `${imageProgress}`);
    };

    const requestUpdate = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(updateHeroMotion);
    };

    updateHeroMotion();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  const toggleLocale = () => setLocale((current) => (current === 'en' ? 'ja' : 'en'));
  const toggleTheme = () => setThemeMode((current) => (current === 'light' ? 'dark' : 'light'));

  return (
    <PageShell data-melius-ui-id="business-center-page">
      <header
        data-melius-ui-id="site-header"
        data-melius-ui-role="navigation"
        className="fixed left-0 right-0 top-0 z-40 flex h-[70px] items-start justify-between px-5 pt-5 text-black dark:text-white"
      >
        <div className="flex items-center gap-2">
          <HeaderIconButton data-melius-ui-id="menu-button" label={menuOpen ? t.close : t.menu} onClick={() => setMenuOpen(true)}>
            <BarsIcon />
          </HeaderIconButton>
          <SoftIconButton data-melius-ui-id="favorite-button" label={t.favorites}>
            <HeartIcon />
          </SoftIconButton>
        </div>
        <OfficeButton data-melius-ui-id="header-office-cta" href="#offices">
          <span>{t.choose}</span>
          <GridIcon />
        </OfficeButton>
      </header>

      {menuOpen ? (
        <div
          data-melius-ui-id="menu-overlay"
          data-melius-ui-role="dialog"
          className="fixed inset-0 z-50 grid bg-black px-5 py-5 text-white animate-menu-reveal"
        >
          <div className="flex items-start justify-between">
            <p data-melius-ui-id="menu-brand" className="text-[28px] font-normal uppercase leading-none tracking-[0.34em]">
              Luma
            </p>
            <HeaderIconButton data-melius-ui-id="menu-close-button" label={t.close} onClick={() => setMenuOpen(false)}>
              <span aria-hidden="true" className="text-[20px] leading-none">×</span>
            </HeaderIconButton>
          </div>
          <nav data-melius-ui-id="menu-links" className="self-center">
            {sectionLinks.map((link) => (
              <MenuLink key={link.id} data-melius-ui-id={`menu-link-${link.id}`} href={link.href} onClick={() => setMenuOpen(false)}>
                <span className="text-[12px] font-medium uppercase leading-none text-white/[0.42]">{link.number}</span>
                <span className="text-[42px] font-normal uppercase leading-[0.95] tracking-[0] md:text-[78px]">
                  {t.nav[link.id]}
                </span>
              </MenuLink>
            ))}
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-5 border-t border-white/[0.18] pt-5">
            <div className="flex gap-6">
              <TextControl data-melius-ui-id="menu-language-toggle" onClick={toggleLocale}>
                {t.language}
              </TextControl>
              <TextControl data-melius-ui-id="menu-theme-toggle" onClick={toggleTheme}>
                {themeMode === 'light' ? t.theme.dark : t.theme.light}
              </TextControl>
            </div>
            <p data-melius-ui-id="menu-note" className="max-w-[340px] text-[12px] font-medium uppercase leading-[1.35] text-white/[0.52]">
              {t.hero.class}
            </p>
          </div>
        </div>
      ) : null}

      <section
        ref={heroStageRef}
        data-melius-ui-id="hero-scroll-stage"
        className="relative h-[260svh] bg-[#f7f7f4] text-black dark:bg-[#0d0e10] dark:text-white"
      >
        <div data-melius-ui-id="hero-section" className="scroll-hero sticky top-0 h-[100svh] overflow-hidden">
          <div data-melius-ui-id="hero-architecture" data-melius-ui-role="image" className="architecture-field">
            <span className="architecture-rib architecture-rib-left" />
            <span className="architecture-rib architecture-rib-center" />
            <span className="architecture-rib architecture-rib-back" />
          </div>
          <h1
            data-melius-ui-id="hero-title"
            className="scroll-hero-title absolute left-5 right-5 top-[86px] z-10 text-center text-[23px] font-normal uppercase leading-[1.06] tracking-[0] md:left-1/2 md:right-auto md:top-5 md:w-[420px] md:text-[28px]"
          >
            {t.hero.title}
          </h1>
          <div
            data-melius-ui-id="hero-wordmark"
            className="scroll-hero-wordmark absolute inset-x-5 top-[42%] z-10 grid grid-cols-4 items-center text-[110px] font-normal uppercase leading-none tracking-[0] md:inset-x-10 md:top-[43%] md:text-[188px]"
            aria-label="Luma"
          >
            {brandLetters.map((letter, index) => (
              <span key={letter} data-melius-ui-id={`hero-wordmark-letter-${index + 1}`} className="text-center">
                {letter}
              </span>
            ))}
          </div>
          <p
            data-melius-ui-id="hero-class-label"
            className="scroll-hero-class absolute bottom-[26%] left-1/2 z-10 w-[190px] -translate-x-1/2 text-center text-[13px] font-medium uppercase leading-[1.25] text-black/[0.46] dark:text-white/[0.58] md:bottom-[46%] md:left-[73%]"
          >
            {t.hero.class}
          </p>
          <div data-melius-ui-id="hero-transition-image-panel" className="scroll-hero-next absolute inset-0 z-20 overflow-hidden">
            <ImagePanel data-melius-ui-id="hero-transition-building-panel" uiId="hero-transition-building-image" src={images.tower} alt={t.intro.title} eager />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(180deg,rgba(247,247,244,0)_0%,rgba(247,247,244,0.98)_100%)] dark:bg-[linear-gradient(180deg,rgba(13,14,16,0)_0%,rgba(13,14,16,0.98)_100%)]" />
            <h2
              data-melius-ui-id="hero-transition-title"
              className="scroll-hero-next-title absolute bottom-10 left-5 right-5 grid gap-1 text-[38px] font-normal uppercase leading-[0.9] tracking-[0] text-black dark:text-white md:bottom-9 md:left-10 md:right-10 md:grid-cols-2 md:gap-6 md:text-[70px] md:leading-[0.92]"
            >
              <span>{t.intro.title.split(' to ')[0]}</span>
              <span className="text-right">{t.intro.title.includes(' to ') ? `to ${t.intro.title.split(' to ')[1]}` : t.intro.eyebrow}</span>
            </h2>
          </div>
          <a
            data-melius-ui-id="hero-scroll-button"
            href="#project"
            aria-label={t.hero.scroll}
            className="absolute bottom-5 right-5 z-30 inline-grid h-9 w-9 place-items-center rounded-[7px] bg-black/[0.06] text-black transition hover:bg-black/[0.12] dark:bg-white/[0.14] dark:text-white dark:hover:bg-white/[0.22]"
          >
            <DownIcon />
          </a>
        </div>
      </section>

      <section id="project" data-melius-ui-id="project-section" className="bg-white text-black dark:bg-[#111315] dark:text-white">
        <div className="grid gap-10 px-5 py-14 md:grid-cols-[1.25fr_0.75fr] md:px-10 md:py-20">
          <div className="animate-fade-up">
            <Eyebrow data-melius-ui-id="project-eyebrow">{t.intro.eyebrow}</Eyebrow>
            <h2 data-melius-ui-id="project-title" className="mt-5 max-w-[930px] text-[48px] font-normal uppercase leading-[0.95] tracking-[0] md:text-[82px]">
              {t.intro.title}
            </h2>
            <p data-melius-ui-id="project-lead" className="mt-8 max-w-[520px] text-[24px] font-normal leading-[1.1] tracking-[0] md:text-[30px]">
              {t.intro.lead}
            </p>
          </div>
          <div className="grid content-end gap-8 md:pb-2">
            <p data-melius-ui-id="project-body" className="text-[16px] font-normal leading-[1.45] text-black/[0.64] dark:text-white/[0.66] md:text-[19px]">
              {t.intro.body}
            </p>
            <p data-melius-ui-id="project-statement" className="max-w-[380px] text-[26px] font-normal uppercase leading-[1.05] tracking-[0] md:text-[34px]">
              {t.intro.statement}
            </p>
            <ArrowTextLink data-melius-ui-id="project-about-link" href="#format">
              {t.nav.project}
            </ArrowTextLink>
          </div>
        </div>
      </section>

      <section id="format" data-melius-ui-id="format-section" className="grid bg-[#f7f7f4] text-black dark:bg-[#0b0c0d] dark:text-white lg:grid-cols-[0.52fr_0.48fr]">
        <div className="px-5 py-16 md:px-10 md:py-24">
          <Eyebrow data-melius-ui-id="format-eyebrow">{t.format.eyebrow}</Eyebrow>
          <h2 data-melius-ui-id="format-title" className="mt-6 max-w-[580px] text-[56px] font-normal uppercase leading-[0.92] tracking-[0] md:text-[96px]">
            {t.format.title}
          </h2>
          <p data-melius-ui-id="format-lead" className="mt-8 max-w-[500px] text-[24px] leading-[1.12] tracking-[0] text-black/[0.82] dark:text-white/[0.82]">
            {t.format.lead}
          </p>
          <p data-melius-ui-id="format-body" className="mt-8 max-w-[470px] text-[16px] leading-[1.5] text-black/[0.58] dark:text-white/[0.62] md:text-[18px]">
            {t.format.body}
          </p>
        </div>
        <div className="grid min-h-[740px] grid-rows-[1fr_auto]">
          <div className="grid grid-cols-2 gap-1 p-1">
            <ImagePanel data-melius-ui-id="format-facade-panel" uiId="format-facade-image" src={images.facade} alt={t.format.title} />
            <ImagePanel data-melius-ui-id="format-skyline-panel" uiId="format-skyline-image" src={images.skyline} alt={t.location.titleA} />
          </div>
          <div data-melius-ui-id="format-counter" className="flex items-center justify-between border-t border-black/[0.10] px-5 py-4 text-[12px] font-medium uppercase text-black/[0.48] dark:border-white/[0.16] dark:text-white/[0.56] md:px-10">
            <span>{t.format.counter}</span>
            <span>{t.nav.project}</span>
          </div>
        </div>
      </section>

      <section id="location" data-melius-ui-id="location-section" className="bg-white px-5 py-16 text-black dark:bg-[#111315] dark:text-white md:px-10 md:py-24">
        <Eyebrow data-melius-ui-id="location-eyebrow">{t.location.eyebrow}</Eyebrow>
        <h2
          data-melius-ui-id="location-title"
          className="mt-5 max-w-[1260px] text-[52px] font-normal uppercase leading-[0.95] tracking-[0] md:text-[96px] lg:text-[118px]"
        >
          {t.location.titleA}{' '}
          <span className="text-black/[0.32] dark:text-white/[0.34]">{t.location.titleB}</span>{' '}
          {t.location.titleC}
        </h2>
        <div className="mt-12 grid gap-9 md:grid-cols-[0.52fr_0.48fr] md:gap-16">
          <div className="grid gap-7 text-[18px] leading-[1.45] text-black/[0.62] dark:text-white/[0.64] md:text-[22px]">
            <p data-melius-ui-id="location-body-a">{t.location.bodyA}</p>
            <p data-melius-ui-id="location-body-b">{t.location.bodyB}</p>
            <ArrowTextLink data-melius-ui-id="location-link" href="#center">
              {t.nav.location}
            </ArrowTextLink>
          </div>
          <div data-melius-ui-id="location-metrics" className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4 md:gap-x-5">
            {t.location.stats.map((stat, index) => (
              <StatBlock
                key={stat.label}
                uiId={`location-stat-${index + 1}`}
                value={stat.value}
                unit={stat.unit}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="center" data-melius-ui-id="center-section" className="bg-[#f7f7f4] text-black dark:bg-[#0b0c0d] dark:text-white">
        <div className="relative h-[82svh] min-h-[580px] overflow-hidden glass-line-overlay">
          <ImagePanel data-melius-ui-id="center-lobby-panel" uiId="center-lobby-image" src={images.lobby} alt={t.center.title} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.18)_100%)]" />
          <div className="absolute bottom-8 left-5 right-5 text-white md:left-10 md:right-10">
            <Eyebrow data-melius-ui-id="center-eyebrow" className="text-white/[0.76]">
              {t.center.eyebrow}
            </Eyebrow>
            <h2 data-melius-ui-id="center-title" className="mt-4 max-w-[850px] text-[48px] font-normal uppercase leading-[0.95] tracking-[0] md:text-[88px]">
              {t.center.title}
            </h2>
          </div>
        </div>
        <div className="grid gap-10 px-5 py-14 md:grid-cols-[0.48fr_0.52fr] md:px-10 md:py-20">
          <p data-melius-ui-id="center-lead" className="max-w-[600px] text-[25px] leading-[1.13] tracking-[0] md:text-[36px]">
            {t.center.lead}
          </p>
          <div className="grid gap-9">
            <p data-melius-ui-id="center-body" className="max-w-[680px] text-[17px] leading-[1.5] text-black/[0.62] dark:text-white/[0.64] md:text-[20px]">
              {t.center.body}
            </p>
            <div data-melius-ui-id="center-gallery" className="grid grid-cols-2 gap-1 md:grid-cols-4">
              {[images.lounge, images.meeting, images.facade, images.skyline].map((image, index) => (
                <div key={image} className="grid gap-3">
                  <div className="aspect-[4/5]">
                    <ImagePanel
                      data-melius-ui-id={`center-gallery-panel-${index + 1}`}
                      uiId={`center-gallery-image-${index + 1}`}
                      src={image}
                      alt={t.center.images[index]}
                    />
                  </div>
                  <p data-melius-ui-id={`center-gallery-label-${index + 1}`} className="text-[11px] font-medium uppercase leading-none text-black/[0.50] dark:text-white/[0.56]">
                    {t.center.images[index]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-melius-ui-id="status-section" className="grid bg-white text-black dark:bg-[#111315] dark:text-white lg:grid-cols-[0.46fr_0.54fr]">
        <div className="px-5 py-16 md:px-10 md:py-24">
          <Eyebrow data-melius-ui-id="status-eyebrow">{t.status.eyebrow}</Eyebrow>
          <h2 data-melius-ui-id="status-title" className="mt-5 max-w-[620px] text-[48px] font-normal uppercase leading-[0.95] tracking-[0] md:text-[86px]">
            {t.status.title}
          </h2>
          <p data-melius-ui-id="status-lead" className="mt-8 max-w-[520px] text-[23px] leading-[1.14] tracking-[0] md:text-[31px]">
            {t.status.lead}
          </p>
          <p data-melius-ui-id="status-body" className="mt-8 max-w-[520px] text-[16px] leading-[1.5] text-black/[0.60] dark:text-white/[0.64] md:text-[18px]">
            {t.status.body}
          </p>
        </div>
        <div className="min-h-[640px]">
          <ImagePanel data-melius-ui-id="status-image-panel" uiId="status-lobby-image" src={images.lounge} alt={t.status.title} />
        </div>
      </section>

      <section id="offices" data-melius-ui-id="offices-section" className="bg-[#f7f7f4] px-5 py-16 text-black dark:bg-[#0b0c0d] dark:text-white md:px-10 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <Eyebrow data-melius-ui-id="offices-eyebrow">{t.choose}</Eyebrow>
            <h2 data-melius-ui-id="offices-title" className="mt-5 text-[50px] font-normal uppercase leading-[0.95] tracking-[0] md:text-[92px]">
              {t.offices.title}
            </h2>
            <div data-melius-ui-id="offices-actions" className="mt-8 flex flex-wrap gap-2">
              <ArrowTextLink data-melius-ui-id="offices-params-link" href="#request">
                {t.offices.byParams}
              </ArrowTextLink>
              <ArrowTextLink data-melius-ui-id="offices-masterplan-link" href="#request">
                {t.offices.masterplan}
              </ArrowTextLink>
            </div>
          </div>
          <div data-melius-ui-id="office-list" className="border-b border-black/[0.10] dark:border-white/[0.16]">
            {t.offices.cards.map((office, index) => (
              <OfficeCard
                key={office.title}
                uiId={`office-card-${index + 1}`}
                title={office.title}
                meta={office.meta}
                price={office.price}
              />
            ))}
          </div>
        </div>
      </section>

      <footer id="request" data-melius-ui-id="footer-section" className="bg-black px-5 py-12 text-white md:px-10 md:py-16">
        <div className="grid gap-14 lg:grid-cols-[0.58fr_0.42fr]">
          <div>
            <p data-melius-ui-id="footer-wordmark" className="text-[22vw] font-normal uppercase leading-[0.78] tracking-[0] md:text-[18vw]">
              Luma
            </p>
            <div className="mt-10 grid max-w-[840px] gap-7 md:grid-cols-[0.35fr_0.65fr]">
              <p data-melius-ui-id="footer-copyright" className="text-[13px] font-medium uppercase leading-[1.4] text-white/[0.54]">
                {t.footer.copyright}
                <br />
                {t.footer.credit}
              </p>
              <p data-melius-ui-id="footer-legal" className="text-[12px] font-medium uppercase leading-[1.45] text-white/[0.42]">
                {t.footer.legal}
              </p>
            </div>
          </div>
          <div data-melius-ui-id="request-panel" data-melius-ui-role="form" className="grid content-start gap-8">
            <h2 data-melius-ui-id="request-title" className="text-[48px] font-normal uppercase leading-[0.95] tracking-[0] md:text-[70px]">
              {t.request.title}
            </h2>
            <div className="grid gap-6">
              <FormField data-melius-ui-id="request-name-field" uiId="request-name" label={t.request.name} placeholder={t.request.name} />
              <FormField data-melius-ui-id="request-phone-field" uiId="request-phone" label={t.request.phone} placeholder="+1 000 000 0000" />
            </div>
            <p data-melius-ui-id="request-note" className="max-w-[440px] text-[12px] font-medium uppercase leading-[1.45] text-white/[0.44]">
              {t.request.note}
            </p>
            <button
              data-melius-ui-id="request-submit-button"
              className="inline-flex h-11 w-fit items-center rounded-[5px] bg-white px-5 text-[12px] font-medium uppercase leading-none text-black transition hover:bg-[#dedede]"
              type="button"
            >
              {t.request.submit}
            </button>
            <nav data-melius-ui-id="footer-links" className="mt-8 grid grid-cols-2 gap-x-8">
              <FooterLink data-melius-ui-id="footer-link-project" href="#project">{t.nav.project}</FooterLink>
              <FooterLink data-melius-ui-id="footer-link-location" href="#location">{t.nav.location}</FooterLink>
              <FooterLink data-melius-ui-id="footer-link-center" href="#center">{t.nav.center}</FooterLink>
              <FooterLink data-melius-ui-id="footer-link-offices" href="#offices">{t.nav.offices}</FooterLink>
            </nav>
          </div>
        </div>
      </footer>
    </PageShell>
  );
}

export default App;
