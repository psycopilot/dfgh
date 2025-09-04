// eslint.config.cjs  (CommonJS)
const js = require('@eslint/js');
const react = require('eslint-plugin-react');
const reactNative = require('eslint-plugin-react-native');
const globals = require('globals');

module.exports = [
  { ignores: ['node_modules/', 'android/', 'ios/', '.expo/', 'dist/', 'build/'] },

  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node, __DEV__: 'readonly' },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react, 'react-native': reactNative },
    settings: { react: { version: 'detect' } },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      // ⬇️ Esto te marcará la línea exacta del texto crudo
      'react-native/no-raw-text': 'error',
    },
  },
];
