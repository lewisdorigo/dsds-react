import type { FieldsType } from '../context/FormContext/FormContext.type';
import {
    Item as ConditionItem,
    Items as ConditionItems,
    Condition,
    ConditionType,
    FieldConditions,
    ConditionOperator,
} from '../utils/types/conditional';

export const parseCondition = (
    {
        fieldId: conditionalField,
        value: conditionValue,
        operator: conditionType = ConditionOperator.Equals,
    }:ConditionItem,
    formValues:FieldsType,
) => {
    const fieldValue = formValues[conditionalField];

    switch (conditionType) {
        case ConditionOperator.GreaterThan:
        case '>':
        case 'gt':
            return (conditionValue as number) > (fieldValue as number);

        case ConditionOperator.LessThan:
        case '<':
        case 'lt':
            return (conditionValue as number) < (fieldValue as number);

        case ConditionOperator.GreaterThanEqualTo:
        case '>=':
        case 'gte':
            return (conditionValue as number) >= (fieldValue as number);

        case ConditionOperator.LessThanEqualTo:
        case '<=':
        case 'lte':
            return (conditionValue as number) <= (fieldValue as number);

        case ConditionOperator.Contains:
        case 'contains':
        case 'includes':
            return (
                Array.isArray(fieldValue)
                    ? fieldValue.includes(conditionValue)
                    : String(fieldValue).includes(String(conditionValue))
            );

        case ConditionOperator.Matches:
        case 'matches': {
            const regex:RegExp = (
                conditionValue instanceof RegExp
                    ? conditionValue
                    : new RegExp(String(conditionValue))
            );

            return regex.test(String(fieldValue));
        }

        default:
            return conditionValue === fieldValue;
    }
};

export const parseConditional = (
    conditions:ConditionItems,
    formValues:FieldsType,
    type = ConditionType.And,
) => {
    const testConditional = (
        type === 'and'
            ? 'every'
            : 'some'
    );

    return conditions[testConditional]((condition) => {
        let conditionMet = false;

        if (typeof (condition as Condition).conditions !== 'undefined') {
            conditionMet = parseConditional(
                (condition as Condition).conditions,
                formValues,
                (condition as Condition).type,
            );
        } else {
            conditionMet = parseCondition(
                condition as ConditionItem,
                formValues,
            );
        }

        if (!conditionMet) {
            return false;
        }

        return true;
    });
};

export const parseConditions = (
    conditions:FieldConditions,
    formValues:FieldsType,
) => {
    if (Array.isArray(conditions)) {
        return parseConditional(
            conditions,
            formValues,
        );
    }

    if (!conditions) { return true; }

    return parseConditional(
        conditions?.conditions,
        formValues,
        conditions?.type,
    );
};
