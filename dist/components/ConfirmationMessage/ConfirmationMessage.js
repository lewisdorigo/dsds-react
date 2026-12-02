import React from 'react';
import { NotificationMessage, Types as MessageTypes, } from '../NotificationMessage';
/**
 * @param {Types.ConfirmationMessage} props - Properties for the element
 * @deprecated Use NotificationMessage instead
 * @returns {JSX.Element} - The element
 */
export const ConfirmationMessage = function ConfirmationMessage(props) {
    return (React.createElement(NotificationMessage, { status: MessageTypes.NotificationStatus.Success, ...props }));
};
