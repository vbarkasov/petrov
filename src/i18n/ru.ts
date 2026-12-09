import type { UI } from './ui';

export const ru: UI = {
  meta: {
    title: 'Константин Петров — Senior Front-end Developer',
    description:
      'Портфолио и резюме Константина Петрова: senior frontend-разработчик с 16-летним опытом. Vue 3, Nuxt, React, Next.js, TypeScript, архитектура SPA и SSR. Удалённо, UTC+3.',
  },
  nav: {
    label: 'Навигация',
    services: 'Услуги',
    portfolio: 'Портфолио',
    resumes: 'Резюме',
    contacts: 'Контакты',
  },
  hero: {
    greeting: 'Привет, я',
    available: 'Открыт к предложениям · удалённо, UTC+3 (МСК)',
    ctaResumes: 'Смотреть резюме',
    ctaContact: 'Связаться',
  },
  sections: {
    about: 'Обо мне',
    services: 'Услуги',
    resumes: 'Резюме',
    portfolio: 'Портфолио',
    achievements: 'Ключевые достижения',
    whyMe: 'Почему я — усиление для команды',
    experience: 'Опыт работы',
    education: 'Образование',
    contacts: 'Контакты',
    competencies: 'Ключевые компетенции',
    stack: 'Технический стек',
  },
  labels: {
    keyTech: 'Ключевые технологии',
    stack: 'Стек',
    allResumes: 'Все резюме',
    backToPortfolio: 'В портфолио',
    print: 'Печать / PDF',
    otherResumes: 'Другие резюме',
    location: 'Локация',
    present: 'настоящее время',
    email: 'Email',
    phone: 'Телефон',
    telegram: 'Telegram',
    github: 'GitHub',
    highlights: 'Ключевые результаты',
    openResume: 'Открыть резюме',
    openPortfolio: 'открыть в портфолио',
    showAllTags: 'Показать все теги',
    tags: 'Теги',
    close: 'Закрыть',
    previous: 'Предыдущее изображение',
    next: 'Следующее изображение',
    skipToContent: 'Перейти к содержимому',
  },
  theme: {
    toggle: 'Переключить тему',
    dark: 'Тёмная',
    light: 'Светлая',
  },
  language: {
    label: 'Язык',
    switchTo: 'Switch to English',
  },
  footer: {
    copyright: '© {year} Константин Петров',
    builtWith: 'Собрано на Astro',
    sourceCode: 'Исходный код',
  },
  variantDescriptions: {
    'senior-frontend':
      'архитектура SPA и SSR, легаси-миграции, производительность, менторство и CI/CD.',
    'middle-frontend':
      'сильная реализация интерфейсов на Vue и React, TypeScript, тесты и командная работа.',
    'middle-fullstack':
      'frontend-ядро плюс интеграция с API — REST, WebSocket, базовые PHP и Python.',
  },
  focusLabels: {
    architecture: 'Архитектура',
    'legacy-migration': 'Легаси-миграции',
    performance: 'Производительность',
    quality: 'Качество',
    mentoring: 'Менторство',
    'ci-cd': 'CI/CD',
    implementation: 'Реализация',
    components: 'Компоненты',
    testing: 'Тестирование',
    teamwork: 'Командная работа',
    'frontend-core': 'Frontend-ядро',
    'api-integration': 'Интеграция API',
    'adjacent-backend': 'Backend (базово)',
    'tech-lead': 'Техлид',
  },
  contactIntro:
    'Открыт к предложениям и интересным проектам. Формат работы — удалённо, UTC+3 (московское время).',
  resumeNote:
    'Три варианта резюме с разным акцентом: архитектура и лидерство, сильная реализация интерфейсов или frontend-heavy full-stack. Все основаны на одном опыте — выбирайте подходящий под вакансию.',
  services: {
    metaTitle: 'Разработка сайтов, магазинов, CRM и ERP',
    metaDescription:
      'Разработка сайтов-визиток, интернет-магазинов, CRM и ERP под ключ: структура, дизайн, разработка, интеграции и запуск. Цены от 20 000 ₽.',
    eyebrow: 'Услуги',
    title: 'Сайты, магазины и системы учёта — от идеи до запуска',
    lead: 'Полный цикл: структура, оформление, разработка, интеграции и запуск. 16 лет в разработке, проекты — в портфолио.',
    ctaPrimary: 'Обсудить проект',
    ctaSecondary: 'Смотреть портфолио',
    includes: 'Что входит',
    details: 'Подробнее',
    cases: 'Похожие проекты',
    viewPortfolio: 'Смотреть в портфолио',
    priceLabel: 'Стоимость',
    timelineLabel: 'Срок',
    teaserLead:
      'Три направления с понятными ценами и сроками: от сайта-визитки до CRM и ERP.',
    teaserCta: 'Все услуги и цены',
    processTitle: 'Как я работаю',
    processLead:
      'Пять понятных этапов — вы всегда знаете, что происходит и что дальше.',
    faqTitle: 'Частые вопросы',
    faqLead: 'Не нашли ответ — напишите, отвечу лично.',
    ctaTitle: 'Расскажите о задаче',
    ctaLead:
      'Короткий бриф — и вы получите оценку по срокам и стоимости. Без обязательств.',
    ctaButton: 'Написать',
    backHome: 'На главную',
  },
  notFound: {
    title: 'Страница не найдена',
    text: 'Возможно, ссылка устарела или содержит опечатку.',
    home: 'На главную',
  },
};
