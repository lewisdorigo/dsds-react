import React from 'react';

import type * as Types from './ConfirmationMessage.type';
import {
    NotificationMessage,
    Types as MessageTypes,
} from '../NotificationMessage';

/**
 * @param {Types.ConfirmationMessage} props - Properties for the element
 * @deprecated Use NotificationMessage instead
 * @returns {JSX.Element} - The element
 */
export const ConfirmationMessage:React.FC<
    Omit<Types.ConfirmationMessage, 'type'>
> = function ConfirmationMessage(props) {
    return (
        <NotificationMessage
            status={MessageTypes.NotificationStatus.Success}
            {...props}
        />
    );
};
