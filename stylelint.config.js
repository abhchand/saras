import { rationalOrder } from './stylelint/rational-order.js';

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-order'],
  rules: {
    'order/properties-order': [
      rationalOrder,
      { unspecified: 'bottomAlphabetical' },
    ],
    // Colors belong in src/styles/variables.css.
    'color-no-hex': true,
    'color-named': 'never',
    'import-notation': 'string',
    // CSS Modules class names are read from JS, so use camelCase.
    'selector-class-pattern': '^[a-z][a-zA-Z0-9]*$',
  },
  overrides: [
    {
      files: ['src/styles/variables.css'],
      rules: { 'color-no-hex': null },
    },
  ],
};
