import React from 'react';
import { test, expect } from '@playwright/experimental-ct-react';

import { AspectBox } from './AspectBox';
import * as Types from './AspectBox.type';

test.describe('<AspectBox>', { tag: '@component' }, () => {
    test.use({ viewport: { width: 500, height: 500 } });

    test('Default', async ({ mount }) => {
        const component = await mount(
            <AspectBox>
                <div>Test</div>
            </AspectBox>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<div>` element',
        ).toEqual('div');
        await expect(component, 'has base class').toHaveClass(/\bds_aspect-box\b/);

        const child = await component.locator('.ds_aspect-box__inner');

        await expect(child, 'child exists').toBeAttached();
        await expect(child, 'child has base class').toHaveClass(/\bds_aspect-box__inner\b/);
        await expect(child).toHaveText('Test');
    });

    test('Custom tag', async ({ mount }) => {
        const component = await mount(
            <AspectBox tag="aside">
                <div>Test</div>
            </AspectBox>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<aside>` element',
        ).toEqual('aside');
        await expect(component, 'has base class').toHaveClass(/\bds_aspect-box\b/);
    });

    test('Defined ratio', async ({ mount }) => {
        const component = await mount(
            <AspectBox id="test" ratio={Types.AspectRatio.Square}>
                <div>Test</div>
            </AspectBox>,
        );

        await expect(component).toBeAttached();
        await expect(component, 'has base class').toHaveClass(/\bds_aspect-box\b/);
        await expect(component, 'has ratio class').toHaveClass(/\bds_aspect-box--square\b/);
    });
});
