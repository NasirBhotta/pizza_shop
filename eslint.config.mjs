import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import boundaries from 'eslint-plugin-boundaries';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'next-env.d.ts',
      'node_modules/**',
      'research/**',
      'tools/**',
      '.brud/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    plugins: { boundaries },
    settings: {
      'boundaries/include': ['src/**/*', 'brands/**/*'],
      'boundaries/elements': [
        { type: 'contracts', pattern: 'src/contracts/**/*' },
        { type: 'design-system', pattern: 'src/design-system/**/*' },
        { type: 'engine', pattern: 'src/engine/**/*' },
        { type: 'assets', pattern: 'src/assets/**/*' },
        { type: 'content', pattern: 'src/content/**/*' },
        { type: 'integrations', pattern: 'src/integrations/**/*' },
        { type: 'sections', pattern: 'src/sections/**/*' },
        { type: 'app', pattern: 'src/app/**/*' },
        { type: 'brand-registry', pattern: 'brands/registry.ts', mode: 'file' },
        { type: 'brand-extension', pattern: 'brands/*/extensions/**/*' },
        { type: 'brand-config', pattern: 'brands/*/**/*' },
      ],
    },
    rules: {
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'contracts', allow: ['contracts'] },
            { from: 'design-system', allow: ['contracts', 'design-system'] },
            { from: 'engine', allow: ['contracts', 'engine'] },
            { from: 'assets', allow: ['contracts', 'assets'] },
            { from: 'content', allow: ['contracts', 'content'] },
            { from: 'integrations', allow: ['contracts', 'integrations'] },
            {
              from: 'sections',
              allow: [
                'contracts',
                'design-system',
                'engine',
                'assets',
                'content',
                'integrations',
                'sections',
              ],
            },
            { from: 'brand-config', allow: ['contracts', 'brand-config', 'brand-extension'] },
            {
              from: 'brand-extension',
              allow: ['contracts', 'design-system', 'engine', 'assets', 'brand-extension'],
            },
            { from: 'brand-registry', allow: ['contracts', 'brand-config', 'brand-extension'] },
            {
              from: 'app',
              allow: [
                'contracts',
                'design-system',
                'engine',
                'assets',
                'content',
                'integrations',
                'sections',
                'brand-registry',
                'app',
              ],
            },
          ],
        },
      ],
      '@next/next/no-img-element': 'off',
    },
  },
];

export default eslintConfig;
