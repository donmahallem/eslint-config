/**
 * Package @donmahallem/eslint-config
 * Source https://github.com/donmahallem/eslint-config
 */

import { expect } from 'chai';
import { ESLint } from 'eslint';
import 'mocha';
import defaultConfig from './index.js';

describe('index', function () {
    it('should export a non-empty flat config array', function () {
        expect(defaultConfig).to.be.an('array').and.not.to.be.empty;
    });

    it('should lint valid TypeScript code without errors', async function () {
        const eslint = new ESLint({
            overrideConfigFile: true,
            overrideConfig: defaultConfig,
        });
        const results = await eslint.lintText(
            [
                '/**',
                ' * Package @donmahallem/eslint-config',
                ' * Source https://github.com/donmahallem/eslint-config',
                ' */',
                'export const value: number = 42;',
                '',
            ].join('\n'),
            { filePath: 'src/example.ts' }
        );
        expect(results).to.have.lengthOf(1);
        expect(results[0].errorCount).to.equal(0);
    });

    it('should report header and lint errors for invalid code', async function () {
        const eslint = new ESLint({
            overrideConfigFile: true,
            overrideConfig: defaultConfig,
        });
        const results = await eslint.lintText('const unused = 1;\n', { filePath: 'src/invalid.ts' });
        expect(results).to.have.lengthOf(1);
        expect(results[0].errorCount).to.be.greaterThan(0);
    });
});
