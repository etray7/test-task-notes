import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const ALL_LAYERS = {
  app: '@app/*',
  features: '@features/*',
  lib: '@lib/*',
  pages: '@pages/*',
  services: '@services/*',
  templates: '@templates/*',
  uiKit: '@ui-kit/*',
};

const FEATURE_INTERNALS = '@features/*/*';

const LIB_FACADE_GUARD = {
  group: ['@lib/*/*'],
  message:
    'Import a lib capability through its facade (@lib/geometry), never through its internals (@lib/geometry/rect).',
};

const forbid = (layer, ...groups) => ({
  files: [`src/${layer}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: groups,
            message: `src/${layer} must not depend on this layer: dependencies flow app -> pages -> templates -> features -> {ui-kit, services, lib}.`,
          },
          LIB_FACADE_GUARD,
        ],
      },
    ],
  },
});

export default tseslint.config(
  { ignores: ['dist', 'coverage', 'node_modules'] },

  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,

  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,

      eqeqeq: ['error', 'always'],
      'no-console': 'error',
      'no-param-reassign': 'error',
      'object-shorthand': 'error',
      'prefer-const': 'error',

      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
    },
  },

  {
    files: ['src/lib/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                ALL_LAYERS.app,
                ALL_LAYERS.features,
                ALL_LAYERS.pages,
                ALL_LAYERS.services,
                ALL_LAYERS.templates,
                ALL_LAYERS.uiKit,
              ],
              message:
                'src/lib must not depend on this layer: dependencies flow app -> pages -> templates -> features -> {ui-kit, services, lib}.',
            },
            {
              group: ['../*/*'],
              message:
                'Reach a sibling lib capability through its facade (../types), never through its internals (../types/brand).',
            },
          ],
        },
      ],
    },
  },
  forbid('services', ALL_LAYERS.app, ALL_LAYERS.features, ALL_LAYERS.pages, ALL_LAYERS.templates, ALL_LAYERS.uiKit),
  forbid('ui-kit', ALL_LAYERS.app, ALL_LAYERS.features, ALL_LAYERS.pages, ALL_LAYERS.services, ALL_LAYERS.templates),
  forbid('templates', ALL_LAYERS.app, ALL_LAYERS.features, ALL_LAYERS.pages, ALL_LAYERS.services),
  forbid('features', ALL_LAYERS.app, ALL_LAYERS.pages, ALL_LAYERS.templates),
  forbid('pages', ALL_LAYERS.app, ALL_LAYERS.services, FEATURE_INTERNALS),

  {
    files: ['src/features/*/model/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                ALL_LAYERS.app,
                ALL_LAYERS.features,
                ALL_LAYERS.pages,
                ALL_LAYERS.services,
                ALL_LAYERS.templates,
                ALL_LAYERS.uiKit,
                'react',
                'react-dom',
                '@tanstack/*',
              ],
              message:
                'The domain model must stay pure: no React, no data fetching, no I/O. Only @lib and relative model imports are allowed.',
            },
            LIB_FACADE_GUARD,
          ],
        },
      ],
    },
  },

  {
    files: ['src/app/**/*.{ts,tsx}', 'src/main.tsx'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [LIB_FACADE_GUARD] }],
    },
  },

  {
    files: ['**/*.tsx'],
    rules: {
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },

  {
    files: ['vite.config.ts', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
    ...tseslint.configs.disableTypeChecked,
  },
);
