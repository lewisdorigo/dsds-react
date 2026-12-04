import React, { createElement, isValidElement } from 'react';

import { test, expect } from '@playwright/experimental-ct-react';

import addClassToElement from './addClass';

const getElementClass = function getElementClass(elem:unknown) {
    if (!isValidElement<React.HTMLProps<HTMLElement>>(elem)) { return []; }
    return elem.props.className;
}

const regexForClass = function regexForClass(value:string) {
    return new RegExp(`\\b${value}\\b`);
};

test.describe('addClass()', { tag: '@function' }, () => {
    test.use({ viewport: { width: 500, height: 500 } });
    test.describe.configure({ retries: 0 });

    const INITIAL_CLASS:string = 'initital';
    const TEST_CLASSES:string[] = ['test1', 'test2', 'test3'];

    test('No initial classes', async ({ mount, page }) => {
        const [testClass] = TEST_CLASSES;
        const elem = addClassToElement(
            createElement('div'),
            testClass
        ) as React.ReactElement;

        await expect(elem).not.toBeNull();

        await expect(isValidElement(elem)).toEqual(true);
        await expect(getElementClass(elem)).toMatch(regexForClass(testClass));
    });

    test('Has initial classes', async ({ mount }) => {
        const [testClass] = TEST_CLASSES;

        const elem = addClassToElement(
            createElement('div', { className: INITIAL_CLASS }),
            testClass
        ) as React.ReactElement;

        await expect(elem).not.toBeNull();

        await expect(isValidElement(elem)).toEqual(true);
        await expect(getElementClass(elem)).toMatch(regexForClass(INITIAL_CLASS));
        await expect(getElementClass(elem)).toMatch(regexForClass(testClass));
    });

    test('Add multiple classes', async ({ mount }) => {
        const elem = addClassToElement(
            createElement('div', { className: INITIAL_CLASS }),
            ...TEST_CLASSES,
        ) as React.ReactElement;

        await expect(elem).not.toBeNull();

        await expect(isValidElement(elem)).toEqual(true);
        await expect(getElementClass(elem)).toMatch(regexForClass(INITIAL_CLASS));

        Promise.all(
            TEST_CLASSES.map((testClass) => (
                expect(getElementClass(elem)).toMatch(regexForClass(testClass))
            ))
        )
    });
});
