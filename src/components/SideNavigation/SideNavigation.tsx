'use client';

import React, { useRef, useEffect } from 'react';

import SideNav from '@scottish-government/design-system/dist/scripts/components/side-navigation/side-navigation';

import { Link } from '../Link';

import classNames from '../../lib/classNames';
import htmlToReact from '../../lib/htmlToReact';

import type * as Types from './SideNavigation.type';

/**
 * @param {Types.SideNavigationList} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const SideNavigationList:React.FC<
    Types.SideNavigationList
> = function SideNavigationList({
    id = 'side-navigation',
    level = 0,
    items,
}) {
    const idName = `${id}-${level}`;
    return (
        <ul className="ds_side-navigation__list" id={idName}>
            { items.map(({
                items: children,
                className,
                current,
                ...link
            }, index) => {
                const key = `${id}-${index}`;

                return (
                    <li
                        key={key}
                        className={classNames(
                            'ds_side-navigation__item',
                            (
                                children && children.length
                                    ? 'ds_side-navigation__item--has-children'
                                    : ''
                            ),
                            (
                                children && children.length
                                    ? 'ds_side-navigation__item--has-children--expanded'
                                    : ''
                            ),
                        )}
                    >
                        <Link
                            tabText={false}
                            {...link}
                            className={classNames(
                                current ? 'ds_current' : '',
                                className,
                            )}
                            baseClass="ds_side-navigation__link"
                            aria-current={current ? 'page' : undefined}
                        />

                        { children && children.length > 0 && (
                            <SideNavigationList
                                id={key}
                                level={level + 1}
                                items={children}
                            />
                        )}
                    </li>
                );
            })}
        </ul>
    );
};

/**
 * @param {Types.SideNavigation} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const SideNavigation:React.FC<
    Omit<Types.SideNavigation, 'type'>
> = function SideNavigation({
    items = [],
    id = 'side-navigation',
    label = 'Pages in this section',
    className,
    attributes: {
        'aria-label': ariaLabel = 'Sections',
        ...attributes
    } = {},
}) {
    const ref = useRef<HTMLDivElement>(null);
    const initialised = useRef<boolean>(false);

    useEffect(() => {
        if (!ref.current || !window) {
            return;
        }

        if (!initialised.current) {
            initialised.current = true;
            new SideNav(ref.current).init();
        }
    }, [ref]);

    return (
        <nav
            className={classNames(
                'ds_side-navigation',
                className,
            )}
            aria-label={ariaLabel}
            id={id}
            {...attributes}
            ref={ref}
        >
            <input
                type="checkbox"
                className="fully-hidden js-toggle-side-navigation"
                id={`show-${id}`}
                aria-controls={`${id}-0`}
            />
            <label
                className="ds_side-navigation__expand ds_link"
                htmlFor={`show-${id}`}
            >
                <span className="visually-hidden">Show all</span>
                { htmlToReact(label) }
                <span className="ds_side-navigation__expand-indicator" />
            </label>

            <SideNavigationList id={id} level={0} items={items} />
        </nav>
    );
};
