import React from 'react';
import { test, expect } from '@playwright/experimental-ct-react';

import { Button } from './Button';
import * as Types from './Button.type';

test.describe('<Button>', { tag: '@component' }, () => {
    test.use({ viewport: { width: 500, height: 500 } });

    test('Default', async ({ mount }) => {
        const component = await mount(
            <Button>
                Test
            </Button>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<button>` element',
        ).toEqual('button');
        await expect(component, 'has base class').toHaveClass(/\bds_button\b/);
        await expect(component, 'has type').toHaveAttribute('type', 'button');
        await expect(component).toHaveText('Test');
    });

    test('Submit Button', async ({ mount }) => {
        const component = await mount(
            <Button type={Types.Type.Submit}>
                Test
            </Button>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<button>` element',
        ).toEqual('button');
        await expect(component, 'has base class').toHaveClass(/\bds_button\b/);
        await expect(component, 'has type').toHaveAttribute('type', 'submit');
    });

    test('Link Button', async ({ mount }) => {
        const component = await mount(
            <Button href="/#">
                Test
            </Button>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<a>` element',
        ).toEqual('a');
        await expect(component, 'has base class').toHaveClass(/\bds_button\b/);
        await expect(component, 'has href').toHaveAttribute('href', '/#');
        await expect(component).toHaveText('Test');
    });

    test('Small Button', async ({ mount }) => {
        const component = await mount(
            <Button size={Types.Size.Small}>
                Test
            </Button>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<button>` element',
        ).toEqual('button');
        await expect(component, 'has base class').toHaveClass(/\bds_button\b/);
        await expect(component, 'has size class').toHaveClass(/\bds_button--small\b/);
    });

    test('Secondary Button', async ({ mount }) => {
        const component = await mount(
            <Button style={Types.Style.Secondary}>
                Test
            </Button>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<button>` element',
        ).toEqual('button');
        await expect(component, 'has base class').toHaveClass(/\bds_button\b/);
        await expect(component, 'has size class').toHaveClass(/\bds_button--secondary\b/);
    });

    test('Cancel Button', async ({ mount }) => {
        const component = await mount(
            <Button style={Types.Style.Cancel}>
                Test
            </Button>,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<button>` element',
        ).toEqual('button');
        await expect(component, 'has base class').toHaveClass(/\bds_button\b/);
        await expect(component, 'has size class').toHaveClass(/\bds_button--cancel\b/);
    });
});
