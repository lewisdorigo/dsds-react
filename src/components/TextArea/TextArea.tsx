'use client';

import React, { useContext } from 'react';

import classNames from '../../lib/classNames';
import { FormContext } from '../../context/FormContext';

import * as Types from './TextArea.type';

/**
 * @param {Types.TextArea} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const TextArea:React.FC<Omit<Types.TextArea, 'type'>> = function TextArea({
    id,
    name,
    className,
    value,
    hintText,
    error,
    size = Types.Size.Normal,
    attributes: {
        onChange,
        onBlur,
        ...attributes
    } = {},
}) {
    const { changeHandler } = useContext(FormContext);

    const handleBlur:React.FocusEventHandler<HTMLTextAreaElement> = (event) => {
        const { target } = event;
        target.value = target.value.trim();

        if (typeof onBlur === 'function') {
            onBlur(event);
        }
    };

    const handleChange:React.ChangeEventHandler<HTMLTextAreaElement> = (event) => {
        changeHandler<HTMLTextAreaElement>(event);

        if (typeof onChange === 'function') {
            onChange(event);
        }
    };

    let rows:number;

    switch (size) {
        case Types.Size.Small:
            rows = 2;
            break;

        case Types.Size.Large:
            rows = 5;
            break;

        default:
            rows = attributes.rows || 3;
            break;
    }

    return (
        <textarea
            {...attributes}
            className={classNames(
                'ds_input',
                error ? 'ds_input--error' : '',
                className,
            )}
            rows={rows}
            id={id}
            name={name}
            defaultValue={value}
            onBlur={handleBlur}
            onChange={handleChange}
            aria-describedby={classNames(
                attributes['aria-describedby'],
                hintText ? `${id}-hint-text` : '',
                error ? `${id}-errors` : '',
            )}
        />
    );
};
