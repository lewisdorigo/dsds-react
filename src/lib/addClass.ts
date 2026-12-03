import { cloneElement, isValidElement } from 'react';
import classNames from './classNames';

/**
 * Add class to a react element.
 * @param {React.ReactNode} item The react element to add classes to
 * @param {string[]} classToAdd An arbitrary number of classes to add
 * @returns {React.ReactNode} The element with classes added
 */
const addClassToElement = function addClassToElement(item:React.ReactNode, ...classToAdd:string[]) {
    if (
        !item
        || typeof item !== 'object'
        || !isValidElement<React.HTMLProps<HTMLElement>>(item)
    ) {
        return item;
    }

    return cloneElement(item, {
        className: classNames(
            ...classToAdd,
            (
                item.props
                && item.props.className
                    ? item.props.className
                    : null
            ),
        ),
    });
};

export default addClassToElement;
