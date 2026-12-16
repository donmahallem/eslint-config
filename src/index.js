/**
 * Package @donmahallem/eslint-config
 * Source https://github.com/donmahallem/eslint-config
 *
 * @ts-check
 */

import { readFileSync } from 'node:fs';
import { join as pathJoin } from 'node:path';
import process from 'node:process';
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import pluginChaiFriendly from 'eslint-plugin-chai-friendly';
import headers from 'eslint-plugin-headers';
import mochaPlugin from 'eslint-plugin-mocha';
import tseslint from 'typescript-eslint';

const packageInfo = JSON.parse(readFileSync(pathJoin(process.cwd(), 'package.json'), 'utf8'));

export default defineConfig(
    eslint.configs.recommended,
    tseslint.configs.recommended,
    mochaPlugin.configs.recommended,
    pluginChaiFriendly.configs.recommendedFlat,
    {
        files: ['**/*.spec.ts'],
        rules: {
            '@typescript-eslint/no-unused-expressions': 'off',
        },
    },
    {
        plugins: {
            headers,
        },
        rules: {
            'headers/header-format': [
                'error',
                {
                    source: 'string',
                    content: `Package ${packageInfo.name}\nSource ${packageInfo.homepage}`,
                },
            ],
        },
    }
);
