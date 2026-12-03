import { ConditionType, ConditionOperator, } from '../utils/types/conditional';
export const parseCondition = ({ fieldId: conditionalField, value: conditionValue, operator: conditionType = ConditionOperator.Equals, }, formValues) => {
    const fieldValue = formValues[conditionalField];
    switch (conditionType) {
        case ConditionOperator.GreaterThan:
        case '>':
        case 'gt':
            return conditionValue > fieldValue;
        case ConditionOperator.LessThan:
        case '<':
        case 'lt':
            return conditionValue < fieldValue;
        case ConditionOperator.GreaterThanEqualTo:
        case '>=':
        case 'gte':
            return conditionValue >= fieldValue;
        case ConditionOperator.LessThanEqualTo:
        case '<=':
        case 'lte':
            return conditionValue <= fieldValue;
        case ConditionOperator.Contains:
        case 'contains':
        case 'includes':
            return (Array.isArray(fieldValue)
                ? fieldValue.includes(conditionValue)
                : String(fieldValue).includes(String(conditionValue)));
        case ConditionOperator.Matches:
        case 'matches': {
            const regex = (conditionValue instanceof RegExp
                ? conditionValue
                : new RegExp(String(conditionValue)));
            return regex.test(String(fieldValue));
        }
        default:
            return conditionValue === fieldValue;
    }
};
export const parseConditional = (conditions, formValues, type = ConditionType.And) => {
    const testConditional = (type === 'and'
        ? 'every'
        : 'some');
    return conditions[testConditional]((condition) => {
        let conditionMet = false;
        if (typeof condition.conditions !== 'undefined') {
            conditionMet = parseConditional(condition.conditions, formValues, condition.type);
        }
        else {
            conditionMet = parseCondition(condition, formValues);
        }
        if (!conditionMet) {
            return false;
        }
        return true;
    });
};
export const parseConditions = (conditions, formValues) => {
    if (Array.isArray(conditions)) {
        return parseConditional(conditions, formValues);
    }
    if (!conditions) {
        return true;
    }
    return parseConditional(conditions?.conditions, formValues, conditions?.type);
};
