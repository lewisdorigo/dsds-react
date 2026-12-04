'use client';

import React, {
    useState,
    useCallback,
    createContext,
    useMemo,
} from 'react';

import type * as Types from './FormContext.type';

export const FormContext = createContext<Types.FormContext>({
    setFields: () => {},
    setField: () => {},
    getField: () => {},
    changeHandler: () => {},
    fields: {},
} as Types.FormContext);

/**
 * React context provider. Should be wrapped around your form so that form fields can be updated.
 * @param {FormProvider} params - The form props.
 * @returns {JSX.Element} - The context provider.
 */
export const Provider:React.FC<Types.FormProvider> = function Provider({
    initial = {},
    children,
}) {
    const [fields, setFields] = useState<Types.FieldsType>(initial);

    /**
     * Sets the value of a field within the form context.
     * @param {string} name - The name of the field to set.
     * @param {unknown} value - The value of the field to set.
     */
    const setField = useCallback(
        <Type = unknown>(
            name:string,
            value:Type,
        ) => (
            setFields((curFields) => ({
                ...curFields,
                [name]: value,
            }))
        ),
        [fields],
    );

    const changeHandler = useCallback(
        <Type extends HTMLElement>(
            event:React.ChangeEvent<Type>,
        ) => {
            const {
                // @ts-expect-error `value` will be `undefined` for non-imput elements
                target: { value, name },
            } = event;

            setField(name, value);
        },
        [setField],
    );

    /**
     * Gets a value of a field within the context.
     * @param {string} name - The name of the field to get.
     * @returns {unknown} - The value of the field.
     */
    const getField = useCallback(
        <Type = unknown>(name:string) => fields[name] as Type,
        [fields],
    );

    const context:Types.FormContext = useMemo(() => ({
        setFields,
        setField,
        getField,
        changeHandler,
        fields,
    }), [fields, setFields, setField, getField]);

    return (
        <FormContext.Provider value={context}>
            { children }
        </FormContext.Provider>
    );
};
