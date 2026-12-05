import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import importX from 'eslint-plugin-import-x';

const RESTRICTED_GLOBALS = [
  { name: 'event', message: 'Use an explicitly typed event parameter.' },
  { name: 'eval', message: 'Dynamic application-code execution is forbidden.' },
  { name: 'Function', message: 'Dynamic application-code compilation is forbidden.' },
  { name: 'atob', message: 'Encoded application runtime payloads are forbidden.' },
  { name: 'btoa', message: 'Encoded application runtime payloads are forbidden.' },
];
const LEGACY_IMPORTS = { group: ['**/legacy/**'], message: 'Legacy runtime modules are not allowed.' };

export default [
  {
    ignores: [
      '.agents/**',
      '.hermes/**',
      'dist/**',
      'node_modules/**',
      'test-results/**',
      'public/**',
      'tests/**',
      'etude.html',
      'scripts/sw-kill-switch.js',
      'i18n/framework/runtime.spec.cjs',
    ],
  },
  {
    ...js.configs.recommended,
    languageOptions: {
      ...js.configs.recommended.languageOptions,
      globals: globals.node,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-dupe-keys': 'error',
      'no-restricted-properties': ['error',
        { object: 'window', property: 'anLayoutVars', message: 'Use the local typed layout function, not an app global.' },
      ],
    },
  },
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      'import-x': importX,
    },
    rules: {
      'no-unused-vars': 'off',
      'no-empty': 'off',
      'no-useless-assignment': 'off',
      'no-func-assign': 'off',
      '@typescript-eslint/no-explicit-any': 'error',
      'no-dupe-keys': 'error',
      'no-restricted-globals': [
        'error',
        ...RESTRICTED_GLOBALS,
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "NewExpression[callee.name='Function']",
          message: 'Dynamic application-code compilation is forbidden.',
        },
        {
          selector: "CallExpression[callee.name='eval']",
          message: 'Dynamic application-code execution is forbidden.',
        },
      ],
      'no-restricted-properties': [
        'error',
        {
          object: 'window',
          property: 'anLayoutVars',
          message: 'Use the local typed layout function, not an app global.',
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
          ],
        },
      ],
      'import-x/no-cycle': ['error', { maxDepth: Infinity }],
    },
  },
  {
    files: ['src/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      'import-x': importX,
    },
    rules: {
      'no-unused-vars': 'off',
      'no-empty': 'off',
      'no-useless-assignment': 'off',
      'no-func-assign': 'off',
      'no-dupe-keys': 'error',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
            { group: ['../domain/views', '../domain/views.*', '../domain/views-runtime', '../domain/views-runtime.*'], message: 'Locale modules cannot depend on views.' },
          ],
        },
      ],
      'import-x/no-cycle': ['error', { maxDepth: Infinity }],
    },
  },
  {
    files: ['src/domain/theory.ts', 'src/domain/router.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
            { group: ['./audio', './audio.*', './storage', './storage.*', './notation', './notation.*', './views', './views.*', './views-runtime', './views-runtime.*'], message: 'Pure domain modules must not depend on browser or view domains.' },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        ...RESTRICTED_GLOBALS,
        { name: 'window', message: 'Pure domain code must be browser-independent.' },
        { name: 'document', message: 'Pure domain code must be browser-independent.' },
        { name: 'localStorage', message: 'Pure domain code must be browser-independent.' },
      ],
    },
  },
  {
    files: ['src/domain/storage.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        ...RESTRICTED_GLOBALS,
        { name: 'window', message: 'Storage receives an explicit storage adapter.' },
        { name: 'document', message: 'Storage receives an explicit storage adapter.' },
      ],
    },
  },
  {
    files: ['src/domain/audio.ts', 'src/domain/notation.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
            { group: ['./views', './views.*', './views-runtime', './views-runtime.*'], message: 'Infrastructure domains must not depend on the view runtime.' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/core/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
            { group: ['**/infra/**', '**/features/**', '**/app/**', '**/domain/audio*', '**/domain/notation*', '**/domain/dom*', '**/domain/storage*', '**/domain/views-runtime*'], message: 'Core modules must stay pure and independent of browser, infra, feature, storage, and view-runtime layers.' },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        ...RESTRICTED_GLOBALS,
        { name: 'window', message: 'Core modules must be browser-independent.' },
        { name: 'document', message: 'Core modules must be browser-independent.' },
        { name: 'localStorage', message: 'Core modules must receive storage adapters explicitly.' },
      ],
    },
  },
  {
    files: ['src/infra/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
            { group: ['**/features/**', '**/app/**', '**/domain/views-runtime*'], message: 'Infrastructure adapters must not depend on features, shell modules, or views-runtime.' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
            { group: ['**/domain/views-runtime*', '**/app/**'], message: 'Feature modules must communicate with the shell through AppHost, not import views-runtime or src/app/.' },
            { group: ['../[a-z]*', '../[a-z]*/**', '**/features/**'], message: 'Cross-feature imports are forbidden; communicate through AppHost or shared contracts.' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/app/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            LEGACY_IMPORTS,
            { group: ['**/domain/views-runtime*'], message: 'Shell helper modules in src/app/ must not import views-runtime directly.' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.js', 'scripts/**/*.mjs', 'vite.config.mjs'],
    rules: {
      'no-restricted-imports': ['error', {
        paths: [{ name: '../legacy/app.js', message: 'Import a typed domain module instead of the removed legacy runtime.' }],
        patterns: [{ group: ['**/legacy/**'], message: 'Legacy runtime modules are not allowed in application code.' }],
      }],
    },
  },
];
