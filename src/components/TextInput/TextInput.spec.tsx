import React from 'react';
import { test, expect } from '@playwright/experimental-ct-react';

import { TextInput } from './TextInput';
import * as Types from './TextInput.type';

test.describe('TextInput', () => {
    test.use({ viewport: { width: 500, height: 500 } });

    test('Default Input', async ({ mount }) => {
        const component = await mount(
            <TextInput
                id="test"
                name="test"
                type="text"
            />,
        );

        const input = await component.locator('input');

        await expect(
        await component.evaluate(
            (e) => e.tagName.toLowerCase()),
            'wrapper is an `<div>` element',
        ).toEqual('div');
        await expect(component, 'wrapper has base class').toHaveClass(/\bds_input-wrapper\b/);
        await expect(component, 'wrapper has expected id').toHaveAttribute('id', 'test-wrapper');


        await expect(input).toBeAttached();
        await expect(
            await input.evaluate((e) => e.tagName.toLowerCase()),
            'is an `<input>` element',
        ).toEqual('input');
        await expect(input, 'is editable').toBeEditable();
        await expect(input, 'has expected value').toHaveValue('');
        await expect(input, 'has base class').toHaveClass(/\bds_input\b/);
        await expect(input, 'is expected type').toHaveAttribute('type', 'text');
        await expect(input, 'has expected id').toHaveAttribute('id', 'test');
    });

    test('Email Input', async ({ mount }) => {
        const component = await mount(
            <TextInput
                id="test"
                name="test"
                type="email"
            />,
        );
        const input = await component.locator('input');

        await expect(input, 'is expected type').toHaveAttribute('type', 'email');
    });

    test('Invalid Type', async ({ mount }) => {
        const component = await mount(
            <TextInput
                id="test"
                name="test"
                type="invalid"
            />,
        );
        const input = await component.locator('input');

        await expect(input, 'is expected type').toHaveAttribute('type', 'text');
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
        const input = await component.locator('input');

        await expect(input, 'has expected value').toHaveValue('test');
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
        const input = await component.locator('input');

        await expect(input, 'is not editable').toBeDisabled();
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
        const input = await component.locator('input');

        await expect(input, 'has base class').toHaveClass(/\bds_input\b/);
        await expect(input, 'has additional classes').toHaveClass(new RegExp(`\\b${className}\\b`));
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
        const input = await component.locator('input');

        await expect(input, 'has base class').toHaveClass(/\bds_input\b/);
        await expect(input, 'has width').toHaveClass(new RegExp(`\\bds_input--${width}\\b`));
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

        const input = await component.locator('input');
        const suffix = await component.locator('.ds_input-wrapper__after');

        await expect(input).toBeAttached();
        await expect(suffix).toBeAttached();
        await expect(suffix).toHaveText('test');
    });
});
