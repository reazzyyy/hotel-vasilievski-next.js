import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import importPlugin from 'eslint-plugin-import';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'dist/**',
    'next-env.d.ts',
  ]),
  {
    plugins: {
      import: importPlugin,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      'no-console': ['warn'],
      eqeqeq: ['error', 'always'],
      semi: ['error', 'always'],
      quotes: ['error', 'single'],
      'no-constant-binary-expression': 'off',
      // FSD: запрет импортов из вышестоящих слоев
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            // shared не может импортировать из других слоев
            {
              target: './src/shared/**/*',
              from: './src/entities/**/*',
              message: 'shared не может импортировать из entities',
            },
            {
              target: './src/shared/**/*',
              from: './src/features/**/*',
              message: 'shared не может импортировать из features',
            },
            {
              target: './src/shared/**/*',
              from: './src/widgets/**/*',
              message: 'shared не может импортировать из widgets',
            },
            {
              target: './src/shared/**/*',
              from: './src/pages/**/*',
              message: 'shared не может импортировать из pages',
            },
            {
              target: './src/shared/**/*',
              from: './src/app/**/*',
              message: 'shared не может импортировать из app',
            },
            // entities не может импортировать из вышестоящих слоев
            {
              target: './src/entities/**/*',
              from: './src/features/**/*',
              message: 'entities не может импортировать из features',
            },
            {
              target: './src/entities/**/*',
              from: './src/widgets/**/*',
              message: 'entities не может импортировать из widgets',
            },
            {
              target: './src/entities/**/*',
              from: './src/pages/**/*',
              message: 'entities не может импортировать из pages',
            },
            {
              target: './src/entities/**/*',
              from: './src/app/**/*',
              message: 'entities не может импортировать из app',
            },
            // features не может импортировать из вышестоящих слоев
            {
              target: './src/features/**/*',
              from: './src/widgets/**/*',
              message: 'features не может импортировать из widgets',
            },
            {
              target: './src/features/**/*',
              from: './src/pages/**/*',
              message: 'features не может импортировать из pages',
            },
            {
              target: './src/features/**/*',
              from: './src/app/**/*',
              message: 'features не может импортировать из app',
            },
            // widgets не может импортировать из вышестоящих слоев
            {
              target: './src/widgets/**/*',
              from: './src/pages/**/*',
              message: 'widgets не может импортировать из pages',
            },
            {
              target: './src/widgets/**/*',
              from: './src/app/**/*',
              message: 'widgets не может импортировать из app',
            },
            // pages не может импортировать из app
            {
              target: './src/pages/**/*',
              from: './src/app/**/*',
              message: 'pages не может импортировать из app',
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
