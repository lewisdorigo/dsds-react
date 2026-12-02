'use client';

import React, { useEffect, useRef } from 'react';

import DSDSAccordion from '@scottish-government/design-system/dist/scripts/components/accordion/accordion';

import classNames from '../../lib/classNames';
import htmlToReact from '../../lib/htmlToReact';

import * as Types from './Accordion.type';

/**
 * @param {Types.Item} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const AccordionItem:React.FC<Types.Item> = function AccordionItem({
    id,
    label,
    content,
    attributes,
}) {
    return (
        <details
            className="ds_accordion-item"
            id={id}
            {...attributes}
        >
            <div className="ds_accordion-item__header">
                { label }
                <span className="ds_accordion-item__indicator" aria-hidden="true" />
            </div>
            <summary
                className="ds_accordion-item__body"
                aria-labelledby={`${id}-content`}
            >
                { htmlToReact(content) }
            </summary>
        </details>
    );
};

/**
 * @param {Types.Accordion} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const Accordion:React.FC<Omit<Types.Accordion, 'type'>> = function Accordion({
    id,
    allowOpenAll = true,
    items = [],
    className,
    attributes = {},
}) {
    const ref = useRef<HTMLDivElement>(null);
    const initialised = useRef<boolean>(false);

    useEffect(() => {
        if (!ref.current || !window) {
            return;
        }

        if (!initialised.current) {
            initialised.current = true;
            new DSDSAccordion(ref.current).init();
        }
    }, [ref]);

    return (
        <div
            className={classNames(
                'ds_accordion',
                className,
            )}
            id={id}
            {...attributes}
            ref={ref}
        >
            {allowOpenAll && (
                <button
                    type="button"
                    className="ds_link ds_accordion__open-all js-open-all"
                >
                    Open all
                    {' '}
                    <span className="visually-hidden">sections</span>
                </button>
            )}
            {items.map((item, index) => {
                const key = `${id}-${item.id}-${index}`;
                return (
                    <AccordionItem
                        key={key}
                        {...item}
                    />
                );
            })}
        </div>
    );
};
