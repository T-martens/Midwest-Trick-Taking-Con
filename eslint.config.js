const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const react = require('eslint-plugin-react');
const globals = require('globals');

module.exports = [
  { ignores: ['dist/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  react.configs.flat.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.jest } },
    settings: { react: { version: '19.3' } },
  },
];
