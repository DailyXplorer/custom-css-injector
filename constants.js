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

    UI: {
      EDITOR_HEIGHT: '240px',
      LINE_NUMBERS_WIDTH: '28px',
      ICON_SIZE_SMALL: '18px',
      ICON_SIZE_NORMAL: '20px'
    },

    SAVE: {
      LIVE_APPLY_DELAY_MS: 125,
      LARGE_CSS_APPLY_DELAY_MS: 200,
      PERSIST_DELAY_MS: 350,
      MIN_IMPORT_FILE_BYTES: 1048576
    },

    COLORS: {
      PRIMARY: '#5383ec',
      PRIMARY_HOVER: '#4a72d3',
      SUCCESS: '#27ae60',
      ERROR: '#e74c3c'
    },

    STYLE: {
      // Use JS string length for both preview and integrity checks. Encoding
      // the entire sheet just to select a timer would add work on every edit.
      SMALL_CSS_MAX_LENGTH: 64 * 1024,
      DATA_ATTRIBUTE: 'data-css-injector'
    }
  };
})();
