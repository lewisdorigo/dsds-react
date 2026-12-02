'use client';
import React, { useEffect, useRef } from 'react';
import DSDSAccordion from '@scottish-government/design-system/dist/scripts/components/accordion/accordion';
import classNames from '../../lib/classNames';
import htmlToReact from '../../lib/htmlToReact';
/**
 * @param {Types.Item} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const AccordionItem = function AccordionItem({ id, label, content, attributes, }) {
    return (React.createElement("details", { className: "ds_accordion-item", id: id, ...attributes },
        React.createElement("div", { className: "ds_accordion-item__header" },
            label,
            React.createElement("span", { className: "ds_accordion-item__indicator", "aria-hidden": "true" })),
        React.createElement("summary", { className: "ds_accordion-item__body", "aria-labelledby": `${id}-content` }, htmlToReact(content))));
};
/**
 * @param {Types.Accordion} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const Accordion = function Accordion({ id, allowOpenAll = true, items = [], className, attributes = {}, }) {
    const ref = useRef(null);
    const initialised = useRef(false);
    useEffect(() => {
        if (!ref.current || !window) {
            return;
        }
        if (!initialised.current) {
            initialised.current = true;
            new DSDSAccordion(ref.current).init();
        }
    }, [ref]);
    return (React.createElement("div", { className: classNames('ds_accordion', className), id: id, ...attributes, ref: ref },
        allowOpenAll && (React.createElement("button", { type: "button", className: "ds_link ds_accordion__open-all js-open-all" },
            "Open all",
            ' ',
            React.createElement("span", { className: "visually-hidden" }, "sections"))),
        items.map((item, index) => {
            const key = `${id}-${item.id}-${index}`;
            return (React.createElement(AccordionItem, { key: key, ...item }));
        })));
};
