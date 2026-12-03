export var ConditionOperator;
(function (ConditionOperator) {
    ConditionOperator["Equals"] = "===";
    ConditionOperator["GreaterThan"] = ">";
    ConditionOperator["LessThan"] = "<";
    ConditionOperator["GreaterThanEqualTo"] = ">=";
    ConditionOperator["LessThanEqualTo"] = "<=";
    ConditionOperator["Contains"] = "contains";
    ConditionOperator["Matches"] = "matches";
})(ConditionOperator || (ConditionOperator = {}));
export var ConditionType;
(function (ConditionType) {
    ConditionType["And"] = "and";
    ConditionType["Or"] = "or";
})(ConditionType || (ConditionType = {}));
