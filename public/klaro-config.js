// Klaro Consent Manager - Configuration
// Cookie consent compliance

var klaroConfig = {
  version: 1,
  elementID: 'klaro',

  // Storage
  storageMethod: 'cookie',
  cookieName: 'vibe_seo_klaro',
  cookieExpiresAfterDays: 365,

  // Behavior
  htmlTexts: true,
  default: false,
  mustConsent: false,
  acceptAll: true,
  hideDeclineAll: false,
  hideLearnMore: false,
  groupByPurpose: false,

  // Show title in notice
  showNoticeTitle: true,

  // Language
  lang: 'en',

  // Translations
  translations: {
    zz: {
      privacyPolicyUrl: '/privacy',
    },
    en: {
      privacyPolicyUrl: '/privacy',
      consentModal: {
        title: 'Manage Cookie Preferences',
        description: 'Choose which cookies you allow. You can change your preferences at any time.',
      },
      consentNotice: {
        title: 'Manage Consent',
        description: 'To provide the best experiences, we use technologies like cookies to store and/or access device information. Consenting to these technologies allows us to process data such as browsing behavior on this site.',
        learnMore: 'View preferences',
      },
      purposes: {
        analytics: {
          title: 'Analytics',
          description: 'Measure visits and behavior to improve the site',
        },
      },
      ok: 'Accept',
      decline: 'Decline',
      save: 'Save preferences',
      acceptAll: 'Accept all',
      declineAll: 'Decline all',
      close: 'Close',
      poweredBy: '',
    },
  },

  // Services
  services: [
    {
      name: 'google-analytics',
      title: 'Google Analytics',
      purposes: ['analytics'],
      cookies: [
        '_ga',
        '_gid',
        '_gat',
      ],
      required: false,
      optOut: false,
      onlyOnce: true,
    },
  ],
};
