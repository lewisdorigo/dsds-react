import { test, expect } from '@playwright/test';

import { parseConditions } from './conditional';
import {
    ConditionType,
    ConditionOperator,
} from '../utils/types/conditional';

const FIELD_VALUES = {
    'test1': true,
    'test2': false,
    'test3': 500,
    'test4': 'something',
    'test5': ['foo', 'bar', 'baz'],
}

test.describe('parseConditions()', { tag: '@function' }, () => {
    test.describe.configure({ retries: 0 });

    test('Empty conditions', async () => {
        const conditions = parseConditions([], {});
        await expect(conditions).toEqual(true);
    });

    test('Single true condition', async () => {
        const conditions = parseConditions([{
            fieldId: 'test1',
            value: true,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Single false condition', async () => {
        const conditions = parseConditions([{
            fieldId: 'test1',
            value: 'invalid',
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Implicit AND conditions: all valid', async () => {
        const conditions = parseConditions([
            {
                fieldId: 'test1',
                value: true,
            },
            {
                fieldId: 'test2',
                value: false,
            }
        ], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Implicit AND conditions: one valid', async () => {
        const conditions = parseConditions([
            {
                fieldId: 'test1',
                value: true,
            },
            {
                fieldId: 'test2',
                value: true,
            }
        ], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Implicit AND conditions: none valid', async () => {
        const conditions = parseConditions([
            {
                fieldId: 'test1',
                value: false,
            },
            {
                fieldId: 'test2',
                value: true,
            }
        ], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Explicit AND conditions: all valid', async () => {
        const conditions = parseConditions({
            type: ConditionType.And,
            conditions: [
                {
                    fieldId: 'test1',
                    value: true,
                },
                {
                    fieldId: 'test2',
                    value: false,
                }
            ]
        }, FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Explicit AND conditions: one valid', async () => {
        const conditions = parseConditions({
            type: ConditionType.And,
            conditions: [
                {
                    fieldId: 'test1',
                    value: true,
                },
                {
                    fieldId: 'test2',
                    value: true,
                }
            ]
        }, FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Explicit AND conditions: none valid', async () => {
        const conditions = parseConditions({
            type: ConditionType.And,
            conditions: [
                {
                    fieldId: 'test1',
                    value: false,
                },
                {
                    fieldId: 'test2',
                    value: true,
                }
            ]
        }, FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Explicit OR conditions: all valid', async () => {
        const conditions = parseConditions({
            type: ConditionType.Or,
            conditions: [
                {
                    fieldId: 'test1',
                    value: true,
                },
                {
                    fieldId: 'test2',
                    value: false,
                }
            ]
        }, FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Explicit OR conditions: one valid', async () => {
        const conditions = parseConditions({
            type: ConditionType.Or,
            conditions: [
                {
                    fieldId: 'test1',
                    value: true,
                },
                {
                    fieldId: 'test2',
                    value: true,
                }
            ]
        }, FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Explicit OR conditions: none valid', async () => {
        const conditions = parseConditions({
            type: ConditionType.Or,
            conditions: [
                {
                    fieldId: 'test1',
                    value: false,
                },
                {
                    fieldId: 'test2',
                    value: true,
                }
            ]
        }, FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Nested conditions', async () => {
        const conditions = parseConditions({
            type: ConditionType.Or,
            conditions: [
                {
                    fieldId: 'test1',
                    value: false,
                },
                {
                    type: ConditionType.And,
                    conditions: [
                        {
                            fieldId: 'test1',
                            value: true,
                        },
                        {
                            fieldId: 'test2',
                            value: false,
                        },
                    ]
                }
            ]
        }, FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Less Than: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 200,
            operator: ConditionOperator.LessThan,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Less Than: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 600,
            operator: ConditionOperator.LessThan,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Less Than Equals: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 200,
            operator: ConditionOperator.LessThanEqualTo,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Less Than Equals: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 600,
            operator: ConditionOperator.LessThanEqualTo,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Greater Than: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 600,
            operator: ConditionOperator.GreaterThan,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Greater Than: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 200,
            operator: ConditionOperator.GreaterThan,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Greater Than Equals: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 500,
            operator: ConditionOperator.GreaterThanEqualTo,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Greater Than Equals: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test3',
            value: 200,
            operator: ConditionOperator.GreaterThanEqualTo,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('String contains: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test4',
            value: 'some',
            operator: ConditionOperator.Contains,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('String contains: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test4',
            value: 'hello, world',
            operator: ConditionOperator.Contains,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Array contains: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test5',
            value: 'foo',
            operator: ConditionOperator.Contains,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Array contains: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test5',
            value: 'hello, world',
            operator: ConditionOperator.Contains,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Matches regex value: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test4',
            value: /^some/,
            operator: ConditionOperator.Matches,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Matches regex value: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test4',
            value: /^no/,
            operator: ConditionOperator.Matches,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });

    test('Matches string value: valid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test4',
            value: 'thing$',
            operator: ConditionOperator.Matches,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(true);
    });

    test('Matches string value: invalid', async () => {
        const conditions = parseConditions([{
            fieldId: 'test4',
            value: 'no$',
            operator: ConditionOperator.Matches,
        }], FIELD_VALUES);

        await expect(conditions).toEqual(false);
    });
});
