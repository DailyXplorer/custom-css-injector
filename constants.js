(function () {
  'use strict';

  window.CSSInjectorConstants = {
    DEBOUNCE: {
      NAVIGATION_DELAY: 100
    },

    STORAGE: {
      CACHE_EXPIRY_MS: 120000,
      TIMEOUT_MS: 5000
    },

    SAVE: {
      LIVE_APPLY_DELAY_MS: 125,
      LARGE_CSS_APPLY_DELAY_MS: 200,
      PERSIST_DELAY_MS: 350,
      MIN_IMPORT_FILE_BYTES: 1048576
    },

    STYLE: {
      // Use JS string length for both preview and integrity checks. Encoding
      // the entire sheet just to select a timer would add work on every edit.
      SMALL_CSS_MAX_LENGTH: 64 * 1024,
      DATA_ATTRIBUTE: 'data-css-injector'
    }
  };
})();
