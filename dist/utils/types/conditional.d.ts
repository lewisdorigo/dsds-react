type Equals = '==' | '===' | 'equals';
type GreaterThan = '>' | 'gt';
type LessThan = '<' | 'lt';
type GreaterThanEqualTo = '>=' | 'gte';
type LessThanEqualTo = '<=' | 'lte';
type Contains = 'contains' | 'includes';
type Matches = 'matches';
export type FallbackConditionOperator = (Equals | GreaterThan | LessThan | GreaterThanEqualTo | LessThanEqualTo | Contains | Matches);
export declare enum ConditionOperator {
    Equals = "===",
    GreaterThan = ">",
    LessThan = "<",
    GreaterThanEqualTo = ">=",
    LessThanEqualTo = "<=",
    Contains = "contains",
    Matches = "matches"
}
export interface Item {
    fieldId: string;
    value: unknown;
    operator?: ConditionOperator | FallbackConditionOperator;
}
export declare enum ConditionType {
    And = "and",
    Or = "or"
}
export interface Condition {
    type?: ConditionType;
    conditions: Items;
}
export type Items = (Item | Condition)[];
export type FieldConditions = Condition | Items;
export {};
//# sourceMappingURL=conditional.d.ts.map