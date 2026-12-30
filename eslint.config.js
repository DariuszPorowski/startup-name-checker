import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  { ignores: ['dist/', 'playwright-report/', 'test-results/'] },
  js.configs.recommended,
  { files: ['site/**'], languageOptions: { globals: globals.browser } },
  { files: ['tests/**', '*.config.*'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  {
    files: ['site/**/*.jsx'],
    ...reactHooks.configs.flat.recommended,
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  },
];
