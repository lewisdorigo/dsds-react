import React from 'react';
import { TextInput, Types } from '../TextInput';
/**
 * @deprecated Use `<TextInput symbol="" />` instead.
 * @param {Types.Currency} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const Currency = function Currency({ symbol = '£', width = Types.Width.Fixed4, ...props }) {
    return (React.createElement(TextInput, { symbol: symbol, type: Types.Type.Number, width: width, ...props }));
};
