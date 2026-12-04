import React from 'react';
import { test, expect } from '@playwright/experimental-ct-react';

import { JSEnabled } from './JSEnabled';

test.describe('<JSEnabled>', { tag: '@component' }, () => {
    test.use({ viewport: { width: 500, height: 500 } });

    test('Adds class on mount', async ({ mount, page }) => {
        await mount(
            <JSEnabled />,
        );

        const htmlElem = await page.locator('html');
        await expect(htmlElem, 'has class').toHaveClass(/\bjs-enabled\b/);
    });

    test('Removes class on unmount', async ({ mount, page }) => {
        const component = await mount(
            <JSEnabled />,
        );

        await component.unmount();

        const htmlElem = await page.locator('html');
        await expect(htmlElem, 'does not have class').not.toHaveClass(/\bjs-enabled\b/);
    });
});
