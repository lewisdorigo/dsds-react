'use client';
import React, { useEffect, useRef, useMemo } from 'react';
import DSNotificationMessage from '@scottish-government/design-system/dist/scripts/components/notification-message/notification-message';
import classNames from '../../lib/classNames';
import htmlToReact from '../../lib/htmlToReact';
import { Icon, Types as IconTypes } from '../Icon';
import { Heading } from '../Heading';
import { NotificationStatus } from './NotificationMessage.type';
/**
 * @param {Types.ConfirmationMessage} props - Properties for the element
 * @returns {JSX.Element} - The element
 */
export const NotificationMessage = function NotificationMessage({ label, className, icon: rawIcon, content, attributes = {}, headingLevel = 2, status = NotificationStatus.Success, allowClose, }) {
    const ref = useRef(null);
    const initialised = useRef(false);
    useEffect(() => {
        if (!ref.current || !window) {
            return;
        }
        if (!initialised.current) {
            initialised.current = true;
            new DSNotificationMessage(ref.current).init();
        }
    }, [ref]);
    const icon = useMemo(() => {
        if (rawIcon) {
            return rawIcon;
        }
        switch (status) {
            case NotificationStatus.Error:
                return 'error';
            case NotificationStatus.Information:
                return 'info';
            case NotificationStatus.Warning:
                return 'warning';
            default:
                return 'check_circle';
        }
    }, [rawIcon, status]);
    return (React.createElement("div", { className: classNames('ds_notification-message', status ? `ds_notification-message--${status}` : '', className), "aria-live": "polite", ref: ref, ...attributes },
        React.createElement(Icon, { className: "ds_notification-message__icon", icon: icon, size: IconTypes.Size.TwentyFour }),
        React.createElement(Heading, { level: headingLevel, className: "ds_notification-message__title" }, htmlToReact(label, false)),
        content && (React.createElement("div", { className: "ds_notification-message__body" }, htmlToReact(content))),
        allowClose && (React.createElement("button", { type: "button", className: "ds_notification-message__close" },
            React.createElement("span", { className: "visually-hidden" }, "Close this notification"),
            React.createElement(Icon, { className: "ds_notification-message__icon", icon: "close", size: IconTypes.Size.Fill })))));
};
