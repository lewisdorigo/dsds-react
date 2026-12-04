'use client';

import React, { useContext } from 'react';

import classNames from '../../lib/classNames';
import { FormContext } from '../../context/FormContext';

import * as Types from './TextInput.type';

/**
 * @param {Types.TextInput} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const TextInput:React.FC<Types.TextInput> = function TextInput({
    type: rawType = Types.Type.Text,
    id,
    name,
    className,
    hintText,
    value,
    error,
    inputMode: rawInputMode,
    width = Types.Width.Fixed20,
    suffix,
    symbol,
    attributes = {},
}) {
    const { setField } = useContext(FormContext);
    let inputMode = rawInputMode || attributes.inputMode;

    let type:React.HTMLInputTypeAttribute = rawType;

    if (!Object.values(Types.Type).includes(type as Types.Type)) {
        type = Types.Type.Text;
    }

    if (type === Types.Type.Number && !attributes?.inputMode) {
        type = Types.Type.Text;
        inputMode = Types.Mode.Numeric;
    }

    const handleBlur = (event:React.FocusEvent<HTMLInputElement>) => {
        const { target } = event;
        target.value = target.value.trim();

        if (typeof attributes?.onBlur === 'function') {
            attributes.onBlur(event);
        }
    };

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>) => {
        const {
            target: {
                value: fieldValue,
            },
        } = event;

        setField(name, fieldValue);

        if (typeof attributes?.onChange === 'function') {
            attributes.onChange(event);
        }
    };

    const field = (
        <input
            {...attributes}
            type={type}
            id={id}
            name={name}
            defaultValue={value}
            inputMode={inputMode}
            className={classNames(
                'ds_input',
                width ? `ds_input--${width}` : '',
                error ? 'ds_input--error' : '',
                className,
            )}
            onBlur={handleBlur}
            onChange={handleChange}
            aria-describedby={classNames(
                attributes['aria-describedby'],
                hintText ? `${id}-hint-text` : '',
                error ? `${id}-errors` : '',
            )}
        />
    );

    return (
        symbol || suffix
            ? (
                <div
                    className="ds_input-wrapper"
                    id={`${id}-wrapper`}
                >
                    { symbol && (
                        <div className="ds_input-wrapper__symbol">{ symbol }</div>
                    )}
                    { field }
                    { suffix && (
                        <div className="ds_input-wrapper__after">{ suffix }</div>
                    )}
                </div>
            )
            : field
    );
};
