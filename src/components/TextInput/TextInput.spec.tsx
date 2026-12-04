import React from 'react';
import { test, expect } from '@playwright/experimental-ct-react';

import { TextInput } from './TextInput';
import * as Types from './TextInput.type';

test.describe('<TextInput>', { tag: '@component' }, () => {
    test.use({ viewport: { width: 500, height: 500 } });

    test('Default Input', async ({ mount }) => {
        const component = await mount(
            <TextInput
                id="test"
                name="test"
                type="text"
            />,
        );

        await expect(component).toBeAttached();
        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<input>` element',
        ).toEqual('input');
        await expect(component, 'is editable').toBeEditable();
        await expect(component, 'has expected value').toHaveValue('');
        await expect(component, 'has base class').toHaveClass(/\bds_input\b/);
        await expect(component, 'is expected type').toHaveAttribute('type', 'text');
        await expect(component, 'has expected id').toHaveAttribute('id', 'test');
    });

    test('Email Input', async ({ mount }) => {
        const component = await mount(
            <TextInput
                id="test"
                name="test"
                type="email"
            />,
        );

        await expect(component, 'is expected type').toHaveAttribute('type', 'email');
    });

    test('Invalid Type', async ({ mount }) => {
        const component = await mount(
            <TextInput
                id="test"
                name="test"
                type="invalid"
            />,
        );

        await expect(component, 'is expected type').toHaveAttribute('type', 'text');
    });

    test('Has Initial Value', async ({ mount }) => {
        const component = await mount(
            <TextInput
                type="text"
                id="test"
                name="test"
                value="test"
            />,
        );

        await expect(component, 'has expected value').toHaveValue('test');
    });

    test('Disabled', async ({ mount }) => {
        const component = await mount(
            <TextInput
                type="text"
                id="test"
                name="test"
                attributes={{
                    disabled: true,
                }}
            />,
        );

        await expect(component, 'is not editable').toBeDisabled();
    });

    test('Has Additional Class', async ({ mount }) => {
        const className = 'text-class';

        const component = await mount(
            <TextInput
                type="text"
                id="test"
                name="test"
                className={className}
            />,
        );
        await expect(component, 'has base class').toHaveClass(/\bds_input\b/);
        await expect(component, 'has additional classes').toHaveClass(new RegExp(`\\b${className}\\b`));
    });

    test('Has Set Width', async ({ mount }) => {
        const width = Types.Width.Fixed5;

        const component = await mount(
            <TextInput
                type="text"
                id="test"
                name="test"
                width={width}
            />,
        );

        await expect(component, 'has base class').toHaveClass(/\bds_input\b/);
        await expect(component, 'has width').toHaveClass(new RegExp(`\\bds_input--${width}\\b`));
    });

    test('Has Symbol', async ({ mount }) => {
        const component = await mount(
            <TextInput
                type={Types.Type.Number}
                symbol="£"
                id="test"
                name="test"
            />,
        );

        await expect(
            await component.evaluate((e) => e.tagName.toLowerCase()),
            'wrapper is a `<div>` element',
        ).toEqual('div');

        await expect(component, 'wrapper has base class').toHaveClass(/\bds_input-wrapper\b/);
        await expect(component, 'wrapper has expected id').toHaveAttribute('id', 'test-wrapper');

        const input = await component.locator('input');
        const symbol = await component.locator('.ds_input-wrapper__symbol');

        await expect(input).toBeAttached();
        await expect(symbol).toBeAttached();
        await expect(symbol).toHaveText('£');
    });

    test('Has Suffix', async ({ mount }) => {
        const component = await mount(
            <TextInput
                type={Types.Type.Number}
                suffix="test"
                id="test"
                name="test"
            />,
        );

        await expect(
        await component.evaluate((e) => e.tagName.toLowerCase()),
            'wrapper is a `<div>` element',
        ).toEqual('div');

        await expect(component, 'wrapper has base class').toHaveClass(/\bds_input-wrapper\b/);
        await expect(component, 'wrapper has expected id').toHaveAttribute('id', 'test-wrapper');


        const input = await component.locator('input');
        const suffix = await component.locator('.ds_input-wrapper__after');

        await expect(input).toBeAttached();
        await expect(suffix).toBeAttached();
        await expect(suffix).toHaveText('test');
    });
});
