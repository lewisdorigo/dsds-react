import React from 'react';
import { Component } from '../../utils/types';

export enum NotificationStatus {
    Success = 'success',
    Error = 'error',
    Information = 'info',
    Warning = 'warning',
}

export interface NotificationMessage extends Component<
    'notification-message',
    HTMLDivElement
> {
    label: React.ReactNode,
    icon?: string,
    status?: NotificationStatus,
    allowClose?: boolean,
}
